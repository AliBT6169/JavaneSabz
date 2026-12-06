<?php

namespace App\Services;

use App\Models\Order;
use App\Models\ProductVariation;
use Illuminate\Validation\ValidationException;

final class InventoryService
{
    /** Caller holds the order lock in a DB transaction; lock variations in ID order. */
    public function reserve(Order $order): void
    {
        if ($order->inventory_reserved) {
            return;
        }
        $items = $order->orderItems()->orderBy('product_variation_id')->get();
        if ($items->isEmpty()) {
            throw ValidationException::withMessages(['items' => 'سفارش بدون محصول قابل پرداخت نیست.']);
        }
        foreach ($items as $item) {
            $variation = ProductVariation::with('product.brand', 'product.category')->lockForUpdate()->find($item->product_variation_id);
            if (! $variation || ! $variation->is_active || ! $variation->product?->is_active || $variation->product->trashed() || ! $variation->product->brand?->is_active || ! $variation->product->category?->is_active || $item->quantity < 1) {
                throw ValidationException::withMessages(['items' => 'محصول قابل خرید نیست.']);
            }
            // Conditional update is also a safety net on engines with weaker row locking.
            if (! ProductVariation::whereKey($variation->id)->where('quantity', '>=', $item->quantity)->decrement('quantity', $item->quantity)) {
                throw ValidationException::withMessages(['items' => 'موجودی محصول کافی نیست.']);
            }
        }
        $order->update(['inventory_reserved' => true, 'reservation_expires_at' => now()->addMinutes(config('commerce.reservation_minutes'))]);
    }

    public function release(Order $order): void
    {
        if (! $order->inventory_reserved) {
            return;
        }
        foreach ($order->orderItems()->orderBy('product_variation_id')->get() as $item) {
            ProductVariation::withTrashed()->whereKey($item->product_variation_id)->increment('quantity', $item->quantity);
        }
        $order->update(['inventory_reserved' => false, 'reservation_expires_at' => null]);
        \App\Support\AuditLog::info('inventory.released', ['order_id' => $order->id]);
    }
}
