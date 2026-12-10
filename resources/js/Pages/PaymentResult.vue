<script setup>
import {computed} from "vue";
import {Link} from "@inertiajs/vue3";
import CheckoutLayout from "@/Pages/Checkout/CheckoutLayout.vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";

const props = defineProps({status: Number, reference: Number});
const number = new Intl.NumberFormat("fa-IR");
const result = computed(() => {
    switch (props.status) {
        case 2:
            return {title: "پرداخت موفق بود", icon: "check", message: "پرداخت ثبت شد. می‌توانید وضعیت سفارش را در حساب کاربری پیگیری کنید."};
        case 3:
            return {title: "پرداخت در حال بررسی است", icon: "info", message: "لطفاً تا مشخص شدن وضعیت تراکنش، دوباره پرداخت نکنید."};
        case 1:
            return {title: "وضعیت پرداخت هنوز نهایی نشده", icon: "info", message: "برای پیگیری، شمارهٔ زیر را به پشتیبانی اعلام کنید."};
        default:
            return {title: "پرداخت تأیید نشد", icon: "info", message: "وضعیت سفارش را از بخش سفارش‌های من بررسی کنید."};
    }
});
</script>

<template>
    <CheckoutLayout title="نتیجه پرداخت" :step="3">
        <section class="checkout-card checkout-empty payment-result" aria-labelledby="result-heading">
            <span class="state-icon"><SvgComponent :name="result.icon" class="size-6" aria-hidden="true"/></span>
            <h2 id="result-heading">{{ result.title }}</h2>
            <p class="checkout-muted">{{ result.message }}</p>
            <p class="checkout-muted">شمارهٔ پیگیری داخلی <strong>{{ number.format(reference) }}</strong></p>
            <Link :href="route('dashboard', {section: 'orders'})" class="checkout-btn checkout-primary">سفارش‌های من</Link>
            <Link :href="route('dashboard', {section: 'payments', reference})" class="checkout-text-link">جزئیات تراکنش</Link>
            <Link :href="route('products.showAll')" class="checkout-text-link">بازگشت به فروشگاه</Link>
        </section>
    </CheckoutLayout>
</template>

<style scoped>
.payment-result { max-width: 34rem; margin-inline: auto; }
</style>
