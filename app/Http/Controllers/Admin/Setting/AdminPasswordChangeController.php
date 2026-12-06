<?php

namespace App\Http\Controllers\Admin\Setting;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Settings\AdminPasswordChangeRequest;
use App\Services\OtpService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

class AdminPasswordChangeController extends Controller
{
    public function sendVerification(Request $request, OtpService $otp)
    {
        $otp->issue('admin-password', $request->user()->cellphone);

        return response()->noContent();
    }

    public function verifyAndChange(AdminPasswordChangeRequest $request, OtpService $otp)
    {
        if (! Hash::check($request->oldPassword, $request->user()->password)) {
            throw ValidationException::withMessages(['oldPassword' => 'رمز فعلی نادرست است.']);
        }
        $otp->consume('admin-password', $request->user()->cellphone, (string) $request->code);
        $request->user()->update(['password' => $request->password, 'remember_token' => \Illuminate\Support\Str::random(60)]);
        $request->session()->regenerate();
        Log::notice('auth.admin_password_changed', ['user_id' => $request->user()->id]);

        return response()->noContent();
    }
}
