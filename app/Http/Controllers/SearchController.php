<?php

namespace App\Http\Controllers;

use App\Http\Resources\Home\Product\IndexProductVariationsResource;
use App\Services\CatalogBrowseService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SearchController extends Controller
{
    public function searchPage(Request $request, CatalogBrowseService $catalog)
    {
        $input = $request->query('q');
        $query = is_string($input) ? mb_substr(trim($input), 0, 100) : '';

        $listing = $query === '' ? ['products' => ['data' => []], 'filter' => 'all', 'sort' => 'newest']
            : $catalog->filteredListing(
                $this->matches($catalog, $query),
                $request->query('filter'),
                $request->query('sort'),
                query: ['q' => $query],
                defaultSort: 'newest',
            );

        return Inertia::render('SearchPage', [
            'query' => $query,
            'results' => $listing['products'],
            'filter' => $listing['filter'],
            'sort' => $listing['sort'],
        ]);
    }

    public function search(Request $request, CatalogBrowseService $catalog, string $input = '')
    {
        $input = $input !== '' ? $input : $request->query('q');
        abort_if(! is_string($input) || trim($input) === '' || mb_strlen($input) > 100, 422);

        return response()->json(IndexProductVariationsResource::collection(
            $this->matches($catalog, $input)->latest()->limit(50)->get(),
        ));
    }

    private function matches(CatalogBrowseService $catalog, string $input): Builder
    {
        return $catalog->query()
            ->where(fn ($q) => $q->where('value', 'like', '%'.$input.'%')
                ->orWhereHas('product', fn ($p) => $p->where('name', 'like', '%'.$input.'%')));
    }
}
