<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;

final class UserProfileService
{
    public function __construct(
        private PublicMediaService $media,
        private OtpService $otp,
        private PostalAddressService $postalAddress,
    ) {}

    public function update(User $account, array $data): User
    {
        $currentAddress = $account->address()->with('city.province')->first();
        $address = $currentAddress?->postcode === $data['post_code'] && $currentAddress?->city?->province && filled($currentAddress->address)
            ? null
            : $this->postalAddress->lookup($data['post_code'], 'post_code');
        $path = ($data['image'] ?? null) instanceof UploadedFile ? $this->media->store($data['image'], 'images/users') : null;
        try {
            return DB::transaction(function () use ($account, $data, $path, $address) {
                $user = User::lockForUpdate()->findOrFail($account->id);
                if ($data['cellphone'] !== $user->cellphone) {
                    $this->otp->consume('profile-mobile', $data['cellphone'], (string) ($data['mobile_code'] ?? ''));
                }
                $user->fill(collect($data)->only(['name', 'full_name', 'email', 'cellphone', 'gender', 'marketing_sms_consent'])->all());
                if ($user->isDirty('email')) {
                    $user->email_verified_at = null;
                }
                $user->save();
                if ($path) {
                    $old = $user->gallery?->media;
                    $user->gallery()->updateOrCreate([], ['media' => $path]);
                    if ($old) {
                        DB::afterCommit(fn () => $this->media->delete($old));
                    }
                }
                if ($address !== null) {
                    $user->address()->updateOrCreate([], $address);
                }
                \App\Support\AuditLog::info('profile.updated', ['user_id' => $user->id]);

                return $user->refresh();
            });
        } catch (\Throwable $e) {
            $this->media->delete($path);
            throw $e;
        }
    }
}
