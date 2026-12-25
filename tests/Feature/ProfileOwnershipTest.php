<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Tests\Concerns\CommerceFixtures;
use Tests\TestCase;

class ProfileOwnershipTest extends TestCase
{
    use CommerceFixtures, RefreshDatabase;

    private function payload(): array
    {
        return ['id' => 99999, 'name' => $this->buyer->name, 'full_name' => 'Test Buyer', 'email' => $this->buyer->email, 'cellphone' => $this->buyer->cellphone, 'gender' => 1, 'image' => '/images/default/default.jpg', 'post_code' => '1234567890', 'marketing_sms_consent' => true];
    }

    public function test_profile_ignores_foreign_account_id_and_uses_the_postal_service_address(): void
    {
        config(['services.api_ir.api_key' => 'postal-test-key']);
        Http::fake(['https://s.api.ir/api/sw1/PostalCodeInfo' => Http::response([
            'success' => true,
            'data' => ['province' => 'مازندران', 'city' => 'ساری', 'address' => 'Updated address'],
        ])]);
        $other = User::factory()->create();
        $payload = $this->payload();
        $payload['id'] = $other->id;
        $payload['post_code'] = '0123456789';
        $payload['address'] = 'Untrusted address';
        $payload['city'] = 99999;
        $this->actingAs($this->buyer)->postJson(route('user.update'), $payload)->assertOk();
        $this->assertSame('Updated address', $this->buyer->fresh()->address->address);
        $this->assertNull($other->fresh()->address);
        $this->assertTrue($this->buyer->fresh()->marketing_sms_consent);
        $this->postJson(route('user.update'), $payload)->assertOk();
        Http::assertSentCount(1);
    }

    public function test_primary_login_mobile_cannot_change_without_verification_of_new_number(): void
    {
        $payload = $this->payload();
        $payload['cellphone'] = '09123456780';
        $old = $this->buyer->cellphone;
        $this->actingAs($this->buyer)->postJson(route('user.update'), $payload)->assertUnprocessable();
        $this->assertSame($old, $this->buyer->fresh()->cellphone);
        config(['services.sms.username' => 'fake', 'services.sms.password' => 'fake', 'services.sms.body_id' => 1]);
        Http::fake(['*' => Http::response(['RetStatus' => 1, 'Value' => '123'])]);
        $this->postJson(route('profile.mobile-code'), ['mobile' => $payload['cellphone']])->assertNoContent();
        $payload['mobile_code'] = explode(';', Http::recorded()->last()[0]['text'])[0];
        $this->postJson(route('user.update'), $payload)->assertOk();
        $this->assertSame($payload['cellphone'], $this->buyer->fresh()->cellphone);
    }

    public function test_open_commercial_activity_blocks_account_deletion(): void
    {
        $this->order();
        $this->actingAs($this->buyer)->deleteJson(route('profile.destroy'), ['password' => 'password'])->assertStatus(409);
        $this->assertNotNull(User::find($this->buyer->id));
    }

    public function test_admin_seed_requires_explicit_credentials_and_never_resets_existing_account(): void
    {
        config(['seeding.admin' => ['name' => 'seed-admin', 'cellphone' => '09123456781', 'password' => 'safe-test-password']]);
        $this->seed(\Database\Seeders\adminSeeder::class);
        $admin = User::where('cellphone', '09123456781')->firstOrFail();
        $passwordHash = $admin->password;
        config(['seeding.admin.password' => 'another-safe-password']);
        $this->seed(\Database\Seeders\adminSeeder::class);
        $this->assertSame($passwordHash, $admin->fresh()->password);
        $this->assertTrue((bool) $admin->is_admin);
    }
}
