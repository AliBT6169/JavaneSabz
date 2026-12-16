<?php

namespace App\Services\SalesAssistant;

use App\Models\ProductVariation;
use App\Support\StorefrontSeo;
use App\Support\StorefrontSlug;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Symfony\Component\DomCrawler\Crawler;

final class SalesCatalog
{
    private const STOP_WORDS = [
        'برای', 'میخوام', 'میوام', 'می خواهم', 'خواهم', 'چیزی', 'چطوری', 'چطور', 'چهار',
        'کنید', 'کردن', 'محصول', 'محصولات', 'گیاه', 'گیاهان', 'موقع', 'باشه', 'باشد',
        'استفاده', 'پیشنهاد', 'مناسب', 'دارید', 'دارم', 'باشند',
    ];

    /** Rank live variations using both generated phrases and the customer's own words. */
    public function search(array $terms, array $priorIds, string $question = ''): Collection
    {
        $signals = $this->signals($terms, $question);
        $matches = [];
        if ($signals !== []) {
            $columns = array_map($this->normalizedColumn(...), [
                'p.name', 'product_variations.value', 'b.name', 'c.name', 'p.description',
            ]);
            [$name, $value, $brand, $category, $description] = $columns;
            $score = [];
            $bindings = [];

            foreach ($signals as $term => $weight) {
                $score[] = "(CASE WHEN $name LIKE ? OR $value LIKE ? THEN ".($weight * 4)
                    ." WHEN $brand LIKE ? OR $category LIKE ? THEN ".($weight * 2)
                    ." WHEN $description LIKE ? THEN $weight ELSE 0 END)";
                array_push($bindings, ...array_fill(0, count($columns), '%'.$term.'%'));
            }

            $ranked = $this->visible()
                ->join('products as p', 'p.id', '=', 'product_variations.product_id')
                ->join('brands as b', 'b.id', '=', 'p.brand_id')
                ->join('categories as c', 'c.id', '=', 'p.category_id')
                ->select('product_variations.id', 'product_variations.quantity', 'product_variations.sale_price', 'product_variations.sailed_quantity')
                ->selectRaw(implode(' + ', $score).' AS relevance', $bindings);

            $matches = DB::query()->fromSub($ranked->toBase(), 'ranked')
                ->where('relevance', '>', 0)
                ->orderByDesc('relevance')
                ->orderByRaw('CASE WHEN quantity > 0 AND sale_price >= 0 THEN 1 ELSE 0 END DESC')
                ->orderByDesc('sailed_quantity')->orderBy('id')->limit(12)->pluck('id')->all();
        }

        $ids = array_merge($priorIds, $matches);
        $results = $this->byIds(array_slice(array_values(array_unique($ids)), 0, 12));
        Log::info('sales_assistant.catalog.searched', ['term_count' => count($terms), 'signal_count' => count($signals), 'candidate_count' => $results->count()]);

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
    public function context(ProductVariation $variation, array $terms = [], string $question = '', bool $includeUsage = false): array
    {
        $product = $variation->product;
        $card = $this->card($variation);
        $description = $product->description;

        return [
            'id' => $card['id'],
            'product_id' => $variation->product_id,
            'name' => $card['name'],
            'value' => $card['value'],
            'price_toman' => $card['price'],
            'stock' => (int) $variation->quantity,
            'can_buy' => $card['available'],
            'brand' => $product->brand->name,
            'category' => $product->category->name,
            'description' => $this->description($description, array_keys($this->signals($terms, $question))),
            'matching_benefit' => $this->matchingBenefit($description, $question),
            ...($includeUsage ? ['usage_tables' => $this->usageTables($description)] : []),
        ];
    }

    /** Preserve catalog application rows and their method headers as structured evidence. */
    private function usageTables(string $html): array
    {
        $tables = [];
        foreach ((new Crawler($html))->filter('table')->slice(0, 8)->each(fn (Crawler $table) => $table) as $table) {
            $tableRows = $table->filter('tr');
            if ($tableRows->count() > 25) {
                continue;
            }

            $rows = $tableRows->each(fn (Crawler $row) => $row->children('th,td')->each(
                fn (Crawler $cell) => [
                    'text' => mb_substr($cell->text(), 0, 280),
                    'merged' => (int) $cell->attr('colspan') > 1 || (int) $cell->attr('rowspan') > 1,
                ],
            ));
            $heading = array_shift($rows) ?? [];
            $headers = array_column($heading, 'text');
            $width = count($headers);
            if ($width < 2 || in_array(true, array_column($heading, 'merged'), true)
                || ! preg_match('/آبیاری|محلول\s*پاشی|مه\s*پاشی|مقدار\s*مصرف|دوز|رقت|سم\s*پاشی/u', $this->normalizeLetters(implode(' ', $headers)))) {
                continue;
            }

            $rows = array_values(array_filter($rows));
            $unaligned = array_filter($rows, fn (array $row) => count($row) !== $width
                || in_array(true, array_column($row, 'merged'), true));
            if ($rows !== [] && $unaligned === []) {
                $tables[] = ['columns' => $headers, 'rows' => array_map(fn (array $row) => array_column($row, 'text'), $rows)];
            }
            if (count($tables) === 2) {
                break;
            }
        }

        return $tables;
    }

    /** Use the same publication rules as the existing storefront. */
    private function visible(): Builder
    {
        return ProductVariation::query()->visibleInStorefront();
    }

    /** Keep up to four planned phrases and six useful words, prioritizing the current question. */
    private function signals(array $terms, string $question): array
    {
        $phrases = array_slice(array_values(array_unique(array_filter(array_map(
            fn (string $term) => $this->normalize(mb_substr($term, 0, 60)),
            array_filter($terms, 'is_string'),
        )))), 0, 4);
        $words = explode(' ', $this->normalize($question.' '.implode(' ', $phrases)));
        $words = array_slice(array_values(array_unique(array_filter($words, fn (string $word) => mb_strlen($word) >= 4
            && ! in_array($word, self::STOP_WORDS, true)))), 0, 6);

        return array_fill_keys($words, 2) + array_fill_keys($phrases, 3);
    }

    /** Find a customer's exact goal word in the explicitly labeled benefits section. */
    private function matchingBenefit(?string $html, string $question): ?string
    {
        $text = $this->normalizeLetters(StorefrontSeo::text($html, 12000));
        if (! preg_match('/(?:["«]\s*(?:مزایا|فواید)\s*["»]|(?:^|\s)(?:مزایا|فواید)\s*[:：])\s*(.*?)(?=["«]\s*[^"»]{1,60}["»]|$)/u', $text, $section)) {
            return null;
        }

        foreach (array_keys($this->signals([], $question)) as $word) {
            if (mb_strlen((string) $word) >= 5 && preg_match('/(?<!\p{L})'.preg_quote((string) $word, '/').'(?!\p{L})/iu', $section[1])) {
                return (string) $word;
            }
        }

        return null;
    }

    /** Include the product introduction and up to two relevant excerpts from later in the description. */
    private function description(?string $html, array $signals): string
    {
        $text = StorefrontSeo::text($html, 12000);
        if (mb_strlen($text) <= 850 || $signals === []) {
            return StorefrontSeo::text($html, 850);
        }

        $normalized = $this->normalizeLetters($text);
        $offsets = [];
        foreach ($signals as $signal) {
            $first = mb_stripos($normalized, (string) $signal, 500);
            if ($first === false) {
                continue;
            }

            $last = mb_strripos($normalized, (string) $signal);
            foreach ([$first, $last] as $offset) {
                if ($offsets !== [] && abs($offset - $offsets[0]) < 280) {
                    continue;
                }

                $offsets[] = $offset;
                if (count($offsets) === 2) {
                    break 2;
                }
            }
        }

        if ($offsets === []) {
            return StorefrontSeo::text($html, 850);
        }

        sort($offsets);
        $parts = array_map(fn (int $offset) => trim(mb_substr($text, max(500, $offset - 90), 300)), $offsets);

        return implode(' … ', [rtrim(mb_substr($text, 0, 500)), ...$parts]);
    }

    /** Normalize Persian spelling for literal, wildcard-free catalog matches. */
    private function normalize(string $term): string
    {
        $term = preg_replace('/[^\p{L}\p{N}\s-]+/u', ' ', $this->normalizeLetters($term)) ?? '';
        $term = trim(preg_replace('/\s+/u', ' ', $term) ?? '');

        return mb_strlen($term) >= 2 ? $term : '';
    }

    /** Convert equivalent Persian letters while preserving character offsets for excerpts. */
    private function normalizeLetters(string $text): string
    {
        return strtr($text, ['ي' => 'ی', 'ك' => 'ک', "\u{200C}" => ' ']);
    }

    /** Normalize legacy Arabic letter variants in trusted, fixed database columns. */
    private function normalizedColumn(string $column): string
    {
        return "REPLACE(REPLACE(REPLACE(LOWER($column), 'ي', 'ی'), 'ك', 'ک'), '‌', ' ')";
    }
}
