<?php

namespace App\Services;

use App\Support\EncryptedArchive;
use Illuminate\Database\Connection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use PharData;
use Symfony\Component\Process\Process;

final class BackupService
{
    public function __construct(private EncryptedArchive $encryption) {}

    public function createMysqlDump(): string
    {
        $connection = DB::connection();
        if (! in_array($connection->getDriverName(), ['mysql', 'mariadb'], true)) {
            throw new \RuntimeException('The --mysql-only backup requires a MySQL or MariaDB connection.');
        }

        $root = storage_path('db_backups');
        File::ensureDirectoryExists($root, 0700);
        $id = (string) Str::uuid();
        $path = $root.'/'.now()->format('Y-m-d_H-i-s').'-'.$id.'.sql';
        $temporaryPath = $path.'.part';

        try {
            $this->dumpMysql($connection, $temporaryPath);
            chmod($temporaryPath, 0600);
            if (! rename($temporaryPath, $path)) {
                throw new \RuntimeException('Cannot finalize SQL backup.');
            }
            Log::notice('backup.created', ['backup_id' => $id, 'file_count' => 1]);

            return $path;
        } finally {
            if (is_file($temporaryPath)) {
                unlink($temporaryPath);
            }
        }
    }

    public function create(): string
    {
        $this->encryption->key();
        $connection = DB::connection();
        $driver = $connection->getDriverName();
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
            if ($driver === 'sqlite') {
                $dump = $stage.'/database.sqlite';
                $connection->getPdo()->exec('VACUUM INTO '.$connection->getPdo()->quote($dump));
            } elseif (in_array($driver, ['mysql', 'mariadb'], true)) {
                $dump = $stage.'/database.sql';
                $this->dumpMysql($connection, $dump);
            } else {
                throw new \RuntimeException('Backup supports SQLite and MySQL/MariaDB only.');
            }
            $tar = new PharData($tarPath);
            $manifest = ['version' => 1, 'driver' => $driver, 'created_at' => now()->toIso8601String(), 'files' => []];
            $tar->addFile($dump, basename($dump));
            $manifest['files'][basename($dump)] = hash_file('sha256', $dump);
            $mediaDirectories = ['public-images' => public_path('images'), 'public-videos' => public_path('videos'), 'storage-public' => storage_path('app/public')];
            foreach ($mediaDirectories as $prefix => $directory) {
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

    private function dumpMysql(Connection $connection, string $dump): void
    {
        $db = $connection->getConfig();
        $args = [config('backup.mysqldump'), '--single-transaction', '--quick', '--hex-blob', '--no-tablespaces',
            '--routines', '--events', '--triggers', '--default-character-set='.$db['charset'], '--user='.$db['username']];
        $version = new Process([$args[0], '--version'], timeout: 10);
        $version->mustRun();
        if (! str_contains(strtolower($version->getOutput()), 'mariadb')) {
            $args[] = '--set-gtid-purged=OFF';
        }
        if (! empty($db['unix_socket'])) {
            array_push($args, '--protocol=SOCKET', '--socket='.$db['unix_socket']);
        } else {
            array_push($args, '--protocol=TCP', '--host='.$db['host'], '--port='.$db['port']);
        }
        if (! empty($db['options'][\PDO::MYSQL_ATTR_SSL_CA])) {
            $args[] = '--ssl-ca='.$db['options'][\PDO::MYSQL_ATTR_SSL_CA];
        }
        array_push($args, '--result-file='.$dump, '--', $connection->getDatabaseName());
        $process = new Process($args, null, ['MYSQL_PWD' => (string) $db['password']], timeout: 600);
        $process->run();
        if (! $process->isSuccessful()) {
            throw new \RuntimeException('Database backup failed; inspect DB tool configuration. No credential or dump is written to logs.');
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
