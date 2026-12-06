<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Http\Requests\User\ProductRateStoreRequest;
use App\Models\Rate;
use App\Services\RateService;
use Illuminate\Support\Facades\Auth;

class ProductVariationController extends Controller
{
    protected $rateService;

    public function __construct(RateService $rate)
    {
        $this->rateService = $rate;
    }

    public function getRate(ProductRateStoreRequest $request)
    {
        return \Illuminate\Support\Facades\DB::transaction(function () use ($request) {
            \App\Models\User::lockForUpdate()->findOrFail(Auth::id());
            $data = [[
                'rate' => $request->rate,
                'user_id' => Auth::id(),
                'rateable_id' => $request->id,
                'rateable_type' => 'App\Models\ProductVariation',
            ]];
            $rate = $this->rateService->absoluteFind($data[0]);
            if ($rate == null) {
                $this->rateService->create($data[0]);
            } else {
                $this->rateService->update($rate->id, $data[0]);
            }
            $ratesAverage = Rate::where('rateable_id', $request->id)->where('rateable_type', \App\Models\ProductVariation::class)->average('rate');

            return response([
                'rate' => $ratesAverage,
                'status' => 200,
            ]);
        });
    }
}
