<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class adminSeeder extends Seeder
{
    public function run(): void
    {
        $data = config('seeding.admin');
        if (! preg_match('/^09[0-9]{9}$/', (string) $data['cellphone']) || mb_strlen((string) $data['password']) < 12) {
            throw new \RuntimeException('Set SEED_ADMIN_CELLPHONE and a SEED_ADMIN_PASSWORD of at least 12 characters.');
        }
        // Never reset the password or promote an existing account on repeated seeding.
        if (User::withTrashed()->where('cellphone', $data['cellphone'])->exists()) {
            return;
        }
        User::create(['name' => $data['name'], 'cellphone' => $data['cellphone'], 'password' => $data['password'], 'is_admin' => true, 'status' => 1]);
    }
}
