<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class adminSeeder extends Seeder
{
    public function run(): void
    {
        $data = config('seeding.admin');
        if (! preg_match('/^09[0-9]{9}$/', (string) $data['cellphone']) || mb_strlen((string) $data['password']) < 8) {
            throw new \RuntimeException('Set SEED_ADMIN_CELLPHONE and a SEED_ADMIN_PASSWORD of at least 12 characters.');
        }
        $secondAdmin = config('seeding.second_admin');
        $hasSecondAdmin = collect($secondAdmin)->contains(fn ($value) => $value !== null && $value !== '');

        DB::transaction(function () use ($data, $secondAdmin, $hasSecondAdmin) {
            $this->createAdmin($data);

            if ($hasSecondAdmin) {
                if (trim((string) $secondAdmin['name']) === ''
                    || ! preg_match('/^09[0-9]{9}$/', (string) $secondAdmin['cellphone'])
                    || mb_strlen((string) $secondAdmin['password']) < 8) {
                    throw new \RuntimeException('Set SEED_SECOND_ADMIN_NAME, SEED_SECOND_ADMIN_CELLPHONE and a SEED_SECOND_ADMIN_PASSWORD of at least 12 characters.');
                }

                if ($secondAdmin['cellphone'] === $data['cellphone']) {
                    throw new \RuntimeException('The second admin must use a different cellphone.');
                }

                $this->createAdmin($secondAdmin, requireUniqueName: true);
            }
        });
    }

    private function createAdmin(array $data, bool $requireUniqueName = false): void
    {
        // Never reset the password or promote an existing account on repeated seeding.
        if (User::withTrashed()->where('cellphone', $data['cellphone'])->exists()) {
            return;
        }

        if ($requireUniqueName && User::where('name', $data['name'])->exists()) {
            throw new \RuntimeException('The second admin must use a unique login name.');
        }

        User::create(['name' => $data['name'], 'cellphone' => $data['cellphone'], 'password' => $data['password'], 'is_admin' => true, 'status' => 1]);
    }
}
