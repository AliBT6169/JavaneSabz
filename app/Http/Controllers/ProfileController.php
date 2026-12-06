<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProfileUpdateRequest;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    public function show(): RedirectResponse
    {
        return redirect()->route('dashboard');
    }

    public function sendMobileCode(Request $request, \App\Services\OtpService $otp)
    {
        $data = $request->validate(['mobile' => ['required', 'regex:/^09[0-9]{9}$/', \Illuminate\Validation\Rule::unique('users', 'cellphone')->ignore($request->user()->id)]]);
        $otp->issue('profile-mobile', $data['mobile']);

        return response()->noContent();
    }

    public function data(Request $request)
    {
        return \App\Http\Resources\Dashboard\DashboardResource::make($request->user()->load([
            'gallery', 'address.city.province', 'buy_carts.product_variation.product',
            'orders' => fn ($q) => $q->with('orderItems.product_variation.product')->limit(50),
            'transactions' => fn ($q) => $q->with('order.orderItems.product_variation.product')->limit(50),
            'wish_lists' => fn ($q) => $q->with('productVariation.product')->limit(100),
            'comments' => fn ($q) => $q->with('product_variation.product')->limit(50),
        ]));
    }

    /**
     * Display the user's profile form.
     */
    public function edit(Request $request): Response
    {
        return Inertia::render('Profile/Edit', [
            'mustVerifyEmail' => $request->user() instanceof MustVerifyEmail,
            'status' => session('status'),
        ]);
    }

    /**
     * Update the user's profile information.
     */
    public function update(ProfileUpdateRequest $request): RedirectResponse
    {
        $request->user()->fill($request->validated());

        if ($request->user()->isDirty('email')) {
            $request->user()->email_verified_at = null;
        }

        $request->user()->save();

        return Redirect::route('profile.edit');
    }

    /**
     * Delete the user's account.
     */
    public function destroy(Request $request): RedirectResponse
    {
        $request->validate([
            'password' => ['required', 'current_password'],
        ]);

        $user = $request->user();

        app(\App\Services\AccountDeletionService::class)->delete($user);

        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return Redirect::to('/');
    }
}
