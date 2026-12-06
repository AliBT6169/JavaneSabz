<?php

namespace App\Http\Controllers;

use App\Http\Resources\Home\Product\IndexProductVariationsResource;
use App\Services\CatalogBrowseService;
use Inertia\Inertia;

class SearchController extends Controller
{
    public function searchPage()
    {
        return Inertia::render('SearchPage');
    }

    public function search(CatalogBrowseService $catalog, string $input = '')
    {
        abort_if($input === '' || mb_strlen($input) > 100, 422);
        $results = $catalog->query()->where(fn ($q) => $q->where('value', 'like', '%'.$input.'%')->orWhereHas('product', fn ($p) => $p->where('name', 'like', '%'.$input.'%')))->latest()->limit(50)->get();

        return response()->json(IndexProductVariationsResource::collection($results));
    }
}
