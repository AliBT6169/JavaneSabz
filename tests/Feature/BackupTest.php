<?php

namespace Tests\Feature;

use App\Models\User;
use App\Services\BackupService;
use Illuminate\Foundation\Testing\DatabaseMigrations;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Tests\TestCase;

class BackupTest extends TestCase
{
    use DatabaseMigrations;

    private string $root;

    protected function setUp(): void
    {
        parent::setUp();
        if (! extension_loaded('sodium')) {
            $this->markTestSkipped('Run PHP with sodium for backup tests.');
        }
        $this->root = storage_path('framework/testing/backup-'.Str::uuid());
        File::ensureDirectoryExists($this->root.'/public/images');
        $this->app->usePublicPath($this->root.'/public');
        config(['backup.directory' => $this->root.'/archives', 'backup.key' => base64_encode(random_bytes(32))]);
        file_put_contents(public_path('images/test.txt'), 'media content');
    }

    protected function tearDown(): void
    {
        if (isset($this->root)) {
            File::deleteDirectory($this->root);
        }
        parent::tearDown();
    }

    public function test_encrypted_snapshot_can_be_verified_extracted_and_restored_to_isolated_sqlite(): void
    {
        User::factory()->create(['name' => 'RestoreUser']);
        $service = app(BackupService::class);
        $archive = $service->create();
        $this->assertStringNotContainsString('RestoreUser', file_get_contents($archive));
        $manifest = $service->verify($archive);
        $this->assertArrayHasKey('database.sqlite', $manifest['files']);
        $service->extract($archive, $this->root.'/restored');
        $pdo = new \PDO('sqlite:'.$this->root.'/restored/database.sqlite');
        $this->assertSame('RestoreUser', $pdo->query('SELECT name FROM users')->fetchColumn());
        $this->assertSame('media content', file_get_contents($this->root.'/restored/media/public-images/test.txt'));
        $pdo = null;
    }

    public function test_tampering_or_wrong_key_is_rejected_and_destination_is_not_overwritten(): void
    {
        $service = app(BackupService::class);
        $archive = $service->create();
        $bytes = file_get_contents($archive);
        $bytes[50] = chr(ord($bytes[50]) ^ 1);
        file_put_contents($archive, $bytes);
        $this->expectException(\RuntimeException::class);
        $service->verify($archive);
    }

    public function test_existing_restore_destination_is_never_overwritten(): void
    {
        $service = app(BackupService::class);
        $archive = $service->create();
        $this->expectException(\RuntimeException::class);
        $service->extract($archive, $this->root.'/public');
    }

    public function test_wrong_key_never_decrypts_a_backup(): void
    {
        $service = app(BackupService::class);
        $archive = $service->create();
        config(['backup.key' => base64_encode(random_bytes(32))]);
        $this->expectException(\RuntimeException::class);
        $service->verify($archive);
    }

    public function test_truncated_backup_is_not_accepted(): void
    {
        $service = app(BackupService::class);
        $archive = $service->create();
        file_put_contents($archive, substr(file_get_contents($archive), 0, -20));
        $this->expectException(\RuntimeException::class);
        $service->verify($archive);
    }
}
