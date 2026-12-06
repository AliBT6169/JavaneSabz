<?php

return [
    'directory' => storage_path('backups'),
    'key' => env('BACKUP_ENCRYPTION_KEY'),
    'mysqldump' => env('BACKUP_MYSQLDUMP', 'mysqldump'),
];
