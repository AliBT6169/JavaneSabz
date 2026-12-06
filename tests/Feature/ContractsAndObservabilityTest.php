<?php

namespace Tests\Feature;

use App\Models\Equipment;
use App\Models\Notification;
use App\Models\Rate;
use App\Repositories\EquipmentRepository;
use App\Repositories\NotificationRepository;
use App\Services\RateService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Tests\Concerns\CommerceFixtures;
use Tests\TestCase;

class ContractsAndObservabilityTest extends TestCase
{
    use CommerceFixtures, RefreshDatabase;

    public function test_all_registered_controller_actions_and_literal_inertia_pages_exist(): void
    {
        foreach (app('router')->getRoutes() as $route) {
            $action = $route->getActionName();
            if (! str_starts_with($action, 'App\\')) {
                continue;
            }
            [$class, $method] = str_contains($action, '@') ? explode('@', $action, 2) : [$action, '__invoke'];
            $this->assertTrue(method_exists($class, $method), $action);
            if (str_starts_with($route->uri(), 'admin/')) {
                $this->assertContains('auth', $route->gatherMiddleware());
                $this->assertContains(\App\Http\Middleware\AdminMiddleware::class, $route->gatherMiddleware());
            }
        }
        foreach (File::allFiles(app_path('Http/Controllers')) as $file) {
            preg_match_all('/Inertia::render\([\'"]([^\'"]+)[\'"]/', File::get($file), $matches);
            foreach ($matches[1] as $page) {
                $this->assertFileExists(resource_path('js/Pages/'.$page.'.vue'), $page);
            }
        }
    }

    public function test_request_id_is_server_generated_and_security_headers_are_present(): void
    {
        $response = $this->withHeader('X-Request-ID', 'attacker-input')->get(route('login'))->assertOk();
        $this->assertMatchesRegularExpression('/^[a-f0-9-]{36}$/', $response->headers->get('X-Request-ID'));
        $response->assertHeader('X-Content-Type-Options', 'nosniff');
        $response->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    }

    public function test_gateway_failure_log_has_safe_context_without_secret_or_customer_data(): void
    {
        Log::spy();
        config(['services.zibal.merchant' => 'very-secret-merchant']);
        Http::fake(['*' => Http::response(['message' => 'very-secret-merchant'], 503)]);
        $order = $this->order();
        $this->actingAs($this->buyer)->postJson(route('ZibalPayPage', $order->id))->assertStatus(503);
        Log::shouldHaveReceived('warning')->with('payment.gateway_unavailable', \Mockery::on(function ($context) {
            $value = json_encode($context);

            return isset($context['operation'], $context['exception_type']) && ! str_contains($value, 'very-secret') && ! str_contains($value, $this->buyer->cellphone);
        }))->once();
    }

    public function test_repository_find_and_equipment_relationship_contracts(): void
    {
        $notification = Notification::create(['title' => 'T', 'body' => 'B']);
        $this->assertEquals($notification->id, app(NotificationRepository::class)->find($notification->id)->id);
        $this->assertNull(app(NotificationRepository::class)->find(99999));
        $rate = Rate::create(['user_id' => $this->buyer->id, 'rateable_id' => $this->variation->id, 'rateable_type' => $this->variation::class, 'rate' => 4]);
        $this->assertEquals($rate->id, app(RateService::class)->find($rate->id)->id);
        $equipment = Equipment::create(['name' => 'Tool', 'slug' => 'tool']);
        $repo = app(EquipmentRepository::class);
        $repo->attachProduct($equipment->id, $this->variation->product_id);
        $repo->attachProduct($equipment->id, $this->variation->product_id);
        $this->assertCount(1, $repo->products($equipment->id));
        $this->assertTrue($repo->checkItsHaveProducts($equipment->id));
        $repo->detachProduct($equipment->id, $this->variation->product_id);
        $this->assertCount(0, $repo->products($equipment->id));
        $this->assertCount(1, $repo->equipmentsDontHasProduct());
        $this->assertNull($repo->find(99999));
    }

    public function test_public_search_is_bounded_deduplicated_and_excludes_inactive_products(): void
    {
        $this->variation->update(['value' => 'Seed']);
        $this->getJson(route('ProductSearch', ['input' => 'Seed']))->assertOk()->assertJsonCount(1);
        $this->variation->product->update(['is_active' => false]);
        $this->getJson(route('ProductSearch', ['input' => 'Seed']))->assertOk()->assertJsonCount(0);
        $this->get(route('ProductShow', ['id' => $this->variation->id, 'slug' => 'seed']))->assertNotFound();
        $this->get(route('ProductShow', ['id' => 99999, 'slug' => 'missing']))->assertNotFound();
    }

    public function test_product_list_has_pagination_and_serialization_does_not_run_per_item_queries(): void
    {
        $this->get(route('products.showAll'))->assertOk()->assertInertia(fn ($page) => $page->has('data.All.meta')->has('data.All.data', 1));
        $rows = \App\Models\ProductVariation::storefront()->get();
        \Illuminate\Support\Facades\DB::enableQueryLog();
        \App\Http\Resources\Home\Product\IndexProductVariationsResource::collection($rows)->resolve();
        $this->assertCount(0, \Illuminate\Support\Facades\DB::getQueryLog());
        \Illuminate\Support\Facades\DB::disableQueryLog();
    }
}
