<script setup>
import {Link} from "@inertiajs/vue3";
import {computed, watch} from "vue";
import CheckoutLayout from "@/Pages/Checkout/CheckoutLayout.vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import ShowProfile from "@/Pages/Profile/Pages/ShowProfile.vue";
import Order from "@/Pages/Profile/Pages/Order.vue";
import OrderDetails from "@/Pages/Profile/Pages/OrderDetails.vue";
import Transaction from "@/Pages/Profile/Pages/Transaction.vue";
import Favorite from "@/Pages/Profile/Pages/Favorite.vue";
import InformationEdit from "@/Pages/Profile/Pages/InformationEdit.vue";
import {useAuthStore} from "@/Pages/Components/Helper/authStore.js";
import {orderCode} from "@/Pages/Profile/accountFormat.js";

const props = defineProps({
    User: {type: Object, required: true},
    section: {type: String, required: true},
    orders: {type: Object, default: null},
    payments: {type: Object, default: null},
    selectedOrder: {type: Object, default: null},
    orderPayments: {type: Array, default: () => []},
    shippingAddress: {type: Object, default: null},
    recentOrders: {type: Array, default: () => []},
    provinces: {type: Array, default: () => []},
    filter: {type: String, default: ""},
    reference: {type: String, default: ""},
});

const auth = useAuthStore();
watch(() => props.User, user => auth.setUser(user.data), {immediate: true});

const sections = [
    {id: "overview", label: "حساب من", icon: "person"},
    {id: "orders", label: "سفارش‌ها", icon: "orders"},
    {id: "payments", label: "تراکنش‌ها", icon: "card"},
    {id: "favorites", label: "علاقه‌مندی‌ها", icon: "like"},
    {id: "settings", label: "اطلاعات حساب", icon: "settings"},
];
const active = computed(() => props.section === "order" ? "orders" : props.section);
const title = computed(() => {
    if (props.section === "order") return "سفارش " + orderCode(props.selectedOrder);
    return sections.find(item => item.id === active.value)?.label ?? "حساب من";
});
</script>

<template>
    <CheckoutLayout :title="title" :has-action="Boolean(selectedOrder?.can_pay)">
        <div class="account-layout">
            <nav class="checkout-card account-nav" aria-label="بخش‌های حساب کاربری">
                <ul>
                    <li v-for="item in sections" :key="item.id">
                        <Link :href="route('dashboard', {section: item.id === 'overview' ? undefined : item.id})"
                              :aria-current="active === item.id ? 'page' : undefined">
                            <SvgComponent :name="item.icon" class="size-5" aria-hidden="true"/>
                            {{ item.label }}
                        </Link>
                    </li>
                    <li>
                        <Link :href="route('logout')" method="post" as="button">
                            <SvgComponent name="logout" class="size-5" aria-hidden="true"/> خروج
                        </Link>
                    </li>
                </ul>
            </nav>

            <div class="account-content">
                <Order v-if="section === 'orders'" :orders="orders" :filter="filter"/>
                <OrderDetails v-else-if="section === 'order'" :key="selectedOrder.id"
                              :order="selectedOrder" :payments="orderPayments" :address="shippingAddress"/>
                <Transaction v-else-if="section === 'payments'" :payments="payments" :filter="filter" :reference="reference"/>
                <Favorite v-else-if="section === 'favorites'"/>
                <InformationEdit v-else-if="section === 'settings'" :provinces="provinces"/>
                <ShowProfile v-else :recent-orders="recentOrders"/>
            </div>
        </div>
    </CheckoutLayout>
</template>

<style>
.account-filters { display: flex; flex-wrap: wrap; gap: .35rem; }
.account-filters [aria-current="page"] { color: var(--store-accent); background: var(--store-soft); border-color: var(--store-accent); }
.account-section-title { color: var(--store-ink); font-size: 1.05rem; font-weight: 900; }
</style>

<style scoped>
.account-layout { display: grid; grid-template-columns: minmax(0, 1fr); align-items: start; gap: .75rem; }
.account-nav { min-width: 0; padding: .35rem; }
.account-nav ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .2rem; }
.account-nav a, .account-nav button { display: flex; width: 100%; min-height: 2.75rem; align-items: center; justify-content: center; gap: .3rem; padding: .3rem .2rem; border-radius: .55rem; color: var(--store-muted); font-weight: 800; font-size: clamp(.68rem, 2.6vw, .86rem); text-align: center; }
.account-nav svg { width: 1rem; height: 1rem; flex-shrink: 0; }
.account-nav a:hover, .account-nav button:hover, .account-nav [aria-current="page"] { color: var(--store-accent); background: var(--store-soft); }
.account-content { min-width: 0; }
@media (min-width: 850px) {
    .account-layout { grid-template-columns: 12.5rem minmax(0, 1fr); gap: 1rem; }
    .account-nav { position: sticky; top: .75rem; padding: .55rem; }
    .account-nav ul { grid-template-columns: minmax(0, 1fr); }
    .account-nav a, .account-nav button { justify-content: flex-start; gap: .65rem; padding-inline: .65rem; }
}
</style>
