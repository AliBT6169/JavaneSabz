<script setup>
import axios from "axios";
import {computed, onBeforeUnmount, reactive, ref} from "vue";
import {useToast} from "vue-toastification";
import ProvinceCityFields from "@/Pages/Components/Form/ProvinceCityFields.vue";
import {useAuthStore} from "@/Pages/Components/Helper/authStore.js";
import {errorMessage} from "@/Pages/Components/Helper/requestError.js";

defineProps({provinces: {type: Array, required: true}});
const store = useAuthStore();
const user = store.user;
const form = reactive({
    name: user.name,
    full_name: user.full_name ?? "",
    cellphone: user.cellphone ?? "",
    email: user.email ?? "",
    gender: user.gender ?? "",
    image: user.image,
    marketing_sms_consent: Boolean(user.marketing_sms_consent),
    city_id: user.user_address.city.id ?? "",
    address: user.user_address.address ?? "",
    post_code: user.user_post_code ?? "",
    mobile_code: "",
});
const province = ref(user.user_address.province.id ?? "");
const cityBusy = ref(false);
const saving = ref(false);
const imageBusy = ref(false);
const sendingCode = ref(false);
const imageUrl = ref("");
const photoError = ref("");
const mobileError = ref("");
const saved = ref(false);
const digits = "۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩";
const ascii = value => String(value).trim().replace(/[۰-۹٠-٩]/g, digit => String(digits.indexOf(digit) % 10));
const mobileChanged = computed(() => ascii(form.cellphone) !== store.user.cellphone);
onBeforeUnmount(() => {
    if (imageUrl.value) URL.revokeObjectURL(imageUrl.value);
});

async function selectPhoto(event) {
    const file = event.target.files[0];
    if (!file) return;
    imageBusy.value = true;
    photoError.value = "";
    try {
        let photo = file;
        if (/\.hei[cf]$/i.test(file.name)) {
            const {default: convert} = await import("heic2any");
            const converted = await convert({blob: file, toType: "image/jpeg"});
            photo = new File([Array.isArray(converted) ? converted[0] : converted], file.name.replace(/\.[^.]+$/, ".jpg"), {type: "image/jpeg"});
        }
        if (!photo.type.startsWith("image/") || photo.size > 2 * 1024 * 1024) {
            photoError.value = "یک تصویر با حجم حداکثر ۲ مگابایت انتخاب کنید.";
            return;
        }
        if (imageUrl.value) URL.revokeObjectURL(imageUrl.value);
        form.image = photo;
        imageUrl.value = URL.createObjectURL(photo);
    } catch {
        photoError.value = "این تصویر قابل خواندن نیست.";
    } finally {
        imageBusy.value = false;
        event.target.value = "";
    }
}

async function requestCode() {
    if (sendingCode.value) return;
    mobileError.value = "";
    const mobile = ascii(form.cellphone);
    if (!/^09[0-9]{9}$/.test(mobile)) {
        mobileError.value = "شمارهٔ همراه را با ۰۹ و به‌صورت ۱۱ رقمی وارد کنید.";
        return;
    }
    sendingCode.value = true;
    try {
        await axios.post(route("profile.mobile-code"), {mobile});
        useToast().success("کد تأیید ارسال شد.");
    } catch (problem) {
        mobileError.value = errorMessage(problem);
    } finally {
        sendingCode.value = false;
    }
}

async function save() {
    if (saving.value || cityBusy.value || imageBusy.value) return;
    saving.value = true;
    saved.value = false;
    try {
        saved.value = await store.informationUpdate({
            ...form,
            cellphone: ascii(form.cellphone),
            mobile_code: mobileChanged.value ? ascii(form.mobile_code) : "",
            post_code: ascii(form.post_code),
        });
        if (saved.value) {
            form.cellphone = store.user.cellphone;
            form.mobile_code = "";
            form.image = store.user.image;
            if (imageUrl.value) URL.revokeObjectURL(imageUrl.value);
            imageUrl.value = "";
        }
    } finally {
        saving.value = false;
    }
}
</script>

<template>
    <form class="checkout-stack account-settings" @submit.prevent="save">
        <fieldset :disabled="saving" class="checkout-card checkout-form">
            <h2>اطلاعات شخصی</h2>
            <div class="profile-photo">
                <img :src="imageUrl || store.user.image" alt="" width="58" height="58">
                <label class="photo-choice checkout-btn checkout-secondary">
                    {{ imageBusy ? 'در حال آماده‌سازی…' : 'انتخاب عکس' }}
                    <input type="file" accept="image/*,.heic,.heif" class="sr-only" :disabled="imageBusy" @change="selectPhoto">
                </label>
            </div>
            <p v-if="photoError" class="checkout-error" role="alert">{{ photoError }}</p>

            <div class="settings-fields">
                <label>نام و نام خانوادگی
                    <input v-model="form.full_name" type="text" autocomplete="name" required maxlength="30">
                </label>
                <label>نام کاربری انگلیسی
                    <input v-model="form.name" type="text" dir="ltr" autocomplete="username" required maxlength="30"
                           pattern="[a-zA-Z0-9_\-]+">
                </label>
                <label>ایمیل
                    <input v-model="form.email" type="email" dir="ltr" autocomplete="email" maxlength="255">
                </label>
                <label>جنسیت
                    <select v-model="form.gender" required>
                        <option disabled value="">انتخاب کنید</option>
                        <option :value="0">خانم</option>
                        <option :value="1">آقا</option>
                    </select>
                </label>
            </div>
            <label>شمارهٔ همراه
                <input v-model="form.cellphone" type="tel" dir="ltr" autocomplete="tel-national"
                       required maxlength="11" pattern="[0-9۰-۹٠-٩]{11}">
            </label>
            <template v-if="mobileChanged">
                <button type="button" class="checkout-text-link justify-self-start" :disabled="sendingCode" @click="requestCode">
                    {{ sendingCode ? 'در حال ارسال…' : 'ارسال کد تأیید به شمارهٔ جدید' }}
                </button>
                <p v-if="mobileError" class="checkout-error" role="alert">{{ mobileError }}</p>
                <label>کد تأیید شمارهٔ جدید
                    <input v-model="form.mobile_code" type="text" dir="ltr" inputmode="numeric" autocomplete="one-time-code"
                           required maxlength="5" pattern="[0-9۰-۹٠-٩]{5}">
                </label>
            </template>
            <label class="sms-consent"><input v-model="form.marketing_sms_consent" type="checkbox"> دریافت پیامک تخفیف و اطلاع‌رسانی</label>
        </fieldset>

        <fieldset :disabled="saving" class="checkout-card checkout-form">
            <h2>نشانی ارسال</h2>
            <ProvinceCityFields :provinces="provinces" v-model:province="province" v-model:city="form.city_id" @busy="cityBusy = $event"/>
            <label>نشانی کامل
                <textarea v-model="form.address" rows="2" required maxlength="500" autocomplete="street-address"></textarea>
            </label>
            <label>کد پستی ۱۰ رقمی
                <input v-model="form.post_code" type="text" dir="ltr" inputmode="numeric" autocomplete="postal-code"
                       required maxlength="10" pattern="[0-9۰-۹٠-٩]{10}">
            </label>
        </fieldset>
        <p v-if="saved" role="status" class="checkout-muted">اطلاعات حساب ذخیره شد.</p>
        <button type="submit" class="checkout-btn checkout-primary settings-save"
                :disabled="saving || imageBusy || cityBusy || !form.city_id">
            {{ saving ? 'در حال ذخیره…' : 'ذخیرهٔ تغییرات' }}
        </button>
    </form>
</template>

<style scoped>
.account-settings fieldset { margin: 0; }
.settings-fields { display: grid; gap: .65rem; }
.profile-photo { display: flex; align-items: center; gap: .6rem; }
.profile-photo img { width: 3.6rem; height: 3.6rem; object-fit: cover; border-radius: .75rem; background: var(--store-soft); }
.profile-photo .photo-choice { display: inline-flex; cursor: pointer; }
.photo-choice:focus-within { outline: 2px solid var(--store-accent); outline-offset: 3px; }
.account-settings .sms-consent { display: flex; align-items: center; gap: .5rem; min-height: 2.75rem; }
.sms-consent input { width: 1.15rem; height: 1.15rem; min-height: 0; color: var(--store-accent); border-radius: .25rem; padding: 0; }
@media (min-width: 550px) {
    .settings-fields { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .settings-save { justify-self: start; }
}
</style>
