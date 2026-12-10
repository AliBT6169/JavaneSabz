<script setup>
import axios from "axios";
import {router, useForm} from "@inertiajs/vue3";
import {computed, nextTick, onBeforeUnmount, ref} from "vue";
import StoreSignInLayout from "@/Pages/Auth/StoreSignInLayout.vue";
import SignInField from "@/Pages/Auth/SignInField.vue";
import {errorMessage} from "@/Pages/Components/Helper/requestError.js";

defineProps({status: String});

const step = ref('mobile');
const mobile = ref('');
const mobileError = ref('');
const sending = ref(false);
const remaining = ref(0);
const verification = useForm({mobile: '', code: '', name: '', full_name: ''});
const number = new Intl.NumberFormat('fa-IR', {useGrouping: false});
let clock;
let otpRequest;
const smsRequest = new AbortController();

const title = computed(() => step.value === 'register' ? 'ساخت حساب کاربری' : 'ورود به حساب کاربری');
const description = computed(() => step.value === 'mobile'
    ? 'شمارهٔ همراهتان را وارد کنید تا کد ورود را برایتان بفرستیم.'
    : 'کد پنج‌رقمی ارسال‌شده به شمارهٔ ' + verification.mobile.replace(/[0-9]/g, digit => number.format(Number(digit))) + ' را وارد کنید.');

function asciiDigits(value) {
    const digits = '۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩';
    return value.replace(/[۰-۹٠-٩]/g, digit => String(digits.indexOf(digit) % 10));
}

function startTimer() {
    clearInterval(clock);
    const expiresAt = Date.now() + 120000;
    remaining.value = 120;
    clock = setInterval(() => {
        remaining.value = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000));
        if (!remaining.value) clearInterval(clock);
    }, 1000);
}

async function listenForCode() {
    otpRequest?.abort();
    if (!('OTPCredential' in window)) return;
    otpRequest = new AbortController();
    try {
        const credential = await navigator.credentials.get({otp: {transport: ['sms']}, signal: otpRequest.signal});
        if (credential?.code && !verification.code) verification.code = credential.code;
    } catch {
        // SMS autofill is optional. The user can enter the code manually.
    }
}

async function sendCode() {
    if (sending.value || verification.processing) return;

    const phone = step.value === 'mobile' ? asciiDigits(mobile.value.trim()) : verification.mobile;
    mobileError.value = '';
    if (!/^09[0-9]{9}$/.test(phone)) {
        mobileError.value = 'شمارهٔ همراه را با ۰۹ و به‌صورت ۱۱ رقمی وارد کنید.';
        return;
    }

    sending.value = true;
    try {
        const {data} = await axios.post(route('sendLoginSMSCode'), {mobile: phone}, {signal: smsRequest.signal});
        if (data.status === 50) {
            router.visit(route('adminLogin'));
            return;
        }
        verification.mobile = data.mobile;
        verification.reset('code');
        verification.clearErrors();
        step.value = data.user_exists ? 'verify' : 'register';
        startTimer();
        nextTick(() => document.getElementById(step.value === 'register' ? 'login-name' : 'login-code')?.focus());
        listenForCode();
    } catch (error) {
        if (!smsRequest.signal.aborted) mobileError.value = errorMessage(error);
    } finally {
        sending.value = false;
    }
}

function editMobile() {
    otpRequest?.abort();
    verification.reset();
    verification.clearErrors();
    mobileError.value = '';
    step.value = 'mobile';
    nextTick(() => document.getElementById('login-mobile')?.focus());
}

function submit() {
    if (step.value === 'mobile') {
        sendCode();
        return;
    }
    if (sending.value || verification.processing) return;
    verification.code = asciiDigits(verification.code.trim());
    if (!/^[0-9]{5}$/.test(verification.code)) {
        verification.setError('code', 'کد ورود باید پنج‌رقمی باشد.');
        return;
    }
    verification.post(route('sendVerificationCode'));
}

onBeforeUnmount(() => {
    clearInterval(clock);
    smsRequest.abort();
    otpRequest?.abort();
});
</script>

<template>
    <StoreSignInLayout :title="title" :description="description">
        <p v-if="status" class="signin-link" role="status">{{ status }}</p>
        <form class="signin-form" :aria-busy="sending || verification.processing" @submit.prevent="submit">
            <SignInField v-if="step === 'mobile'" id="login-mobile" name="mobile" v-model="mobile" label="شمارهٔ همراه"
                         type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="11"
                         dir="ltr" placeholder="۰۹۱۲۳۴۵۶۷۸۹" :error="mobileError" required/>

            <template v-else>
                <p v-if="mobileError || verification.errors.mobile" class="signin-error" role="alert">
                    {{ mobileError || verification.errors.mobile }}
                </p>
                <template v-if="step === 'register'">
                    <SignInField id="login-name" name="name" v-model="verification.name" label="نام کاربری به انگلیسی"
                                 autocomplete="username" maxlength="20" dir="ltr" :error="verification.errors.name" required/>
                    <SignInField id="login-full-name" name="full_name" v-model="verification.full_name" label="نام و نام خانوادگی"
                                 autocomplete="name" maxlength="60" :error="verification.errors.full_name" required/>
                </template>
                <SignInField id="login-code" name="code" v-model="verification.code" label="کد یک‌بار مصرف"
                             inputmode="numeric" autocomplete="one-time-code" maxlength="5" dir="ltr"
                             :error="verification.errors.code" required/>
                <div class="flex flex-wrap items-center justify-between gap-x-3">
                    <button type="button" class="signin-link" :disabled="sending || verification.processing" @click="editMobile">ویرایش شماره</button>
                    <span v-if="remaining" class="text-sm text-[var(--signin-muted)]">
                        {{ number.format(remaining) }} ثانیه تا ارسال دوباره
                    </span>
                    <button v-else type="button" class="signin-link" :disabled="sending || verification.processing" @click="sendCode">ارسال دوبارهٔ کد</button>
                </div>
            </template>

            <button type="submit" class="signin-submit" :disabled="sending || verification.processing">
                {{ sending ? 'در حال ارسال کد…' : verification.processing ? 'در حال بررسی…' :
                    step === 'mobile' ? 'دریافت کد ورود' : step === 'register' ? 'ساخت حساب' : 'ورود به حساب' }}
            </button>
        </form>
    </StoreSignInLayout>
</template>
