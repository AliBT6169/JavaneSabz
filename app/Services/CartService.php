<?php

namespace App\Services;

use App\Models\ProductVariation;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

final class CartService
{
    public function add(User $user, int $variationId): array
    {
        return DB::transaction(function () use ($user, $variationId) {
            User::lockForUpdate()->findOrFail($user->id);
            $variation = ProductVariation::with('product.brand', 'product.category')->findOrFail($variationId);
            abort_unless($variation->is_active && $variation->product?->is_active && $variation->product->brand?->is_active && $variation->product->category?->is_active, 404);
            $item = $user->buy_carts()->where('product_variation_id', $variationId)->first();
            $this->checkQuantity(($item?->quantity ?? 0) + 1, $variation->quantity);
            if ($item) {
                $item->increment('quantity');

                return [$item, 'increment'];
            }

            return [$user->buy_carts()->create(['product_variation_id' => $variationId, 'quantity' => 1]), 'create'];
        }, 3);
    }

    public function change(User $user, int $itemId, int $delta): string
    {
        return DB::transaction(function () use ($user, $itemId, $delta) {
            User::lockForUpdate()->findOrFail($user->id);
            $item = $user->buy_carts()->findOrFail($itemId);
            $quantity = $item->quantity + $delta;
            if ($quantity <= 0) {
                $item->delete();

                return 'deleted';
            }
            $this->checkQuantity($quantity, $item->product_variation?->quantity ?? 0);
            $item->update(['quantity' => $quantity]);

            return $delta > 0 ? 'increment' : 'decrement';
        }, 3);
    }

    public function delete(User $user, int $itemId): void
    {
        DB::transaction(function () use ($user, $itemId) {
            User::lockForUpdate()->findOrFail($user->id);
            $user->buy_carts()->findOrFail($itemId)->delete();
        });
    }

    private function checkQuantity(int $quantity, int $available): void
    {
        if ($quantity < 1 || $quantity > 255 || $quantity > $available) {
            throw ValidationException::withMessages(['quantity' => 'تعداد درخواستی از موجودی مجاز بیشتر است.']);
        }
    }
}
