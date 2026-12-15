<?php

namespace Tests\Feature;

use App\Models\SalesChatTurn;
use App\Models\User;
use App\Services\AccountDeletionService;
use App\Services\SalesAssistant\ChabokanChat;
use App\Services\SalesAssistant\GardeningReferences;
use GuzzleHttp\Exception\ConnectException;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\Concerns\CommerceFixtures;
use Tests\TestCase;

class SalesAssistantTest extends TestCase
{
    use CommerceFixtures, RefreshDatabase;

    /** Verify that guests must sign in and that account-owned history remains private. */
    public function test_authentication_history_ownership_and_deletion(): void
    {
        $this->get(route('sales-assistant.show'))->assertRedirect(route('login'));
        $this->getJson(route('sales-assistant.history'))->assertUnauthorized();
        $this->postJson(route('sales-assistant.send'), $this->message())->assertUnauthorized();
        $this->deleteJson(route('sales-assistant.clear'))->assertUnauthorized();

        $this->fakeAi(['answer' => 'نور و آبیاری را بررسی کنید.']);
        $this->actingAs($this->buyer)->get(route('sales-assistant.show'))
            ->assertOk()->assertHeader('X-Robots-Tag', 'noindex')
            ->assertInertia(fn (Assert $page) => $page->component('SalesAssistant')->where('canSend', true)
                ->where('salesAssistantEnabled', true)->missing('api_key'));
        $this->postJson(route('sales-assistant.send'), $this->message())->assertOk();
        $other = User::factory()->create();
        $this->actingAs($other)->getJson(route('sales-assistant.history'))->assertExactJson(['turns' => [], 'before' => null]);
        $this->deleteJson(route('sales-assistant.clear'))->assertOk();
        $this->assertDatabaseCount('sales_chat_turns', 1);
        $this->actingAs($this->buyer)->getJson(route('sales-assistant.history'))->assertJsonCount(1, 'turns');
        $this->deleteJson(route('sales-assistant.clear'))->assertOk();
        $this->assertDatabaseCount('sales_chat_turns', 0);
    }

    /** Verify live catalog grounding, stock changes, ID validation, and explicit cart action. */
    public function test_recommends_only_retrieved_products_and_uses_the_existing_cart(): void
    {
        $this->variation->product->update(['name' => 'کود پتاس', 'description' => '<p>تقویت گیاهان گلدانی</p>']);
        $hidden = $this->variation->replicate();
        $hidden->fill(['is_active' => false, 'sku' => null])->save();
        $id = $this->variation->id;
        $this->fakeAi(
            ['catalog_terms' => ['كود پتاس', 'تقویت گیاهان']],
            ['answer' => 'این گزینه را بررسی کنید.', 'product_ids' => [$hidden->id, $id, $id, 99999]],
        );
        $payload = $this->message('برای گیاه گلدانی کود پتاس می‌خواهم.');
        $this->actingAs($this->buyer)->postJson(route('sales-assistant.send'), $payload)
            ->assertOk()->assertJsonCount(1, 'products')->assertJsonPath('products.0.id', $id)
            ->assertJsonPath('products.0.price', 100000)->assertJsonPath('products.0.available', true)
            ->assertJsonPath('sources.0.title', 'راهنمای کوددهی گیاهان گلدانی، دانشگاه مینه‌سوتا');
        $this->assertDatabaseCount('buy_carts', 0);
        $requests = Http::recorded();
        $this->assertStringContainsString('تقویت گیاهان گلدانی', $requests[1][0]['messages'][2]['content']);
        $this->assertStringContainsString('"stock":3', $requests[1][0]['messages'][2]['content']);
        $this->assertStringNotContainsString('api_key', $requests[1][0]['messages'][2]['content']);

        $this->postJson(route('BuyCart.adToBuyCart', $id))->assertOk();
        $this->assertDatabaseHas('buy_carts', ['user_id' => $this->buyer->id, 'product_variation_id' => $id, 'quantity' => 1]);
        $this->variation->update(['quantity' => 0, 'sale_price' => 120000]);
        $this->getJson(route('sales-assistant.history'))->assertJsonPath('turns.0.products.0.available', false)
            ->assertJsonPath('turns.0.products.0.price', 120000);
        $this->postJson(route('BuyCart.adToBuyCart', $id))->assertUnprocessable();
        $this->variation->product->delete();
        $this->getJson(route('sales-assistant.history'))->assertJsonCount(0, 'turns.0.products');
        $this->postJson(route('BuyCart.adToBuyCart', $id))->assertNotFound();
    }

    /** Verify persisted memory, encryption, safe request content, and idempotent retries. */
    public function test_memory_is_encrypted_and_retries_reuse_the_answer(): void
    {
        $this->fakeAi(['answer' => 'شرایط نور را بگویید.'], ['answer' => 'نور غیرمستقیم را بررسی کنید.']);
        $payload = $this->message('گیاه من پتوس است، user@example.com');
        $this->actingAs($this->buyer)->postJson(route('sales-assistant.send'), $payload)->assertOk();
        $this->postJson(route('sales-assistant.send'), $payload)->assertOk();
        $this->assertDatabaseCount('sales_chat_turns', 1);
        $this->assertNotSame($payload['message'], DB::table('sales_chat_turns')->value('question'));
        $this->assertNotSame('شرایط نور را بگویید.', DB::table('sales_chat_turns')->value('answer'));
        $this->postJson(route('sales-assistant.send'), $this->message('کنار پنجره است.'))->assertOk();

        Http::assertSentCount(2);
        $request = Http::recorded()[1][0];
        $this->assertSame('openai/gpt-6-luna', $request['model']);
        $this->assertSame(['type' => 'json_object'], $request['response_format']);
        $this->assertSame(550, $request['max_completion_tokens']);
        $this->assertTrue($request->hasHeader('Authorization', 'Bearer fake-chabokan'));
        $this->assertSame(['system', 'user', 'assistant', 'user'], array_column($request['messages'], 'role'));
        $this->assertStringContainsString('پتوس', $request['messages'][1]['content']);
        $this->assertStringNotContainsString('user@example.com', $request['messages'][1]['content']);
        $this->postJson(route('sales-assistant.send'), array_replace($payload, ['message' => 'متن دیگری']))->assertConflict();
    }

    /** Verify that a provider failure can be retried on the same saved turn. */
    public function test_failed_completion_is_saved_and_recoverable(): void
    {
        config(['sales-assistant.enabled' => true, 'sales-assistant.api_key' => 'fake-chabokan']);
        Http::fake([ChabokanChat::URL => Http::sequence()
            ->push(['error' => 'Sensitive upstream details'], 429)
            ->push(['choices' => [['message' => ['content' => 'invalid json']]]])
            ->push(['choices' => [['message' => ['content' => 'still invalid']]]])
            ->push($this->completion(['answer' => 'پاسخ آماده است.']))]);
        $payload = $this->message();
        $this->actingAs($this->buyer)->postJson(route('sales-assistant.send'), $payload)
            ->assertServiceUnavailable()->assertDontSee('Sensitive upstream details');
        $this->getJson(route('sales-assistant.history'))->assertJsonPath('turns.0.answer', null);
        $this->postJson(route('sales-assistant.send'), $payload)->assertStatus(502);
        $this->postJson(route('sales-assistant.send'), $payload)->assertOk()->assertJsonPath('answer', 'پاسخ آماده است.');
        $this->assertDatabaseCount('sales_chat_turns', 1);
    }

    /** Verify that a malformed answer is recovered within the same send without duplicating history. */
    public function test_completion_format_retry_recovers_a_single_markdown_json_block(): void
    {
        config(['sales-assistant.enabled' => true, 'sales-assistant.api_key' => 'fake-chabokan']);
        Http::fake([ChabokanChat::URL => Http::sequence()
            ->push(['choices' => [['message' => ['content' => '{"answer":'], 'finish_reason' => 'length']]])
            ->push(['choices' => [['message' => [
                'content' => "پاسخ ساختاریافته:\n```json\n{\"answer\":\"سلام! دربارهٔ کدام گیاه سؤال دارید؟\"}\n```",
            ], 'finish_reason' => 'stop']]])]);

        $this->actingAs($this->buyer)->postJson(route('sales-assistant.send'), $this->message('سلام'))
            ->assertOk()->assertJsonPath('answer', 'سلام! دربارهٔ کدام گیاه سؤال دارید؟');
        Http::assertSentCount(2);
        $this->assertDatabaseCount('sales_chat_turns', 1);
    }

    /** Verify that an empty plan falls back to a real greeting without showing a provider error. */
    public function test_empty_plan_recovers_through_the_answer_stage(): void
    {
        $this->fakeAi(
            ['answer' => '', 'catalog_terms' => [], 'use_previous_products' => false, 'web_topic' => ''],
            ['answer' => '', 'product_ids' => [], 'source_ids' => []],
            ['answer' => 'سلام! دربارهٔ کدام گیاه سؤال دارید؟', 'product_ids' => [], 'source_ids' => []],
        );

        $this->actingAs($this->buyer)->postJson(route('sales-assistant.send'), $this->message('سلام'))
            ->assertOk()->assertJsonPath('answer', 'سلام! دربارهٔ کدام گیاه سؤال دارید؟')
            ->assertJsonCount(0, 'products');
        Http::assertSentCount(3);
        $this->assertDatabaseCount('sales_chat_turns', 1);
    }

    /** Verify that both completion stages fit in the browser deadline and a timeout is safely retryable. */
    public function test_slow_provider_uses_extended_deadline_and_preserves_pending_turn(): void
    {
        config(['sales-assistant.enabled' => true, 'sales-assistant.api_key' => 'fake-chabokan', 'sales-assistant.timeout' => 28]);
        $attempt = 0;
        Http::fake([ChabokanChat::URL => function ($request, $options) use (&$attempt) {
            $this->assertEquals(28, $options['timeout']);
            $this->assertSame(3, $options['connect_timeout']);
            if (++$attempt === 1) {
                throw new ConnectException('Private transport details', $request->toPsrRequest(), null, ['errno' => 28]);
            }

            return Http::response($this->completion(['answer' => 'پاسخ آماده است.']));
        }]);

        $this->actingAs($this->buyer)->get(route('sales-assistant.show'))
            ->assertInertia(fn (Assert $page) => $page->where('sendTimeoutMs', 68000));
        $payload = $this->message();
        $this->postJson(route('sales-assistant.send'), $payload)
            ->assertStatus(504)->assertHeader('X-Request-ID')->assertDontSee('Private transport details');
        $this->getJson(route('sales-assistant.history'))->assertJsonPath('turns.0.answer', null);
        $this->postJson(route('sales-assistant.send'), $payload)->assertOk()->assertJsonPath('answer', 'پاسخ آماده است.');
        $this->assertDatabaseCount('sales_chat_turns', 1);
        $this->assertSame(2, $attempt);
    }

    /** Verify that optional web search sends fixed topics and accepts only approved HTTPS references. */
    public function test_web_search_uses_fixed_topics_and_verified_sources(): void
    {
        config([
            'sales-assistant.enabled' => true,
            'sales-assistant.api_key' => 'fake-chabokan',
            'sales-assistant.search_key' => 'fake-search',
        ]);
        Http::fake([
            ChabokanChat::URL => Http::sequence()
                ->push($this->completion(['web_topic' => 'pests']))
                ->push($this->completion(['answer' => 'ابتدا پشت برگ را بررسی کنید.', 'source_ids' => [0, 99]])),
            GardeningReferences::URL.'*' => Http::response(['web' => ['results' => [
                ['title' => 'Invalid', 'url' => 'https://ipm.ucanr.edu.invalid.test/page', 'description' => 'Invalid'],
                ['title' => 'Approved', 'url' => 'https://ipm.ucanr.edu/home-and-landscape/houseplant-problems/?tracking=1', 'description' => 'Check for visible insects.'],
            ]]]),
        ]);

        $this->actingAs($this->buyer)->postJson(route('sales-assistant.send'), $this->message('لطفاً برای آفت گیاه من به نام اختصاصی «نمونه خصوصی» جست‌وجو کن.'))
            ->assertOk()->assertJsonCount(1, 'sources')
            ->assertJsonPath('sources.0.url', 'https://ipm.ucanr.edu/home-and-landscape/houseplant-problems/');
        Http::assertSent(fn ($request) => str_starts_with($request->url(), GardeningReferences::URL)
            && str_contains(urldecode($request->url()), 'houseplant pest identification')
            && ! str_contains(urldecode($request->url()), 'نمونه خصوصی')
            && $request->hasHeader('X-Subscription-Token', 'fake-search'));
    }

    /** Verify that chemical guidance still references the label if live search is unavailable. */
    public function test_web_failure_falls_back_to_curated_pesticide_reference(): void
    {
        config([
            'sales-assistant.enabled' => true,
            'sales-assistant.api_key' => 'fake-chabokan',
            'sales-assistant.search_key' => 'fake-search',
        ]);
        Http::fake([
            ChabokanChat::URL => Http::sequence()
                ->push($this->completion(['web_topic' => 'label']))
                ->push($this->completion(['answer' => 'نام سم و گیاه را بفرمایید.'])),
            GardeningReferences::URL.'*' => Http::response([], 503),
        ]);

        $this->actingAs($this->buyer)->postJson(route('sales-assistant.send'), $this->message('سم را چطور استفاده کنم؟'))
            ->assertOk()->assertJsonPath('answer', fn (string $answer) => str_contains($answer, 'برچسب همان بسته'))
            ->assertJsonCount(1, 'sources')
            ->assertJsonPath('sources.0.url', 'https://ipm.ucanr.edu/home-and-landscape/reading-a-pesticide-label/');
    }

    /** Verify cursor pagination and the bounded memory sent for a follow-up. */
    public function test_history_pages_and_model_memory_are_bounded(): void
    {
        $this->fakeAi(['answer' => 'ادامهٔ راهنمایی']);
        for ($i = 1; $i <= 24; $i++) {
            SalesChatTurn::create([
                'user_id' => $this->buyer->id,
                'request_key' => (string) Str::uuid(),
                'question' => 'پرسش '.$i,
                'answer' => 'پاسخ '.$i,
            ]);
        }

        $this->actingAs($this->buyer);
        $page = $this->getJson(route('sales-assistant.history'))->assertJsonCount(20, 'turns')->assertJsonPath('turns.0.question', 'پرسش 5');
        $this->getJson(route('sales-assistant.history', ['before' => $page->json('before')]))
            ->assertJsonCount(4, 'turns')->assertJsonPath('turns.0.question', 'پرسش 1')->assertJsonPath('before', null);
        $this->postJson(route('sales-assistant.send'), $this->message())->assertOk();
        $messages = Http::recorded()[0][0]['messages'];
        $this->assertCount(18, $messages);
        $this->assertSame('پرسش 17', $messages[1]['content']);
    }

    /** Verify that disabled chat, validation, account locks, and quotas stop provider calls. */
    public function test_disabled_invalid_busy_and_rate_limited_requests_do_not_call_provider(): void
    {
        $this->fakeAi(['answer' => 'راهنمایی']);
        $this->actingAs($this->buyer);
        config(['sales-assistant.enabled' => false]);
        $this->postJson(route('sales-assistant.send'), $this->message())->assertServiceUnavailable();
        config(['sales-assistant.enabled' => true, 'sales-assistant.daily_per_account' => 4]);
        $this->postJson(route('sales-assistant.send'), $this->message(str_repeat('a', 1801)))->assertUnprocessable();
        $lock = Cache::lock('sales-assistant:account:'.$this->buyer->id, 90);
        $this->assertTrue($lock->get());
        $this->postJson(route('sales-assistant.send'), $this->message())->assertConflict();
        $lock->release();
        $this->postJson(route('sales-assistant.send'), $this->message())->assertOk();
        $this->postJson(route('sales-assistant.send'), $this->message())->assertTooManyRequests();
        Http::assertSentCount(1);
    }

    /** Verify that anonymizing a soft-deleted account also removes its saved messages. */
    public function test_account_deletion_removes_the_conversation(): void
    {
        SalesChatTurn::create(['user_id' => $this->buyer->id, 'question' => 'سلام', 'request_key' => (string) Str::uuid()]);
        app(AccountDeletionService::class)->delete($this->buyer);
        $this->assertDatabaseCount('sales_chat_turns', 0);
    }

    /** Create an independent send request with a customer-generated idempotency key. */
    private function message(string $message = 'چطور از پتوس نگهداری کنم؟'): array
    {
        return ['message' => $message, 'request_key' => (string) Str::uuid()];
    }

    /** Configure an ordered sequence of mocked completions with no network dependency. */
    private function fakeAi(array ...$outputs): void
    {
        config([
            'sales-assistant.enabled' => true,
            'sales-assistant.api_key' => 'fake-chabokan',
            'sales-assistant.model' => 'openai/gpt-6-luna',
            'sales-assistant.search_key' => null,
        ]);
        $sequence = Http::sequence();
        foreach ($outputs as $output) {
            $sequence->push($this->completion($output));
        }
        Http::fake([ChabokanChat::URL => $sequence]);
    }

    /** Wrap an assistant answer in the Chabokan-compatible completion envelope. */
    private function completion(array $output): array
    {
        return ['choices' => [['message' => ['content' => json_encode($output, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE)], 'finish_reason' => 'stop']]];
    }
}
