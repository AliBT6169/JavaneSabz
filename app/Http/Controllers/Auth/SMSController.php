<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\SendLoginMobileRequest;
use App\Http\Requests\SendVerifyCodeRequest;
use App\Models\User;
use App\Services\OtpService;
use Illuminate\Auth\Events\Registered;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

class SMSController extends Controller
{
    public function sendAuthSMS(SendLoginMobileRequest $request, OtpService $otp)
    {
        $user = User::where('cellphone', $request->mobile)->first();
        if ($user?->baned) {
            throw ValidationException::withMessages(['mobile' => 'امکان ورود به این حساب وجود ندارد.']);
        }
        if ($user?->is_admin) {
            return response()->json(['status' => 50]);
        }
        $otp->issue('login', $request->mobile);

        return response()->json(['mobile' => $request->mobile, 'user_exists' => $user !== null]);
    }

    public function codeValidation(SendVerifyCodeRequest $request, OtpService $otp)
    {
        $user = User::where('cellphone', $request->mobile)->first();
        if ($user?->baned || $user?->is_admin) {
            throw ValidationException::withMessages(['mobile' => 'امکان ورود به این حساب وجود ندارد.']);
        }
        if (! $user) {
            $request->validate(['name' => ['required', 'string', 'max:20', 'regex:/^[a-zA-Z0-9_-]+$/', 'unique:users,name'], 'full_name' => 'required|string|max:60']);
        }
        $otp->consume('login', $request->mobile, (string) $request->code);
        if (! $user) {
            $user = User::create($request->only('name', 'full_name') + ['cellphone' => $request->mobile]);
            event(new Registered($user));
        }
        Auth::login($user);
        $request->session()->regenerate();
        Log::info('auth.otp_login', ['user_id' => $user->id]);

        return redirect()->intended(route('dashboard'));
    }
}
