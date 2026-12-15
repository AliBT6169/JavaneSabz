<?php

namespace App\Http\Controllers;

use App\Models\SalesChatTurn;
use App\Models\User;
use App\Services\SalesAssistant\ChabokanChat;
use App\Services\SalesAssistant\GardeningReferences;
use App\Services\SalesAssistant\SalesAdvisor;
use App\Services\SalesAssistant\SalesCatalog;
use Closure;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

final class SalesAssistantController extends Controller
{
    /** Render the signed-in storefront chat page and keep it out of shared caches. */
    public function show(Request $request): Response
    {
        return Inertia::render('SalesAssistant', [
            'canSend' => ChabokanChat::enabled(),
            'sendTimeoutMs' => (2 * ChabokanChat::timeout() + GardeningReferences::TIMEOUT + 8) * 1000,
        ])
            ->toResponse($request)->header('Cache-Control', 'private, no-store')->header('X-Robots-Tag', 'noindex');
    }

    /** Return a cursor page of the customer's own conversation with current product cards. */
    public function history(Request $request, SalesCatalog $catalog): JsonResponse
    {
        $validated = $request->validate(['before' => ['nullable', 'integer', 'min:1']]);
        $turns = $this->owned($request)
            ->when(isset($validated['before']), fn (Builder $query) => $query->where('id', '<', $validated['before']))
            ->orderByDesc('id')->limit(21)->get();
        $page = $turns->take(20);
        $products = $catalog->byIds($page->flatMap(fn (SalesChatTurn $turn) => $turn->references['products'] ?? [])->unique()->all());

        return $this->json([
            'turns' => $page->reverse()->map(fn (SalesChatTurn $turn) => $this->serializeTurn($turn, $catalog, $products))->values(),
            'before' => $turns->count() > 20 ? $page->last()->id : null,
        ]);
    }

    /** Persist the question before calling the advisor, and reuse a completed answer on retries. */
    public function send(Request $request, SalesAdvisor $advisor, SalesCatalog $catalog): JsonResponse
    {
        abort_unless(ChabokanChat::enabled(), 503, 'ارسال پیام به دستیار موقتاً غیرفعال است.');
        $validator = Validator::make($request->only(['message', 'request_key']), [
            'message' => ['required', 'string', 'max:1800', 'regex:/[\p{L}\p{N}\p{S}\p{P}]/u'],
            'request_key' => ['required', 'uuid'],
        ]);
        if ($validator->fails()) {
            return $this->json([
                'message' => 'متن پیام یا شناسهٔ ارسال معتبر نیست.',
                'errors' => $validator->errors(),
            ], 422);
        }

        $validated = $validator->validated();
        $key = strtolower($validated['request_key']);

        return $this->locked($request, function () use ($request, $key, $validated, $advisor, $catalog) {
            $turns = $this->owned($request);
            $turn = (clone $turns)->where('request_key', $key)->first();
            if ($turn) {
                abort_if($turn->question !== $validated['message'], 409, 'شناسه ارسال قبلاً برای پیام دیگری استفاده شده است.');
                if ($turn->answer === null && (clone $turns)->where('id', '>', $turn->id)->exists()) {
                    abort(409, 'پس از این پیام، پیام تازه‌ای ثبت شده است.');
                }
            } else {
                $turn = DB::transaction(function () use ($request, $key, $validated) {
                    $this->lockActiveAccount($request);

                    return SalesChatTurn::create([
                        'user_id' => $request->user()->id,
                        'request_key' => $key,
                        'question' => $validated['message'],
                    ]);
                }, 3);
            }

            if ($turn->answer === null) {
                $memory = $turns->where('id', '<', $turn->id)->whereNotNull('answer')->orderByDesc('id')->limit(8)->get()->reverse();
                $result = $advisor->answer($turn->question, $memory);
                DB::transaction(function () use ($request, $turn, $result) {
                    $this->lockActiveAccount($request);
                    $turn->fill($result)->save();
                }, 3);
                Log::info('sales_assistant.turn.completed', ['turn_id' => $turn->id]);
            }

            $products = $catalog->byIds($turn->references['products'] ?? []);

            return $this->json($this->serializeTurn($turn, $catalog, $products));
        });
    }

    /** Delete the signed-in customer's conversation and reset assistant memory. */
    public function clear(Request $request): JsonResponse
    {
        return $this->locked($request, function () use ($request) {
            $deleted = $this->owned($request)->delete();
            Log::info('sales_assistant.history.deleted', ['turn_count' => $deleted]);

            return $this->json(['cleared' => true]);
        });
    }

    /** Scope every read and delete operation to the authenticated customer. */
    private function owned(Request $request): Builder
    {
        return SalesChatTurn::query()->where('user_id', $request->user()->id);
    }

    /** Serialize chat writes across tabs without holding a database transaction during remote calls. */
    private function locked(Request $request, Closure $work): JsonResponse
    {
        $lock = Cache::lock('sales-assistant:account:'.$request->user()->id, 90);
        if (! $lock->get()) {
            Log::notice('sales_assistant.turn.busy');
            abort(409, 'درخواست دیگری در حال پردازش است. کمی صبر کنید و دوباره تلاش کنید.');
        }

        try {
            return $work();
        } finally {
            $lock->release();
        }
    }

    /** Prevent chat writes from racing with account suspension or soft deletion. */
    private function lockActiveAccount(Request $request): void
    {
        $active = User::query()->whereKey($request->user()->id)->lockForUpdate()->first();
        abort_if(! $active || $active->baned, 403, 'حساب کاربری در دسترس نیست.');
    }

    /** Expose only customer-facing fields and rehydrate recommendations from the live catalog. */
    private function serializeTurn(SalesChatTurn $turn, SalesCatalog $catalog, Collection $products): array
    {
        return [
            'id' => $turn->id,
            'request_key' => $turn->request_key,
            'question' => $turn->question,
            'answer' => $turn->answer,
            'products' => collect($turn->references['products'] ?? [])->map(fn (int $id) => $products->get($id))
                ->filter()->map($catalog->card(...))->values(),
            'sources' => $turn->references['sources'] ?? [],
        ];
    }

    /** Produce a private JSON response for chat data. */
    private function json(array $data, int $status = 200): JsonResponse
    {
        return response()->json($data, $status)->header('Cache-Control', 'private, no-store');
    }
}
