<script setup>
import {Link} from "@inertiajs/vue3";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import OrderItem from "@/Pages/Components/Panel/OrderItem.vue";
import {useAuthStore} from "@/Pages/Components/Helper/authStore.js";
import {computed} from "vue";
import {count} from "@/Pages/Profile/accountFormat.js";

defineProps({recentOrders: {type: Array, required: true}});
const auth = useAuthStore();
const cartCount = computed(() => auth.Products.reduce((total, item) => total + Number(item.quantity), 0));
</script>

<template>
    <div class="checkout-stack">
        <section class="checkout-card account-intro">
            <img :src="auth.user.image" alt="" width="58" height="58">
            <div>
                <h2>{{ auth.user.full_name || auth.user.name }}</h2>
                <p v-if="auth.user.cellphone" class="checkout-muted"><bdi>{{ auth.user.cellphone }}</bdi></p>
            </div>
            <Link :href="route('dashboard', {section: 'settings'})" class="checkout-text-link">ویرایش اطلاعات</Link>
        </section>

        <div class="account-shortcuts">
            <Link :href="route('dashboard', {section: 'orders'})" class="checkout-card">
                <SvgComponent name="orders" class="size-5" aria-hidden="true"/>
                <strong>پیگیری سفارش‌ها</strong>
            </Link>
            <Link :href="route('dashboard', {section: 'payments'})" class="checkout-card">
                <SvgComponent name="card" class="size-5" aria-hidden="true"/>
                <strong>تراکنش‌ها</strong>
            </Link>
            <Link :href="route('cart.show')" class="checkout-card">
                <SvgComponent name="cart" class="size-5" aria-hidden="true"/>
                <strong>سبد خرید</strong>
                <small v-if="cartCount" class="checkout-muted">{{ count(cartCount) }} عدد</small>
            </Link>
        </div>

        <section class="checkout-stack" aria-labelledby="recent-orders-title">
            <div class="checkout-section-head">
                <h2 id="recent-orders-title" class="account-section-title">آخرین سفارش‌ها</h2>
                <Link v-if="recentOrders.length" :href="route('dashboard', {section: 'orders'})" class="checkout-text-link">
                    همهٔ سفارش‌ها <SvgComponent name="chev-left" class="size-3" aria-hidden="true"/>
                </Link>
            </div>
            <OrderItem v-for="order in recentOrders" :key="order.id" :order="order"/>
            <div v-if="!recentOrders.length" class="checkout-card checkout-empty">
                <p class="checkout-muted">هنوز سفارشی ثبت نکرده‌اید.</p>
                <Link :href="route('products.showAll')" class="checkout-btn checkout-primary">مشاهدهٔ محصولات</Link>
            </div>
        </section>
    </div>
</template>

<style scoped>
.account-intro { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: .55rem; }
.account-intro img { width: clamp(2.4rem, 11vw, 3.65rem); height: clamp(2.4rem, 11vw, 3.65rem); object-fit: cover; border-radius: .75rem; background: var(--store-soft); }
.account-intro h2 { overflow-wrap: anywhere; }
.account-intro a { font-size: .75rem; }
.account-shortcuts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .45rem; }
.account-shortcuts a { display: grid; align-content: start; gap: .3rem; padding: clamp(.55rem, 2vw, 1rem); color: var(--store-accent); font-size: clamp(.72rem, 2.7vw, .9rem); }
.account-shortcuts a:hover { border-color: var(--store-accent); }
.account-shortcuts small { font-size: .72rem; }
</style>
