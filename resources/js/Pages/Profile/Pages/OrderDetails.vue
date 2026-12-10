<script setup>
import axios from "axios";
import {Link, router} from "@inertiajs/vue3";
import {computed, nextTick, ref} from "vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import AccountStatus from "@/Pages/Profile/Parts/AccountStatus.vue";
import TransactionItem from "@/Pages/Components/Panel/TransactionItems.vue";
import {count, fulfillmentLabels, money, paymentLabels, persianDate} from "@/Pages/Profile/accountFormat.js";
import {errorMessage} from "@/Pages/Components/Helper/requestError.js";

const props = defineProps({
    order: {type: Object, required: true},
    payments: {type: Array, required: true},
    address: {type: Object, default: null},
});

const steps = ["پرداخت", "تأیید و آماده‌سازی", "ارسال", "تحویل"];
const progress = computed(() => ({
    awaiting_payment: 0, confirmed_payment: 1, preparing: 1, shipped: 3, delivered: 4,
})[props.order.fulfillment]);
const delivery = computed(() => ({pishtaz: "پست پیشتاز", tipax: "تیپاکس"})[props.order.delivery_methode]);
const digits = "۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩";
const action = ref("");
const busy = ref(false);
const refreshing = ref(false);
const formError = ref("");
const feedback = ref("");
const cardNumber = ref("");
const reason = ref("");
const formHeading = ref(null);

function refreshStatus() {
    if (busy.value || refreshing.value) return;
    refreshing.value = true;
    router.reload({
        only: ["selectedOrder", "orderPayments", "shippingAddress"],
        onFinish: () => { refreshing.value = false; },
    });
}

async function openAction(value) {
    action.value = value;
    formError.value = "";
    await nextTick();
    formHeading.value?.focus();
}

function closeAction() {
    action.value = "";
    cardNumber.value = "";
    reason.value = "";
}

async function submitAction() {
    if (busy.value || refreshing.value) return;
    busy.value = true;
    formError.value = "";
    const cancelling = action.value === "cancel";
    const payload = {order_id: props.order.id};
    if (cancelling && props.order.payment_status) {
        payload.card_number = cardNumber.value.replace(/[۰-۹٠-٩]/g, digit => String(digits.indexOf(digit) % 10)).replace(/[\s-]/g, "");
    } else if (!cancelling) {
        payload.description = reason.value.trim();
    }
    try {
        const {data} = await axios.post(route(cancelling ? "Order.Cancellation" : "Order.Restitution"), payload);
        feedback.value = data.message;
        closeAction();
        router.reload({
            only: ["selectedOrder", "orderPayments"],
            onFinish: () => { busy.value = false; },
        });
    } catch (problem) {
        formError.value = errorMessage(problem);
        busy.value = false;
    }
}
</script>

<template>
    <div class="checkout-stack">
        <Link :href="route('dashboard', {section: 'orders'})" class="checkout-text-link account-back">
            <SvgComponent name="chev-right" class="size-3" aria-hidden="true"/> همهٔ سفارش‌ها
        </Link>

        <section class="checkout-card" aria-labelledby="tracking-title">
            <div class="checkout-section-head">
                <h2 id="tracking-title">وضعیت سفارش</h2>
                <button type="button" class="checkout-text-link" :disabled="refreshing || busy" @click="refreshStatus">
                    {{ refreshing ? 'در حال بررسی…' : 'به‌روزرسانی وضعیت' }}
                </button>
            </div>
            <time :datetime="order.created_at" class="checkout-muted">ثبت سفارش در {{ persianDate(order.created_at) }}</time>
            <div class="order-detail-badges">
                <AccountStatus :state="fulfillmentLabels[order.fulfillment]"/>
                <AccountStatus :state="paymentLabels[order.payment]"/>
            </div>
            <ol v-if="progress != null" class="order-steps" aria-label="مراحل پیگیری سفارش">
                <li v-for="(label, index) in steps" :key="label" :class="{'step-done': index < progress}"
                    :aria-current="progress === index ? 'step' : undefined">
                    <span class="step-indicator" aria-hidden="true">
                        <SvgComponent v-if="index < progress" name="check" class="size-4"/>
                        <span v-else>{{ count(index + 1) }}</span>
                    </span>
                    <span>{{ label }}</span>
                    <span v-if="index < progress" class="sr-only">انجام شده</span>
                </li>
            </ol>
            <p v-if="order.delivered_at" class="checkout-muted mt-2">تاریخ تحویل {{ persianDate(order.delivered_at) }}</p>
            <p v-if="order.return_requested_at && order.fulfillment !== 'returned'" class="checkout-muted mt-2">درخواست مرجوعی ثبت شده است.</p>
            <p v-if="order.refund_reference" class="checkout-muted mt-2">شماره مرجع بازپرداخت <bdi>{{ order.refund_reference }}</bdi></p>
            <p v-if="order.payment === 'review'" class="checkout-muted mt-2">تا مشخص شدن وضعیت تراکنش، برای این سفارش دوباره پرداخت نکنید.</p>
        </section>

        <div class="checkout-grid">
            <div class="checkout-stack">
                <section class="checkout-card" aria-labelledby="ordered-items-title">
                    <h2 id="ordered-items-title">اقلام سفارش</h2>
                    <ul class="ordered-items">
                        <li v-for="item in order.items" :key="item.id">
                            <img :src="item.image || '/images/default/product.png'" alt="" width="50" height="50" loading="lazy">
                            <div>
                                <strong>{{ item.name }}</strong>
                                <span class="checkout-muted">{{ item.value ? item.value + ' · ' : '' }}{{ count(item.quantity) }} عدد</span>
                            </div>
                            <span class="checkout-amount">{{ money(item.price) }}</span>
                        </li>
                    </ul>
                </section>
                <section v-if="address || delivery" class="checkout-card" aria-labelledby="ordered-shipping-title">
                    <h2 id="ordered-shipping-title">ارسال و تحویل</h2>
                    <address v-if="address" class="checkout-address">
                        <strong>{{ address.province }}، {{ address.city }}</strong>
                        <span>{{ address.address }}</span>
                        <span class="checkout-muted">کد پستی <bdi>{{ address.postcode }}</bdi></span>
                    </address>
                    <p v-if="delivery" class="checkout-muted">روش ارسال <strong>{{ delivery }}</strong></p>
                </section>
            </div>

            <section class="checkout-card checkout-summary" aria-labelledby="order-totals-title">
                <h2 id="order-totals-title">مبلغ سفارش</h2>
                <dl class="checkout-totals">
                    <div><dt>جمع کالاها</dt><dd class="checkout-amount">{{ money(order.price) }}</dd></div>
                    <div><dt>ارسال</dt><dd class="checkout-amount">{{ money(order.delivery_amount) }}</dd></div>
                    <div><dt>مالیات</dt><dd class="checkout-amount">{{ money(order.VAT) }}</dd></div>
                    <div v-if="order.coupon_amount > 0"><dt>تخفیف</dt><dd class="checkout-amount">{{ money(order.coupon_amount) }}</dd></div>
                    <div class="checkout-total"><dt>مبلغ نهایی</dt><dd class="checkout-amount">{{ money(order.paying_amount) }}</dd></div>
                    <div v-if="order.refund_amount != null"><dt>مبلغ بازپرداخت</dt><dd class="checkout-amount">{{ money(order.refund_amount) }}</dd></div>
                </dl>
                <div v-if="order.can_pay" class="checkout-action">
                    <div class="checkout-action-value">
                        <span>مبلغ قابل پرداخت</span><strong class="checkout-amount">{{ money(order.paying_amount) }}</strong>
                    </div>
                    <Link :href="route('paymentPage', {order_id: order.id})" class="checkout-btn checkout-primary">
                        <SvgComponent name="card" class="size-5" aria-hidden="true"/> ادامهٔ پرداخت
                    </Link>
                </div>
            </section>
        </div>

        <section class="checkout-stack" aria-labelledby="order-payment-history">
            <h2 id="order-payment-history" class="account-section-title">سوابق پرداخت این سفارش</h2>
            <TransactionItem v-for="item in payments" :key="item.id" :transaction="item"/>
            <p v-if="!payments.length" class="checkout-card checkout-muted">برای این سفارش هنوز تراکنشی ثبت نشده است.</p>
        </section>

        <section v-if="order.can_cancel || order.can_return || feedback" class="checkout-card" aria-labelledby="order-support-title">
            <h2 id="order-support-title">درخواست‌های سفارش</h2>
            <p v-if="feedback" role="status" class="checkout-muted mt-2">{{ feedback }}</p>
            <button v-if="!action && order.can_cancel" type="button" class="checkout-text-link" @click="openAction('cancel')">لغو سفارش</button>
            <button v-if="!action && order.can_return" type="button" class="checkout-text-link" @click="openAction('return')">درخواست مرجوعی</button>

            <form v-if="action" class="checkout-form" @submit.prevent="submitAction">
                <h3 ref="formHeading" tabindex="-1" class="font-bold">{{ action === 'cancel' ? 'تأیید لغو سفارش' : 'درخواست مرجوعی' }}</h3>
                <fieldset :disabled="busy">
                    <template v-if="action === 'cancel'">
                        <p class="checkout-muted">{{ order.payment_status ? 'برای پیگیری بازپرداخت، شمارهٔ کارت را وارد کنید.' : 'پس از لغو، سفارش قابل پرداخت نخواهد بود.' }}</p>
                        <label v-if="order.payment_status">شمارهٔ کارت برای بازپرداخت
                            <input v-model="cardNumber" type="text" inputmode="numeric" dir="ltr" autocomplete="off"
                                   required maxlength="19" pattern="[0-9۰-۹٠-٩]{4}(?: |-)?[0-9۰-۹٠-٩]{4}(?: |-)?[0-9۰-۹٠-٩]{4}(?: |-)?[0-9۰-۹٠-٩]{4}">
                        </label>
                    </template>
                    <label v-else>دلیل مرجوعی
                        <textarea v-model="reason" required rows="3" maxlength="300"></textarea>
                    </label>
                </fieldset>
                <p v-if="formError" class="checkout-error" role="alert">{{ formError }}</p>
                <div class="flex flex-wrap gap-2">
                    <button class="checkout-btn checkout-secondary account-danger" type="submit" :disabled="busy">
                        {{ busy ? 'در حال ثبت…' : action === 'cancel' ? 'تأیید لغو' : 'ثبت درخواست' }}
                    </button>
                    <button class="checkout-btn checkout-secondary" type="button" :disabled="busy" @click="closeAction">انصراف</button>
                </div>
            </form>
        </section>
    </div>
</template>

<style scoped>
.account-back { justify-self: start; }
.order-detail-badges { display: flex; flex-wrap: wrap; gap: .35rem; margin-block: .55rem; }
.order-steps { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin-top: .9rem; }
.order-steps li { position: relative; display: grid; justify-items: center; align-content: start; gap: .3rem; text-align: center; color: var(--store-muted); font-size: clamp(.66rem, 2.4vw, .83rem); line-height: 1.4; padding-inline: .12rem; }
.order-steps li:not(:last-child)::after { position: absolute; content: ''; height: 2px; top: .9rem; inset-inline-start: calc(50% + .95rem); width: calc(100% - 1.9rem); background: var(--store-line); }
.order-steps li.step-done::after { background: var(--store-accent); }
.step-indicator { display: grid; width: 1.8rem; height: 1.8rem; place-items: center; border: 1px solid var(--store-line); border-radius: 50%; }
.order-steps li[aria-current="step"] { color: var(--store-accent); font-weight: 800; }
.order-steps li[aria-current="step"] .step-indicator { border-color: var(--store-accent); background: var(--store-soft); }
.step-done .step-indicator { background: #1c6040; border-color: #1c6040; color: #fff; }
.ordered-items { margin-top: .35rem; }
.ordered-items li { display: grid; grid-template-columns: 2.75rem minmax(0, 1fr) max-content; align-items: center; gap: .4rem; padding-block: .55rem; font-size: .8rem; }
.ordered-items li + li { border-top: 1px solid var(--store-line); }
.ordered-items li img { width: 2.75rem; height: 2.75rem; object-fit: contain; border-radius: .55rem; background: var(--store-soft); }
.ordered-items li div { display: grid; min-width: 0; overflow-wrap: anywhere; }
.account-danger { color: var(--checkout-error); }
</style>
