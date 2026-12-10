<script setup>
import {Link} from "@inertiajs/vue3";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import TransactionItem from "@/Pages/Components/Panel/TransactionItems.vue";
import AccountPagination from "@/Pages/Profile/Parts/AccountPagination.vue";
import {reference as formatReference} from "@/Pages/Profile/accountFormat.js";

defineProps({
    payments: {type: Object, required: true},
    filter: {type: String, default: ""},
    reference: {type: String, default: ""},
});
const filters = [
    {value: "", label: "همه"},
    {value: "paid", label: "موفق"},
    {value: "pending", label: "در حال پیگیری"},
    {value: "failed", label: "ناموفق"},
];
</script>

<template>
    <div class="checkout-stack">
        <div v-if="reference" class="checkout-notice">
            <span>تراکنش {{ formatReference(reference) }}</span>
            <Link :href="route('dashboard', {section: 'payments'})" class="checkout-text-link">همهٔ تراکنش‌ها</Link>
        </div>
        <nav v-else class="account-filters" aria-label="فیلتر تراکنش‌ها">
            <Link v-for="item in filters" :key="item.value"
                  :href="route('dashboard', {section: 'payments', filter: item.value || undefined})"
                  :aria-current="filter === item.value ? 'page' : undefined"
                  class="checkout-btn checkout-secondary" preserve-scroll>
                {{ item.label }}
            </Link>
        </nav>

        <TransactionItem v-for="item in payments.data" :key="item.id" :transaction="item" show-order/>
        <section v-if="!payments.data.length" class="checkout-card checkout-empty">
            <span class="state-icon"><SvgComponent name="card" class="size-6" aria-hidden="true"/></span>
            <h2>{{ reference ? 'این تراکنش در حساب شما پیدا نشد' : filter ? 'تراکنشی در این وضعیت نیست' : 'هنوز تراکنشی ثبت نشده است' }}</h2>
            <Link v-if="filter || reference" :href="route('dashboard', {section: 'payments'})" class="checkout-btn checkout-secondary">
                همهٔ تراکنش‌ها
            </Link>
        </section>
        <AccountPagination :page="payments"/>
    </div>
</template>
