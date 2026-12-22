<script setup>
import axios from "axios";
import {Link, router} from "@inertiajs/vue3";
import {computed, ref, watch} from "vue";
import CheckoutLayout from "@/Pages/Checkout/CheckoutLayout.vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import {useAuthStore} from "@/Pages/Components/Helper/authStore.js";
import {errorMessage} from "@/Pages/Components/Helper/requestError.js";

const props = defineProps({
    order: {type: Object, required: true},
    orderCode: {type: [Number, String], required: true},
    shippingAddress: {type: Object, default: null},
    allowCoupon: Boolean,
    unavailable: {type: String, default: null},
    pendingGateway: {type: String, default: null},
    torobPayAvailable: Boolean,
});

const auth = useAuthStore();
const number = new Intl.NumberFormat("fa-IR");
const order = ref(props.order);
const coupon = ref("");
const couponBusy = ref(false);
const couponApplied = ref(false);
const couponError = ref("");
const paying = ref(false);
const paymentError = ref("");
const paymentMethod = ref(props.pendingGateway === "torobpay" ? "torobpay" : "zibal");
const canPay = computed(() => !props.pendingGateway || props.pendingGateway === paymentMethod.value);
const canUseCoupon = computed(() => props.allowCoupon && !couponApplied.value);
watch([() => props.torobPayAvailable, () => props.pendingGateway], ([available, gateway]) => {
    if (gateway || !available) paymentMethod.value = gateway || "zibal";
});
watch(() => props.order, (value) => {
    order.value = value;
    coupon.value = "";
    couponApplied.value = false;
    couponError.value = "";
    paymentError.value = "";
});
function money(value) {
    return number.format(value) + " تومان";
}

async function applyCoupon() {
    if (couponBusy.value || paying.value || !canUseCoupon.value) return;
    couponBusy.value = true;
    couponError.value = "";
    try {
        const {data} = await axios.post(route("CouponChecker"), {id: order.value.id, coupon_code: coupon.value.trim()});
        const updatedOrder = data.find(item => item.id === order.value.id);
        if (!updatedOrder) {
            couponError.value = "مبلغ سفارش دریافت نشد. صفحه را دوباره بارگیری کنید.";
            return;
        }
        auth.Orders = data;
        order.value = updatedOrder;
        couponApplied.value = true;
        router.reload({only: ["torobPayAvailable", "pendingGateway"], onFinish: () => { couponBusy.value = false; }});
    } catch (problem) {
        couponError.value = problem.response?.status === 404 ? "این کد تخفیف برای سفارش شما در دسترس نیست." : errorMessage(problem);
    } finally {
        if (!couponApplied.value) couponBusy.value = false;
    }
}

async function pay() {
    if (paying.value || couponBusy.value || props.unavailable || !canPay.value) return;
    paying.value = true;
    paymentError.value = "";
    try {
        const gatewayRoute = paymentMethod.value === "torobpay" ? "pay.torobpay.start" : "ZibalPayPage";
        const {data} = await axios.post(route(gatewayRoute, {order_id: order.value.id}));
        window.location.assign(data.url);
    } catch (problem) {
        paymentError.value = errorMessage(problem);
        paying.value = false;
    }
}
</script>

<template>
    <CheckoutLayout title="بازبینی و پرداخت" :step="2" :has-action="!unavailable">
        <p v-if="unavailable" class="checkout-notice mb-3">
            <span>{{ unavailable }}</span>
            <Link :href="route('dashboard.orders.show', {order_id: order.id})" class="checkout-text-link">پیگیری این سفارش</Link>
        </p>

        <div class="checkout-grid">
            <div class="checkout-stack">
                <section class="checkout-card" aria-labelledby="order-items-heading">
                    <div class="checkout-section-head">
                        <h2 id="order-items-heading">اقلام سفارش</h2>
                        <span class="checkout-muted">سفارش {{ number.format(orderCode) }}</span>
                    </div>
                    <ul class="review-items">
                        <li v-for="item in order.items" :key="item.id">
                            <img :src="item.image || '/images/default/product.png'" alt="" width="50" height="50" loading="lazy">
                            <div>
                                <strong>{{ item.name }}</strong>
                                <span class="checkout-muted">{{ item.value ? item.value + ' · ' : '' }}{{ number.format(item.quantity) }} عدد</span>
                            </div>
                            <span class="checkout-amount">{{ money(item.price) }}</span>
                        </li>
                    </ul>
                </section>

                <section v-if="shippingAddress" class="checkout-card" aria-labelledby="delivery-heading">
                    <h2 id="delivery-heading">نشانی تحویل</h2>
                    <address class="checkout-address">
                        <strong>{{ shippingAddress.province }}، {{ shippingAddress.city }}</strong>
                        <span>{{ shippingAddress.address }}</span>
                        <span class="checkout-muted">کد پستی <bdi>{{ shippingAddress.postcode }}</bdi></span>
                    </address>
                </section>
                <section v-if="canUseCoupon || couponApplied" class="checkout-card" aria-labelledby="coupon-heading">
                    <h2 id="coupon-heading">کد تخفیف</h2>
                    <p v-if="couponApplied" role="status" class="checkout-muted mt-2">کد تخفیف اعمال شد و مبلغ سفارش به‌روز شد.</p>
                    <form v-else class="checkout-form" @submit.prevent="applyCoupon">
                        <label for="checkout-coupon" class="sr-only">کد تخفیف</label>
                        <div class="coupon-entry">
                            <input id="checkout-coupon" v-model="coupon" type="text" dir="ltr" spellcheck="false"
                                   placeholder="کد تخفیف" required minlength="5" maxlength="15" :disabled="couponBusy || paying">
                            <button type="submit" class="checkout-btn checkout-secondary" :disabled="couponBusy || paying || coupon.trim().length < 5">
                                {{ couponBusy ? 'در حال بررسی…' : 'اعمال کد' }}
                            </button>
                        </div>
                        <p v-if="couponError" class="checkout-error" role="alert">{{ couponError }}</p>
                    </form>
                </section>
            </div>

            <aside class="checkout-card checkout-summary" aria-labelledby="payment-summary-heading">
                <h2 id="payment-summary-heading">خلاصهٔ پرداخت</h2>
                <dl class="checkout-totals" aria-live="polite">
                    <div><dt>جمع کالاها</dt><dd class="checkout-amount">{{ money(order.price) }}</dd></div>
                    <div><dt>هزینهٔ ارسال</dt><dd class="checkout-amount">{{ money(order.delivery_amount) }}</dd></div>
                    <div><dt>مالیات</dt><dd class="checkout-amount">{{ money(order.VAT) }}</dd></div>
                    <div v-if="order.coupon_amount > 0"><dt>تخفیف</dt><dd class="checkout-amount">{{ money(order.coupon_amount) }}</dd></div>
                    <div class="checkout-total"><dt>مبلغ قابل پرداخت</dt><dd class="checkout-amount">{{ money(order.paying_amount) }}</dd></div>
                </dl>
                <template v-if="!unavailable">
                    <p v-if="pendingGateway === 'torobpay'" class="checkout-muted mt-2">پرداخت اقساطی این سفارش در جریان است.</p>
                    <fieldset v-else-if="torobPayAvailable" class="payment-methods" :disabled="paying || couponBusy">
                        <legend>روش پرداخت</legend>
                        <label>
                            <input v-model="paymentMethod" type="radio" name="payment-method" value="zibal">
                            پرداخت آنلاین با زیبال
                        </label>
                        <label>
                            <input v-model="paymentMethod" type="radio" name="payment-method" value="torobpay">
                            خرید اقساطی با ترب‌پی
                        </label>
                    </fieldset>
                    <p v-else class="checkout-muted mt-2">برای پرداخت به درگاه زیبال منتقل می‌شوید.</p>
                    <div class="checkout-action">
                        <div class="checkout-action-value">
                            <span>مبلغ قابل پرداخت</span>
                            <strong class="checkout-amount">{{ money(order.paying_amount) }}</strong>
                        </div>
                        <button type="button" class="checkout-btn checkout-primary" :disabled="paying || couponBusy || !canPay" @click="pay">
                            <SvgComponent :name="paying ? 'spinner' : 'card'" class="size-5" aria-hidden="true"/>
                            {{ paying ? 'در حال اتصال…' : (paymentMethod === 'torobpay' ? 'ادامه با ترب‌پی' : 'پرداخت آنلاین') }}
                        </button>
                        <p v-if="paymentError" class="checkout-error payment-error" role="alert">{{ paymentError }}</p>
                    </div>
                </template>
            </aside>
        </div>
    </CheckoutLayout>
</template>

<style scoped>
.review-items li { display: grid; grid-template-columns: 2.8rem minmax(0, 1fr) max-content; align-items: center; gap: .45rem; padding-block: .6rem; font-size: .82rem; }
.review-items li + li { border-top: 1px solid var(--store-line); }
.review-items li:last-child { padding-bottom: 0; }
.review-items li div { display: grid; min-width: 0; overflow-wrap: anywhere; }
.review-items img { width: 2.8rem; height: 2.8rem; object-fit: contain; border-radius: .55rem; background: var(--store-soft); }
.coupon-entry { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: .45rem; }
.payment-error { grid-column: 1 / -1; }
.payment-methods { display: grid; gap: .35rem; margin-block-start: .75rem; }
.payment-methods legend { font-weight: 600; margin-block-end: .25rem; }
.payment-methods label { display: flex; align-items: center; gap: .45rem; }
</style>
