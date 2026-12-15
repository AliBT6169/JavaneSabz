<?php

namespace App\Services;

use App\Models\ProductVariation;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

final class CartService
{
    /** Add one storefront item after verifying current visibility, price, and quantity under a row lock. */
    public function add(User $user, int $variationId): array
    {
        return DB::transaction(function () use ($user, $variationId) {
            User::lockForUpdate()->findOrFail($user->id);
            $variation = ProductVariation::query()->visibleInStorefront()->lockForUpdate()->find($variationId);
            if (! $variation || $variation->sale_price === null || $variation->sale_price < 0) {
                Log::notice('cart.add.unavailable', ['variation_id' => $variationId]);
                abort(404, 'این محصول در حال حاضر قابل خرید نیست.');
            }

            $item = $user->buy_carts()->where('product_variation_id', $variationId)->first();
            $requested = ($item?->quantity ?? 0) + 1;
            if ($requested > min(255, $variation->quantity)) {
                Log::notice('cart.add.insufficient_stock', ['variation_id' => $variationId, 'requested' => $requested, 'available' => $variation->quantity]);
            }
            $this->checkQuantity($requested, $variation->quantity);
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
