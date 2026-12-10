<script setup>
import {Link} from "@inertiajs/vue3";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import AccountStatus from "@/Pages/Profile/Parts/AccountStatus.vue";
import {count, fulfillmentLabels, money, orderCode, paymentLabels, persianDate} from "@/Pages/Profile/accountFormat.js";

defineProps({order: {type: Object, required: true}});
</script>

<template>
    <article class="checkout-card order-card">
        <header class="order-heading">
            <div class="order-title">
                <h2><Link :href="route('dashboard.orders.show', {order_id: order.id})">سفارش {{ orderCode(order) }}</Link></h2>
                <time :datetime="order.created_at" class="checkout-muted">{{ persianDate(order.created_at) }}</time>
            </div>
            <div class="order-badges">
                <AccountStatus :state="fulfillmentLabels[order.fulfillment]"/>
                <AccountStatus v-if="order.fulfillment !== 'awaiting_payment' || order.payment !== 'unpaid'"
                               :state="paymentLabels[order.payment]"/>
            </div>
        </header>

        <div class="order-preview">
            <div v-if="order.items.length" class="order-images" aria-hidden="true">
                <img v-for="item in order.items.slice(0, 3)" :key="item.id"
                     :src="item.image || '/images/default/product.png'" alt="" width="42" height="42" loading="lazy">
                <span v-if="order.items.length > 3">+{{ count(order.items.length - 3) }}</span>
            </div>
            <div class="order-amount">
                <span class="checkout-muted">مبلغ سفارش</span>
                <strong class="checkout-amount">{{ money(order.paying_amount) }}</strong>
            </div>
        </div>

        <div class="order-actions">
            <Link v-if="order.can_pay" :href="route('paymentPage', {order_id: order.id})" class="checkout-btn checkout-primary">
                <SvgComponent name="card" class="size-4" aria-hidden="true"/> ادامهٔ پرداخت
            </Link>
            <Link :href="route('dashboard.orders.show', {order_id: order.id})" class="checkout-btn checkout-secondary">
                جزئیات سفارش <SvgComponent name="chev-left" class="size-3" aria-hidden="true"/>
            </Link>
        </div>
    </article>
</template>

<style scoped>
.order-card { display: grid; gap: .7rem; }
.order-heading, .order-preview { display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; column-gap: .75rem; row-gap: .4rem; }
.order-title h2 { font-size: 1rem; }
.order-title a:hover { color: var(--store-accent); text-decoration: underline; }
.order-badges { display: flex; gap: .35rem; flex-wrap: wrap; }
.order-preview { align-items: center; padding-block: .6rem; border-block: 1px solid var(--store-line); }
.order-images { display: flex; align-items: center; gap: .25rem; }
.order-images img, .order-images span { width: 2rem; height: 2rem; border: 1px solid var(--store-line); border-radius: .4rem; background: var(--store-soft); object-fit: contain; }
.order-images span { display: grid; place-items: center; font-size: .72rem; color: var(--store-muted); }
.order-amount { display: grid; margin-inline-start: auto; text-align: end; font-size: .84rem; }
.order-actions { display: flex; justify-content: flex-end; gap: .4rem; flex-wrap: wrap; }
@media (max-width: 440px) {
    .order-actions > a { flex: 1 1 auto; }
}
</style>
