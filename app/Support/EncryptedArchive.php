<?php

namespace App\Support;

/** Bounded-memory authenticated file encryption using libsodium secretstream. */
final class EncryptedArchive
{
    private const SIZE = 65536;

    public function key(): string
    {
        if (! extension_loaded('sodium')) {
            throw new \RuntimeException('Enable the PHP sodium extension for encrypted backups.');
        }
        $key = base64_decode((string) config('backup.key'), true);
        if ($key === false || strlen($key) !== SODIUM_CRYPTO_SECRETSTREAM_XCHACHA20POLY1305_KEYBYTES) {
            throw new \RuntimeException('BACKUP_ENCRYPTION_KEY must be a separate base64 encoded 32 byte key.');
        }

        return $key;
    }

    public function seal(string $source, string $destination): void
    {
        [$state, $header] = sodium_crypto_secretstream_xchacha20poly1305_init_push($this->key());
        $in = fopen($source, 'rb');
        $out = fopen($destination, 'xb');
        if (! $in || ! $out) {
            throw new \RuntimeException('Cannot open backup streams');
        }
        try {
            $this->write($out, 'JSBACKUP1'.$header);
            while (! feof($in)) {
                $chunk = fread($in, self::SIZE);
                if ($chunk === false) {
                    throw new \RuntimeException('Cannot read backup');
                }
                $cipher = sodium_crypto_secretstream_xchacha20poly1305_push($state, $chunk);
                $this->write($out, pack('N', strlen($cipher)).$cipher);
            }
            $final = sodium_crypto_secretstream_xchacha20poly1305_push($state, '', '', SODIUM_CRYPTO_SECRETSTREAM_XCHACHA20POLY1305_TAG_FINAL);
            $this->write($out, pack('N', strlen($final)).$final);
            fflush($out);
        } finally {
            fclose($in);
            fclose($out);
            sodium_memzero($state);
        }
        chmod($destination, 0600);
    }

    public function open(string $source, string $destination): void
    {
        $key = $this->key();
        $in = fopen($source, 'rb');
        $out = fopen($destination, 'xb');
        if (! $in || ! $out) {
            throw new \RuntimeException('Cannot open backup streams');
        }
        try {
            if ($this->read($in, 9) !== 'JSBACKUP1') {
                throw new \RuntimeException('Invalid backup format');
            }
            $state = sodium_crypto_secretstream_xchacha20poly1305_init_pull($this->read($in, SODIUM_CRYPTO_SECRETSTREAM_XCHACHA20POLY1305_HEADERBYTES), $key);
            while (true) {
                $size = unpack('Nsize', $this->read($in, 4))['size'];
                if ($size < SODIUM_CRYPTO_SECRETSTREAM_XCHACHA20POLY1305_ABYTES || $size > self::SIZE + SODIUM_CRYPTO_SECRETSTREAM_XCHACHA20POLY1305_ABYTES) {
                    throw new \RuntimeException('Invalid backup frame');
                }
                $result = sodium_crypto_secretstream_xchacha20poly1305_pull($state, $this->read($in, $size));
                if ($result === false) {
                    throw new \RuntimeException('Backup authentication failed');
                }
                [$plaintext, $tag] = $result;
                if ($tag === SODIUM_CRYPTO_SECRETSTREAM_XCHACHA20POLY1305_TAG_FINAL) {
                    if ($plaintext !== '' || fread($in, 1) !== '') {
                        throw new \RuntimeException('Unexpected trailing backup data');
                    }
                    break;
                }
                $this->write($out, $plaintext);
            }
        } catch (\Throwable $e) {
            fclose($out);
            $out = null;
            @unlink($destination);
            throw $e;
        } finally {
            fclose($in);
            if (is_resource($out)) {
                fclose($out);
            } if (isset($state)) {
                sodium_memzero($state);
            }
        }
    }

    private function read($stream, int $size): string
    {
        $data = '';
        while (strlen($data) < $size) {
            $part = fread($stream, $size - strlen($data));
            if ($part === false || $part === '') {
                throw new \RuntimeException('Truncated backup');
            }
            $data .= $part;
        }

        return $data;
    }

    private function write($stream, string $data): void
    {
        $offset = 0;
        while ($offset < strlen($data)) {
            $written = fwrite($stream, substr($data, $offset));
            if ($written === false || $written === 0) {
                throw new \RuntimeException('Backup write failed');
            }
            $offset += $written;
        }
    }
}
