<?php

namespace App\Http\Controllers\User\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\ProductVariation;
use App\Models\Wishlist;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class WishListController extends Controller
{
    public function store(Request $request, int $product_id, int $user_id)
    {
        abort_unless($user_id === $request->user()->id, 403);
        $v = ProductVariation::with('product')->findOrFail($product_id);
        abort_unless($v->is_active && $v->product?->is_active, 404);
        // Composite PK makes repeated and concurrent requests safe.
        DB::table('wishlists')->insertOrIgnore(['user_id' => $request->user()->id, 'product_variation_id' => $v->id, 'created_at' => now(), 'updated_at' => now()]);

        return ['id' => $v->id, 'name' => $v->product->name, 'image' => $v->product->primary_image, 'price' => $v->sale_price, 'is_liked' => true];
    }

    public function destroy(Request $request, int $product_id, int $user_id)
    {
        abort_unless($user_id === $request->user()->id, 403);

        return response()->json(Wishlist::where('user_id', $request->user()->id)->where('product_variation_id', $product_id)->delete());
    }
}
