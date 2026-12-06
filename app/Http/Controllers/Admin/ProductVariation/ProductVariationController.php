<?php

namespace App\Http\Controllers\Admin\ProductVariation;

use App\Http\Controllers\Controller;
use App\Http\Resources\Admin\ProductVariations\ProductVariationsResource;
use App\Models\ProductVariation;

class ProductVariationController extends Controller
{
    public function show()
    {
        return response()->json(ProductVariationsResource::collection(ProductVariation::latest()->get()), 200);
    }

    public function Increment(int $id)
    {
        ProductVariation::findOrFail($id)->increment('quantity');
        \Illuminate\Support\Facades\Log::notice('inventory.adjusted', ['variation_id' => $id, 'delta' => 1, 'actor_id' => auth()->id()]);
    }

    public function Decrement(int $id)
    {
        ProductVariation::findOrFail($id);
        abort_unless(ProductVariation::whereKey($id)->where('quantity', '>', 0)->decrement('quantity'), 409, 'موجودی کافی نیست.');
        \Illuminate\Support\Facades\Log::notice('inventory.adjusted', ['variation_id' => $id, 'delta' => -1, 'actor_id' => auth()->id()]);
    }
}
