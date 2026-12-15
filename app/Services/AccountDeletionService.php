<?php

namespace App\Services;

use App\Models\SalesChatTurn;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

final class AccountDeletionService
{
    public function __construct(private OrderLifecycleService $orders) {}

    public function delete(User $user): void
    {
        DB::transaction(function () use ($user) {
            $user = User::lockForUpdate()->findOrFail($user->id);
            // Fulfilment and unresolved payments need an identifiable support account.
            abort_if($user->orders()->where('status', '<', 3)->exists() || $user->transactions()->whereIn('status', [1, 3])->whereNull('resolved_at')->exists() || $user->orders()->whereNotNull('refund_requested_at')->whereNull('refund_completed_at')->exists(), 409, 'ابتدا سفارش‌ها، پرداخت‌ها یا بازپرداخت‌های باز توسط پشتیبانی تعیین تکلیف شوند.');
            $user->buy_carts()->delete();
            $user->wish_lists()->delete();
            SalesChatTurn::query()->where('user_id', $user->id)->delete();
            $user->address()->delete();
            $paths = $user->gallery()->pluck('media')->all();
            $user->gallery()->delete();
            $user->forceFill(['name' => 'deleted-'.$user->id, 'full_name' => null, 'email' => null, 'cellphone' => 'deleted-'.Str::uuid(), 'password' => null, 'remember_token' => null, 'marketing_sms_consent' => false, 'baned' => true])->save();
            $user->delete();
            DB::table('sessions')->where('user_id', $user->id)->delete();
            DB::afterCommit(function () use ($paths) {
                foreach ($paths as $path) {
                    app(PublicMediaService::class)->delete($path);
                }
            });
            \App\Support\AuditLog::notice('account.deleted', ['user_id' => $user->id, 'actor_id' => auth()->id()]);
        });
    }
}
