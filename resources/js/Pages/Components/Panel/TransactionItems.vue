<script setup>
import {Link} from "@inertiajs/vue3";
import AccountStatus from "@/Pages/Profile/Parts/AccountStatus.vue";
import {money, paymentLabels, reference, transactionState} from "@/Pages/Profile/accountFormat.js";

defineProps({
    transaction: {type: Object, required: true},
    showOrder: Boolean,
});
</script>

<template>
    <article class="checkout-card transaction-row">
        <div class="transaction-head">
            <div>
                <h3>تراکنش {{ reference(transaction.id) }}</h3>
                <div class="checkout-muted">{{ transaction.date }} · {{ transaction.time }}</div>
            </div>
            <AccountStatus :state="paymentLabels[transactionState(transaction)]"/>
        </div>
        <dl>
            <div><dt>مبلغ تراکنش</dt><dd class="checkout-amount">{{ money(transaction.price) }}</dd></div>
            <div v-if="transaction.gateway_reference">
                <dt>شماره مرجع درگاه</dt><dd><bdi>{{ transaction.gateway_reference }}</bdi></dd>
            </div>
        </dl>
        <Link v-if="showOrder && transaction.order_id"
              :href="route('dashboard.orders.show', {order_id: transaction.order_id})" class="checkout-text-link">
            {{ transaction.order_code != null ? 'مشاهدهٔ سفارش ' + reference(transaction.order_code) : 'مشاهدهٔ سفارش' }}
        </Link>
    </article>
</template>

<style scoped>
.transaction-row { display: grid; gap: .55rem; }
.transaction-head { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: .4rem; }
.transaction-head h3 { font-weight: 900; }
.transaction-row dl { display: grid; gap: .4rem; font-size: .83rem; }
.transaction-row dl div { display: flex; justify-content: space-between; gap: .55rem; }
.transaction-row dt { color: var(--store-muted); }
.transaction-row dd { min-width: 0; overflow-wrap: anywhere; text-align: end; }
.transaction-row > a { justify-self: end; }
</style>
