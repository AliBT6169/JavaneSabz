<script setup>
import {Link} from '@inertiajs/vue3';
defineProps({status: Number, reference: Number});
</script>
<template>
    <main dir="rtl" class="max-w-lg mx-auto my-20 p-8 rounded-xl bg-white dark:bg-gray-800 space-y-5">
        <h1 class="text-xl font-bold">نتیجه پرداخت</h1>
        <p v-if="status === 2">پرداخت با موفقیت ثبت شد.</p>
        <p v-else-if="status === 3">پرداخت نیازمند بررسی پشتیبانی است. از پرداخت دوباره خودداری کنید.</p>
        <p v-else-if="status === 1">وضعیت پرداخت هنوز نهایی نشده است. برای پیگیری با پشتیبانی تماس بگیرید.</p>
        <p v-else>پرداخت تأیید نشد. وضعیت سفارش را در حساب کاربری بررسی کنید.</p>
        <p>شماره پیگیری داخلی: {{ reference }}</p>
        <Link :href="route('dashboard')" class="text-green-700 underline">مشاهده حساب کاربری</Link>
    </main>
</template>
