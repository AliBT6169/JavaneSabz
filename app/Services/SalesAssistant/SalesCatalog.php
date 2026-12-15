<?php

namespace App\Services\SalesAssistant;

use App\Models\ProductVariation;
use App\Support\StorefrontSeo;
use App\Support\StorefrontSlug;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Log;

final class SalesCatalog
{
    /** Retrieve a bounded set of live variations by product title, category, brand, or description. */
    public function search(array $terms, array $priorIds): Collection
    {
        $ids = $priorIds;
        $terms = array_slice(array_unique(array_filter(array_map($this->normalize(...), array_filter($terms, 'is_string')))), 0, 4);

        foreach ($terms as $term) {
            $pattern = '%'.$term.'%';
            $matches = $this->visible()->where(function (Builder $query) use ($pattern) {
                $query->whereRaw($this->normalizedColumn('value').' LIKE ?', [$pattern])
                    ->orWhereHas('product', fn (Builder $product) => $product
                        ->whereRaw($this->normalizedColumn('name').' LIKE ?', [$pattern])
                        ->orWhereRaw($this->normalizedColumn('description').' LIKE ?', [$pattern])
                        ->orWhereHas('category', fn (Builder $category) => $category->whereRaw($this->normalizedColumn('name').' LIKE ?', [$pattern]))
                        ->orWhereHas('brand', fn (Builder $brand) => $brand->whereRaw($this->normalizedColumn('name').' LIKE ?', [$pattern])));
            });

            $ids = array_merge($ids, $matches->select('product_variations.id')
                ->withExists(['product as name_matches' => fn (Builder $product) => $product->whereRaw($this->normalizedColumn('name').' LIKE ?', [$pattern])])
                ->orderByDesc('name_matches')
                ->orderByRaw('CASE WHEN quantity > 0 THEN 1 ELSE 0 END DESC')
                ->orderByDesc('sailed_quantity')->orderBy('id')->limit(4)->get()->modelKeys());
        }

        $results = $this->byIds(array_slice(array_values(array_unique($ids)), 0, 12));
        Log::info('sales_assistant.catalog.searched', ['term_count' => count($terms), 'candidate_count' => $results->count()]);

        return $results;
    }

    /** Reload only visible variations, retaining the requested display order. */
    public function byIds(array $ids): Collection
    {
        if ($ids === []) {
            return collect();
        }

        $results = $this->visible()->with('product.brand', 'product.category')->whereKey($ids)->get()->keyBy('id');

        return collect($ids)->mapWithKeys(fn (int $id) => [$id => $results->get($id)])->filter();
    }

    /** Build the customer card from database fields and the canonical storefront route. */
    public function card(ProductVariation $variation): array
    {
        $product = $variation->product;

        return [
            'id' => $variation->id,
            'name' => $product->name,
            'value' => $variation->value,
            'price' => $variation->sale_price === null ? null : (int) $variation->sale_price,
            'available' => $variation->quantity > 0 && $variation->sale_price !== null && $variation->sale_price >= 0,
            'url' => route('ProductShow', ['id' => $variation->id, 'slug' => StorefrontSlug::from($product->slug, $product->name)], false),
        ];
    }

    /** Supply the model with public catalog facts, including the shop's registered description. */
    public function context(ProductVariation $variation): array
    {
        $product = $variation->product;
        $card = $this->card($variation);

        return [
            'id' => $card['id'],
            'name' => $card['name'],
            'value' => $card['value'],
            'price_toman' => $card['price'],
            'stock' => (int) $variation->quantity,
            'can_buy' => $card['available'],
            'brand' => $product->brand->name,
            'category' => $product->category->name,
            'description' => StorefrontSeo::text($product->description, 850),
        ];
    }

    /** Use the same publication rules as the existing storefront. */
    private function visible(): Builder
    {
        return ProductVariation::query()->visibleInStorefront();
    }

    /** Normalize Persian spelling for literal, wildcard-free catalog matches. */
    private function normalize(string $term): string
    {
        $term = strtr($term, ['ي' => 'ی', 'ك' => 'ک', "\u{200C}" => ' ']);
        $term = preg_replace('/[^\p{L}\p{N}\s-]+/u', ' ', mb_substr($term, 0, 60)) ?? '';
        $term = trim(preg_replace('/\s+/u', ' ', $term) ?? '');

        return mb_strlen($term) >= 2 ? $term : '';
    }

    /** Normalize legacy Arabic letter variants in trusted, fixed database columns. */
    private function normalizedColumn(string $column): string
    {
        return "REPLACE(REPLACE(REPLACE(LOWER($column), 'ي', 'ی'), 'ك', 'ک'), '‌', ' ')";
    }
}
