<script setup>
import {ref} from "vue";
import {Link, useForm} from "@inertiajs/vue3";
import StoreSignInLayout from "@/Pages/Auth/StoreSignInLayout.vue";
import SignInField from "@/Pages/Auth/SignInField.vue";

const form = useForm({userName: '', password: ''});
const showPassword = ref(false);

function submit() {
    if (form.processing) return;
    form.post(route('adminLoginStore'));
}
</script>

<template>
    <StoreSignInLayout icon="roles" title="ورود به پنل مدیریت"
                       description="نام کاربری و رمز عبور حساب مدیریت را وارد کنید.">
        <form class="signin-form" :aria-busy="form.processing" @submit.prevent="submit">
            <p v-if="form.errors.message" class="signin-error" role="alert">{{ form.errors.message }}</p>
            <SignInField id="admin-username" name="userName" v-model="form.userName" label="نام کاربری" dir="ltr"
                         autocomplete="username" maxlength="255" :error="form.errors.userName" required/>
            <SignInField id="admin-password" name="password" v-model="form.password" label="رمز عبور" dir="ltr"
                         :type="showPassword ? 'text' : 'password'" autocomplete="current-password"
                         maxlength="255" :error="form.errors.password" required>
                <template #action>
                    <button type="button" :aria-pressed="showPassword" :aria-label="showPassword ? 'پنهان کردن رمز عبور' : 'نمایش رمز عبور'"
                            @click="showPassword = !showPassword">
                        {{ showPassword ? 'پنهان' : 'نمایش' }}
                    </button>
                </template>
            </SignInField>
            <button type="submit" class="signin-submit" :disabled="form.processing">
                {{ form.processing ? 'در حال بررسی…' : 'ورود به مدیریت' }}
            </button>
        </form>
        <Link :href="route('login')" class="signin-link justify-self-center">ورود به حساب کاربری</Link>
    </StoreSignInLayout>
</template>
