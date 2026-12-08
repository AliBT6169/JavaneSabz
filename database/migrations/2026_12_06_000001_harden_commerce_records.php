<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Fail before DDL on ambiguous legacy gateway identifiers; never silently delete history.
        if (DB::table('transactions')->select('track_id')->whereNotNull('track_id')->groupBy('track_id')->havingRaw('COUNT(*) > 1')->exists()) {
            throw new RuntimeException('Duplicate transaction track_id values: reconcile with the gateway before migration.');
        }
        Schema::table('orders', function (Blueprint $table) {
            $table->boolean('inventory_reserved')->default(false);
            $table->timestamp('reservation_expires_at')->nullable()->index();
            $table->timestamp('delivered_at')->nullable();
            $table->timestamp('return_requested_at')->nullable();
            $table->timestamp('refund_requested_at')->nullable();
            $table->unsignedBigInteger('refund_amount')->nullable();
            $table->text('refund_card')->nullable();
            $table->foreignId('coupon_id')->nullable()->constrained('coupons')->restrictOnDelete();
        });
        Schema::table('order_items', function (Blueprint $table) {
            $table->json('product_snapshot')->nullable();
        });
        Schema::table('transactions', function (Blueprint $table) {
            $table->unsignedBigInteger('amount_rial')->nullable();
            $table->timestamp('verified_at')->nullable();
            $table->string('gateway_reference')->nullable();
            $table->unique('track_id');
        });
        Schema::table('gallery', function (Blueprint $table) {
            $table->foreignId('uploaded_by')->nullable()->constrained('users')->nullOnDelete();
            $table->boolean('is_temporary')->default(false)->index();
        });
        // Monetary snapshots for pre-existing attempts. No gateway calls or stock changes.
        DB::table('transactions')->orderBy('id')->chunkById(200, function ($rows) {
            foreach ($rows as $row) {
                $amount = DB::table('orders')->where('id', $row->order_id)->value('paying_amount');
                DB::table('transactions')->where('id', $row->id)->update(['amount_rial' => $amount === null ? null : $amount * 10, 'verified_at' => (int) $row->status === 2 ? $row->updated_at : null]);
            }
        });
        // Legacy paid active orders already deducted stock in the old payment path.
        // Mark that fact without changing inventory a second time.
        DB::table('orders')->where('payment_status', 1)->whereIn('status', [0, 1, 2])->update(['inventory_reserved' => true]);
        DB::table('order_items')->orderBy('id')->chunkById(200, function ($rows) {
            foreach ($rows as $item) {
                $variation = DB::table('product_variations')->where('id', $item->product_variation_id)->first();
                $product = $variation ? DB::table('products')->where('id', $variation->product_id)->first() : null;
                if ($product) {
                    DB::table('order_items')->where('id', $item->id)->update(['product_snapshot' => json_encode(['name' => $product->name, 'value' => $variation->value, 'image' => $product->primary_image, 'unit_price' => $item->quantity > 0 ? intdiv($item->price, $item->quantity) : 0, 'legacy_snapshot' => true], JSON_THROW_ON_ERROR)]);
                }
            }
        });
        foreach (['users', 'products', 'product_variations'] as $name) {
            Schema::table($name, fn (Blueprint $table) => $table->softDeletes());
        }
        foreach (['orders' => ['user_id'], 'order_items' => ['product_variation_id'], 'transactions' => ['order_id', 'user_id']] as $name => $columns) {
            foreach ($columns as $column) {
                Schema::table($name, function (Blueprint $table) use ($column) {
                    $table->dropForeign([$column]);
                    $table->foreign($column)->references('id')->on($column === 'user_id' ? 'users' : ($column === 'order_id' ? 'orders' : 'product_variations'))->restrictOnDelete();
                });
            }
        }
    }

    public function down(): void
    {
        foreach (['orders' => ['user_id'], 'order_items' => ['product_variation_id'], 'transactions' => ['order_id', 'user_id']] as $name => $columns) {
            foreach ($columns as $column) {
                Schema::table($name, function (Blueprint $table) use ($column) {
                    $table->dropForeign([$column]);
                    $table->foreign($column)->references('id')->on($column === 'user_id' ? 'users' : ($column === 'order_id' ? 'orders' : 'product_variations'))->cascadeOnDelete();
                });
            }
        }
        foreach (['users', 'products', 'product_variations'] as $name) {
            Schema::table($name, fn (Blueprint $table) => $table->dropSoftDeletes());
        }
        Schema::table('gallery', function (Blueprint $table) {
            $table->dropIndex(['is_temporary']);
            $table->dropConstrainedForeignId('uploaded_by');
            $table->dropColumn('is_temporary');
        });
        Schema::table('transactions', function (Blueprint $table) {
            $table->dropUnique(['track_id']);
            $table->dropColumn(['amount_rial', 'verified_at', 'gateway_reference']);
        });
        Schema::table('order_items', fn (Blueprint $table) => $table->dropColumn('product_snapshot'));
        Schema::table('orders', function (Blueprint $table) {
            $table->dropConstrainedForeignId('coupon_id');
            $table->dropIndex(['reservation_expires_at']);
            $table->dropColumn(['inventory_reserved', 'reservation_expires_at', 'delivered_at', 'return_requested_at', 'refund_requested_at', 'refund_amount', 'refund_card']);
        });
    }
};
