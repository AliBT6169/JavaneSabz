<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class CommerceAudit extends Command
{
    protected $signature = 'commerce:audit';

    protected $description = 'Read-only commerce integrity checks; reports counts without customer data';

    public function handle(): int
    {
        $checks = [
            'duplicate_gateway_tracks' => DB::table('transactions')->whereNotNull('track_id')->groupBy('track_id')->havingRaw('COUNT(*) > 1')->get(['track_id'])->count(),
            'duplicate_cart_items' => DB::table('buy_carts')->groupBy('user_id', 'product_variation_id')->havingRaw('COUNT(*) > 1')->get(['user_id'])->count(),
            'duplicate_votes' => DB::table('rates')->groupBy('user_id', 'rateable_id', 'rateable_type')->havingRaw('COUNT(*) > 1')->get(['user_id'])->count(),
            'invalid_cart_quantities' => DB::table('buy_carts')->where(fn ($q) => $q->where('quantity', '<', 1)->orWhere('quantity', '>', 255))->count(),
            'invalid_sale_prices' => DB::table('product_variations')->whereNull('sale_price')->count(),
            'legacy_course_drafts' => DB::table('gallery')->where('gallery_type', \App\Models\Course::class)->where('gallery_id', 10000)->count(),
        ];
        $this->table(['Check', 'Count'], collect($checks)->map(fn ($count, $name) => [$name, $count])->values()->all());

        return array_sum($checks) ? self::FAILURE : self::SUCCESS;
    }
}
