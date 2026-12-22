<?php

namespace Tests\Feature;

use App\Models\SalesChatTurn;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AdminSalesChatTest extends TestCase
{
    use RefreshDatabase;

    public function test_only_admin_can_browse_and_read_selected_history(): void
    {
        $buyer = User::factory()->create();
        $admin = User::factory()->create(['is_admin' => true]);
        foreach ([$buyer, $admin] as $person) {
            SalesChatTurn::create(['user_id' => $person->id, 'request_key' => Str::uuid(),
                'question' => 'question', 'answer' => 'answer']);
        }
        $url = route('admin.sales-chats.index', $buyer);
        $this->actingAs($buyer)->get($url)->assertNotFound();
        $this->actingAs($admin)->get(route('admin.sales-chats.index', ['q' => $buyer->cellphone]))
            ->assertInertia(fn (Assert $page) => $page->has('items.data', 1)->where('items.data.0.id', $buyer->id));
        $this->get($url)->assertInertia(fn (Assert $page) => $page->has('items.data', 1)
            ->where('customer.id', $buyer->id)->where('items.data.0.answer', 'answer'));
    }
}
