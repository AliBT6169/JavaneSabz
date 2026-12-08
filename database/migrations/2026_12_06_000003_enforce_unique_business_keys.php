<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    private const KEYS = ['buy_carts' => ['user_id', 'product_variation_id'], 'rates' => ['user_id', 'rateable_id', 'rateable_type'], 'product_equipment' => ['product_id', 'equipment_id']];

    public function up(): void
    {
        foreach (self::KEYS as $name => $columns) {
            if (DB::table($name)->select($columns)->groupBy($columns)->havingRaw('COUNT(*) > 1')->exists()) {
                throw new RuntimeException('Duplicate business keys in '.$name.': reconcile existing rows before migration. No data has been deleted.');
            }
        }
        foreach (self::KEYS as $name => $columns) {
            Schema::table($name, fn (Blueprint $table) => $table->unique($columns));
        }
    }

    public function down(): void
    {
        foreach (self::KEYS as $name => $columns) {
            // InnoDB may replace its implicit FK index with our composite unique index.
            // Restore a supporting index before removing that unique constraint.
            $index = $name.'_rollback_fk_index';
            if (DB::getDriverName() === 'mysql' && ! Schema::hasIndex($name, $index)) {
                Schema::table($name, fn (Blueprint $table) => $table->index($columns[0], $index));
            }
            Schema::table($name, fn (Blueprint $table) => $table->dropUnique($columns));
        }
    }
};
