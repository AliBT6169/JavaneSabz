<script setup>

import PanelInput from "@/Pages/Components/Panel/panel-input.vue";
import {onMounted, ref} from "vue";
import {useAuthStore} from "@/Pages/Components/Helper/authStore.js";
import axios from "axios";
import {useToast} from 'vue-toastification';
import {errorMessage} from '@/Pages/Components/Helper/requestError.js';
import AddressSelectOptionBt from "@/Pages/Components/Form/addressSelectOptionBT.vue";

import LoadingComponent from "@/Pages/Components/Home/LoadingComponent.vue";

const store = useAuthStore();
const userInfo = ref(useAuthStore().user);
const loading = ref(false);

const form = ref({
    id: userInfo.value.id,
    marketing_sms_consent: Boolean(userInfo.value.marketing_sms_consent),
    image: userInfo.value.image,
    name: userInfo.value.name,
    full_name: userInfo.value.full_name,
    gender: userInfo.value.gender,
    cellphone: userInfo.value.cellphone,
    mobile_code: '',
    email: userInfo.value.email,
    address: userInfo.value.user_address.address,
    city_id: userInfo.value.user_address.city.id,
    post_code: userInfo.value.user_post_code,
});
const sendMobileCode = async () => {
    try { await axios.post(route('profile.mobile-code'), {mobile: form.value.cellphone}); useToast().success('کد تأیید ارسال شد.'); }
    catch (error) { useToast().error(errorMessage(error)); }
};
const submitForm = async (form) => {
    loading.value = true;
    await store.informationUpdate(form);
    loading.value = false;
}
const imagePreview = ref(form.value.image);
const onFileChange = async (event) => {
    loading.value = true;
    const file = await checkIfItsHEIC(event.target.files[0]);
    form.value.image = file;
    if (file) {
        const reader = new FileReader();
        reader.onloadend = (e) => {
            imagePreview.value = e.target.result;
        };
        reader.readAsDataURL(file);

    } else {
        imagePreview.value = null;
    }
    loading.value = false;
}

const checkIfItsHEIC = async (file) => {
    if (!file) return file;
    const converted = ref(file);
    if (file.name.toLowerCase().endsWith('.heic') || file.name.toLowerCase().endsWith('.heif')) {
        const {default: heic2any} = await import('heic2any');
        converted.value = await heic2any({
            blob: file,
            toType: "image/jpeg",
        });
    }
    return new File([converted.value], file.name.replace(/\.[^/.]+$/, ".jpg"), {
        type: "image/jpeg",
    });
}
</script>

<template>
    <LoadingComponent :loading="loading"/>
    <div class="Sidebar p-4">
        <form action="" @submit.prevent="submitForm(form)" class="">
            <div class="*:mb-5">
                <div class="m-auto sm:w-60">
                    <label for="profile-picture" class="size-60 overflow-clip">
                        <input type="file" name="profile_picture" class="invisible" id="profile-picture"
                               @change="onFileChange" accept="*image/*">
                        <img :src="imagePreview"
                             class="ring-2 mx-auto cursor-pointer rounded-full duration-300 size-32 ring-offset-8 ring-offset-defaultColor5
                     ring-defaultColor dark:ring-defaultColor5 dark:ring-offset-defaultColor hover:scale-95"
                             alt="profile-picture">
                    </label>
                </div>
                <label class="block my-5"><input type="checkbox" v-model="form.marketing_sms_consent"/> دریافت پیامک‌های اطلاع‌رسانی و تخفیف را می‌پذیرم.</label>
                <div class="grid gap-8 place-content-center text-gray-700 dark:text-gray-300 lg:grid-cols-2 lg:text-lg">
                    <panel-input label="نام کاربری : (انگلیسی)" :value="form.name"
                                 @updateValue="(item)=>form.name=item"
                                 placeholder-text="نام کاربری خود را به صورت انگلیسی وارد کنید:"/>
                    <panel-input label="نام و نام خانوادگی :" :value="form.full_name"
                                 @updateValue="(item)=>form.full_name=item"
                                 placeholder-text="نام و نام خانوادگی خود را وارد کنید:"/>
                    <div class="space-y-2">
                        <span class="pl-4 text-black dark:text-white">جنسیت :</span>
                        <div
                            class="border *:cursor-pointer rounded-tr-2xl rounded-bl-2xl flex px-2 py-1.5 items-center gap-4
                             border-defaultColor dark:border-defaultColor5">
                            <label for="woman">خانم</label>
                            <input type="radio" value="0" v-model="form.gender" :checked="!form.gender" id="woman"
                                   name="gender"
                                   class="text-defaultColor7 focus:ring-0 focus:ring-offset-0">
                            <label for="man">آقا</label>
                            <input type="radio" value="1" v-model="form.gender" :checked="form.gender" id="man"
                                   name="gender"
                                   class="text-defaultColor7 focus:ring-0 focus:ring-offset-0">
                        </div>
                    </div>
                    <panel-input label="شماره تماس :" :value="form.cellphone"
                                 @updateValue="(item)=>form.cellphone=item"
                                 placeholder-text="شماره تلفن خود را وارد کنید:"/>
                    <div v-if="form.cellphone !== userInfo.cellphone" class="space-y-3">
                        <button type="button" @click="sendMobileCode" class="underline">ارسال کد تأیید شماره جدید</button>
                        <panel-input label="کد تأیید شماره جدید" :value="form.mobile_code" @updateValue="form.mobile_code = $event"/>
                    </div>
                    <panel-input label="آدرس ایمیل :" type="email" :value="form.email"
                                 @updateValue="(item)=>form.email = item"
                                 placeholder-text="آدرس ایمیل خود را وارد کنید:"/>
                    <address-select-option-bt label="آدرس:" v-model="form.city_id"/>
                    <panel-input label="توضحات آدرس :" :value="form.address"
                                 @updateValue="(item)=>form.address=item"
                                 placeholder-text="اطلاعات تکمیلی آدرس خود را وارد کنید:"/>
                    <panel-input label="کد پستی :" :value="form.post_code"
                                 @updateValue="(item)=>form.post_code=item"
                                 placeholder-text="کد پستی خود را وارد کنید:"/>
                    <div class="grid items-center grid-cols-1 justify-center gap-4 *:px-6 *:py-2 *:h-fit *:rounded-xl *:shadow-md *:shadow-gray-600
                     *:text-white *:duration-300 hover:*:-translate-y-1 dark:*:shadow-gray-800 md:grid-cols-2 md:mt-8">
                        <button type="submit" class="bg-defaultColor dark:bg-defaultColor5">ثبت اطلاعات</button>
                        <button type="reset" class="bg-red-500 dark:bg-red-700">حذف اطلاعات</button>
                    </div>
                </div>
            </div>
        </form>
    </div>
</template>
