<script setup>
import {Link} from "@inertiajs/vue3";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import OrderItem from "@/Pages/Components/Panel/OrderItem.vue";
import AccountPagination from "@/Pages/Profile/Parts/AccountPagination.vue";

defineProps({
    orders: {type: Object, required: true},
    filter: {type: String, default: ""},
});
const filters = [
    {value: "", label: "همه"},
    {value: "unpaid", label: "پرداخت‌نشده"},
    {value: "active", label: "در جریان"},
    {value: "closed", label: "پایان‌یافته"},
];
</script>

<template>
    <div class="checkout-stack">
        <nav class="account-filters" aria-label="فیلتر سفارش‌ها">
            <Link v-for="item in filters" :key="item.value"
                  :href="route('dashboard', {section: 'orders', filter: item.value || undefined})"
                  :aria-current="filter === item.value ? 'page' : undefined"
                  class="checkout-btn checkout-secondary" preserve-scroll>
                {{ item.label }}
            </Link>
        </nav>
        <OrderItem v-for="order in orders.data" :key="order.id" :order="order"/>
        <section v-if="!orders.data.length" class="checkout-card checkout-empty">
            <span class="state-icon"><SvgComponent name="orders" class="size-6" aria-hidden="true"/></span>
            <h2>{{ filter ? 'سفارشی در این وضعیت نیست' : 'هنوز سفارشی ثبت نکرده‌اید' }}</h2>
            <Link v-if="filter" :href="route('dashboard', {section: 'orders'})" class="checkout-btn checkout-secondary">همهٔ سفارش‌ها</Link>
            <Link v-else :href="route('products.showAll')" class="checkout-btn checkout-primary">مشاهدهٔ محصولات</Link>
        </section>
        <AccountPagination :page="orders"/>
    </div>
</template>
