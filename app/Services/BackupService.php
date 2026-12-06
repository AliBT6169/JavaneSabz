<?php

namespace App\Services;

use App\Support\EncryptedArchive;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use PharData;
use Symfony\Component\Process\Process;

final class BackupService
{
    public function __construct(private EncryptedArchive $encryption) {}

    public function create(): string
    {
        $this->encryption->key();
        if (app()->isProduction() && ! app()->isDownForMaintenance()) {
            throw new \RuntimeException('Use maintenance mode and pause workers for a consistent production DB/media backup.');
        }
        $root = config('backup.directory');
        File::ensureDirectoryExists($root, 0700);
        $id = (string) Str::uuid();
        $stage = $root.'/.stage-'.$id;
        File::ensureDirectoryExists($stage, 0700);
        $tarPath = $stage.'/snapshot.tar';
        $final = $root.'/'.now()->format('Ymd-His').'-'.$id.'.jsbackup';
        try {
            $driver = DB::getDriverName();
            if ($driver === 'sqlite') {
                $dump = $stage.'/database.sqlite';
                DB::getPdo()->exec('VACUUM INTO '.DB::getPdo()->quote($dump));
            } elseif ($driver === 'mysql') {
                $dump = $stage.'/database.sql';
                $db = config('database.connections.'.config('database.default'));
                $args = [config('backup.mysqldump'), '--single-transaction', '--quick', '--hex-blob', '--host='.$db['host'], '--port='.$db['port'], '--user='.$db['username'], '--result-file='.$dump, $db['database']];
                $process = new Process($args, null, ['MYSQL_PWD' => $db['password']], timeout: 600);
                $process->run();
                if (! $process->isSuccessful()) {
                    throw new \RuntimeException('Database backup failed; inspect DB tool configuration. No credential or dump is written to logs.');
                }
            } else {
                throw new \RuntimeException('Backup supports SQLite and MySQL/MariaDB only.');
            }
            $tar = new PharData($tarPath);
            $manifest = ['version' => 1, 'driver' => $driver, 'created_at' => now()->toIso8601String(), 'files' => []];
            $tar->addFile($dump, basename($dump));
            $manifest['files'][basename($dump)] = hash_file('sha256', $dump);
            foreach (['public-images' => public_path('images'), 'public-videos' => public_path('videos'), 'storage-public' => storage_path('app/public')] as $prefix => $directory) {
                if (! is_dir($directory)) {
                    continue;
                }
                foreach (File::allFiles($directory) as $file) {
                    if ($file->isLink()) {
                        continue;
                    }
                    $relative = 'media/'.$prefix.'/'.str_replace('\\', '/', $file->getRelativePathname());
                    $tar->addFile($file->getPathname(), $relative);
                    $manifest['files'][$relative] = hash_file('sha256', $file->getPathname());
                }
            }
            $tar->addFromString('manifest.json', json_encode($manifest, JSON_THROW_ON_ERROR));
            unset($tar);
            $this->encryption->seal($tarPath, $final.'.part');
            $this->verify($final.'.part');
            if (! rename($final.'.part', $final)) {
                throw new \RuntimeException('Cannot finalize backup');
            }
            Log::notice('backup.created', ['backup_id' => $id, 'file_count' => count($manifest['files'])]);

            return $final;
        } catch (\Throwable $e) {
            @unlink($final.'.part');
            throw $e;
        } finally {
            File::deleteDirectory($stage);
        }
    }

    public function verify(string $path): array
    {
        $stage = config('backup.directory').'/.verify-'.Str::uuid();
        File::ensureDirectoryExists($stage, 0700);
        try {
            $target = $stage.'/snapshot.tar';
            $this->encryption->open($path, $target);
            $tar = new PharData($target);
            $manifest = json_decode($tar['manifest.json']->getContent(), true, flags: JSON_THROW_ON_ERROR);
            if (($manifest['version'] ?? null) !== 1 || ! is_array($manifest['files'] ?? null)) {
                throw new \RuntimeException('Invalid backup manifest');
            }
            foreach ($manifest['files'] as $name => $hash) {
                if (str_contains($name, '..') || str_starts_with($name, '/') || ! isset($tar[$name]) || ! hash_equals($hash, hash_file('sha256', 'phar://'.$target.'/'.$name))) {
                    throw new \RuntimeException('Backup file checksum failed');
                }
            }
            unset($tar);
            Log::notice('backup.verified', ['file_count' => count($manifest['files'])]);

            return $manifest;
        } finally {
            File::deleteDirectory($stage);
        }
    }

    public function extract(string $path, string $destination): void
    {
        $manifest = $this->verify($path);
        if (file_exists($destination) || ! mkdir($destination, 0700)) {
            throw new \RuntimeException('Restore destination must be a new directory with an existing parent.');
        }
        $tarPath = $destination.'/.snapshot.tar';
        try {
            $this->encryption->open($path, $tarPath);
            $tar = new PharData($tarPath);
            foreach ($manifest['files'] as $name => $hash) {
                if (str_contains($name, '..') || str_contains($name, '\\') || (! str_starts_with($name, 'media/') && ! in_array($name, ['database.sql', 'database.sqlite'], true))) {
                    throw new \RuntimeException('Unsafe archive entry');
                }
                $target = $destination.'/'.$name;
                File::ensureDirectoryExists(dirname($target), 0700);
                $source = fopen('phar://'.$tarPath.'/'.$name, 'rb');
                $output = fopen($target, 'xb');
                try {
                    stream_copy_to_stream($source, $output);
                } finally {
                    fclose($source);
                    fclose($output);
                }
                chmod($target, 0600);
            }
            unset($tar);
            unlink($tarPath);
        } catch (\Throwable $e) {
            File::deleteDirectory($destination);
            throw $e;
        }
    }
}
