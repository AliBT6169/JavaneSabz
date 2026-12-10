<script setup>
import {Link, router} from "@inertiajs/vue3";
import {computed, nextTick, ref, watch} from "vue";
import CheckoutLayout from "@/Pages/Checkout/CheckoutLayout.vue";
import ShippingAddressForm from "@/Pages/Checkout/ShippingAddressForm.vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import {useAuthStore} from "@/Pages/Components/Helper/authStore.js";

const props = defineProps({
    items: {type: Array, required: true},
    shippingAddress: {type: Object, default: null},
    provinces: {type: Array, required: true},
    pendingOrderId: {type: Number, default: null},
});

const auth = useAuthStore();
const number = new Intl.NumberFormat("fa-IR");
const shippingAddress = ref(props.shippingAddress);
const editing = ref(false);
const submitting = ref(false);
const addressSection = ref(null);
const checkoutError = ref(null);
watch(() => props.items, (items) => {
    // Copy each item so cart mutations do not alter Inertia's cached page props.
    auth.Products = items.map(item => ({...item}));
}, {immediate: true});
watch(() => props.shippingAddress, (address) => { shippingAddress.value = address; });

const count = computed(() => auth.Products.reduce((total, item) => total + Number(item.quantity), 0));
const subtotal = computed(() => auth.Products.reduce((total, item) => total + item.quantity * (item.price ?? 0), 0));
const invalidItems = computed(() => auth.Products.some(item => item.price == null || item.stock < item.quantity));
const busy = computed(() => submitting.value || Object.values(auth.cartBusy).some(Boolean));
const showAction = computed(() => auth.Products.length > 0 && !editing.value);

async function editAddress() {
    editing.value = true;
    await nextTick();
    addressSection.value?.focus();
    addressSection.value?.scrollIntoView({block: "nearest"});
}

function saveAddress(address) {
    shippingAddress.value = address;
    editing.value = false;
    auth.checkoutError = "";
    nextTick(() => addressSection.value?.focus());
}

async function continueToPayment() {
    if (busy.value || !count.value || invalidItems.value) return;
    if (!shippingAddress.value) {
        await editAddress();
        return;
    }

    submitting.value = true;
    if (await auth.orderMaker()) {
        if (auth.checkoutOrderId) {
            router.visit(route("paymentPage", {order_id: auth.checkoutOrderId}), {
                replace: true,
                onFinish: () => { submitting.value = false; },
            });
            return;
        }
        router.reload({only: ["items", "pendingOrderId"]});
    } else {
        await nextTick();
        checkoutError.value?.focus();
    }
    submitting.value = false;
}
</script>

<template>
    <CheckoutLayout title="سبد خرید" :step="1" :has-action="showAction">
        <div class="checkout-stack">
            <div v-if="pendingOrderId" class="checkout-notice">
                <span>یک سفارش در انتظار پرداخت دارید.</span>
                <Link :href="route('paymentPage', {order_id: pendingOrderId})" class="checkout-text-link">ادامهٔ پرداخت</Link>
            </div>

            <section v-if="!auth.Products.length" class="checkout-card checkout-empty">
                <span class="state-icon"><SvgComponent name="cart" class="size-6" aria-hidden="true"/></span>
                <h2>سبد خرید خالی است</h2>
                <Link :href="route('products.showAll')" class="checkout-btn checkout-primary">مشاهدهٔ محصولات</Link>
            </section>

            <div v-else class="checkout-grid">
                <div class="checkout-stack">
                    <section class="checkout-card" aria-labelledby="cart-items-heading">
                        <div class="checkout-section-head">
                            <h2 id="cart-items-heading">اقلام سبد</h2>
                            <span class="checkout-muted">{{ number.format(count) }} عدد</span>
                        </div>
                        <ul class="cart-items">
                            <li v-for="item in auth.Products" :key="item.id" class="cart-item">
                                <Link v-if="item.slug" class="cart-image" tabindex="-1" aria-hidden="true"
                                      :href="route('ProductShow', {id: item.variation_id, slug: item.slug})">
                                    <img :src="item.image || '/images/default/product.png'" alt="" width="68" height="68" loading="lazy">
                                </Link>
                                <img v-else class="cart-image" :src="item.image || '/images/default/product.png'"
                                     alt="" width="68" height="68" loading="lazy">
                                <div class="cart-copy">
                                    <Link v-if="item.slug" :href="route('ProductShow', {id: item.variation_id, slug: item.slug})" class="cart-name">
                                        {{ item.name }}
                                    </Link>
                                    <strong v-else class="cart-name">{{ item.name }}</strong>
                                    <span v-if="item.value" class="checkout-muted">{{ item.value }}</span>
                                    <span v-if="!item.stock || item.price == null" class="checkout-error">در حال حاضر قابل خرید نیست</span>
                                    <span v-else-if="item.stock < item.quantity" class="checkout-error">
                                        {{ number.format(item.stock) }} عدد موجود است
                                    </span>
                                </div>
                                <div class="cart-controls">
                                    <div class="cart-quantity" role="group" :aria-label="'تعداد ' + item.name">
                                        <button type="button" :disabled="busy || item.stock <= item.quantity || item.quantity >= 255 || item.price == null"
                                                :aria-label="'افزایش تعداد ' + item.name" @click="auth.changeQuantity(item.id, 1)">+</button>
                                        <output>{{ number.format(item.quantity) }}</output>
                                        <button type="button" :disabled="busy || item.quantity <= 1 || !item.stock"
                                                :aria-label="'کاهش تعداد ' + item.name" @click="auth.changeQuantity(item.id, -1)">−</button>
                                    </div>
                                    <button type="button" class="cart-remove" :aria-label="'حذف ' + item.name"
                                            :disabled="busy" @click="auth.deleteItemFromCart(null, item.id)">
                                        <SvgComponent name="delete" class="size-5" aria-hidden="true"/>
                                    </button>
                                </div>
                                <strong v-if="item.price != null" class="checkout-amount cart-price">
                                    {{ number.format(item.price * item.quantity) }} تومان
                                </strong>
                            </li>
                        </ul>
                    </section>

                    <section ref="addressSection" tabindex="-1" class="checkout-card" aria-labelledby="shipping-heading">
                        <div class="checkout-section-head">
                            <h2 id="shipping-heading">نشانی ارسال</h2>
                            <button v-if="!editing" type="button" class="checkout-text-link" :disabled="submitting" @click="editAddress">
                                {{ shippingAddress ? 'ویرایش نشانی' : 'افزودن نشانی' }}
                            </button>
                        </div>
                        <ShippingAddressForm v-if="editing" :address="shippingAddress" :provinces="provinces"
                                             @saved="saveAddress" @cancel="editing = false"/>
                        <address v-else-if="shippingAddress" class="checkout-address">
                            <strong>{{ shippingAddress.province }}، {{ shippingAddress.city }}</strong>
                            <span>{{ shippingAddress.address }}</span>
                            <span class="checkout-muted">کد پستی <bdi>{{ shippingAddress.postcode }}</bdi></span>
                        </address>
                        <p v-else class="checkout-muted">برای ادامهٔ خرید، نشانی تحویل را وارد کنید.</p>
                    </section>
                </div>

                <aside class="checkout-card checkout-summary" aria-labelledby="cart-summary-heading">
                    <h2 id="cart-summary-heading">خلاصهٔ سبد</h2>
                    <dl class="checkout-totals">
                        <div>
                            <dt>جمع کالاها</dt>
                            <dd class="checkout-amount">{{ number.format(subtotal) }} تومان</dd>
                        </div>
                    </dl>
                    <p class="checkout-muted mt-2">هزینهٔ ارسال، مالیات و تخفیف در مرحلهٔ بازبینی سفارش مشخص می‌شوند.</p>
                    <p v-if="invalidItems" class="checkout-error mt-2">تعداد اقلام ناموجود را اصلاح کنید یا آن‌ها را از سبد حذف کنید.</p>
                    <p v-if="auth.checkoutError" ref="checkoutError" tabindex="-1" role="alert" class="checkout-error mt-2">{{ auth.checkoutError }}</p>
                    <div v-if="showAction" class="checkout-action">
                        <div class="checkout-action-value">
                            <span>جمع کالاها</span>
                            <strong class="checkout-amount">{{ number.format(subtotal) }} تومان</strong>
                        </div>
                        <button type="button" class="checkout-btn checkout-primary" :disabled="busy || invalidItems" @click="continueToPayment">
                            {{ submitting ? 'در حال ثبت…' : shippingAddress ? 'ثبت سفارش و ادامه' : 'تکمیل نشانی ارسال' }}
                        </button>
                    </div>
                </aside>
            </div>
            <Link v-if="auth.Products.length" :href="route('products.showAll')" class="checkout-text-link">
                <SvgComponent name="chev-right" class="size-3" aria-hidden="true"/> ادامهٔ خرید
            </Link>
        </div>
    </CheckoutLayout>
</template>

<style scoped>
.cart-items { display: grid; }
.cart-item { display: grid; grid-template-columns: 3.65rem minmax(0, 1fr); align-items: start; gap: .45rem .65rem; padding-block: .7rem; }
.cart-item + .cart-item { border-top: 1px solid var(--store-line); }
.cart-item:last-child { padding-bottom: 0; }
.cart-image { display: block; width: 3.65rem; height: 3.65rem; border-radius: .65rem; background: var(--store-soft); object-fit: contain; overflow: hidden; }
.cart-image img { width: 100%; height: 100%; object-fit: contain; }
.cart-copy { display: grid; min-width: 0; gap: .1rem; }
.cart-name { font-size: .9rem; font-weight: 900; line-height: 1.5; overflow-wrap: anywhere; }
a.cart-name:hover { text-decoration: underline; }
.cart-controls { display: flex; flex-wrap: wrap; align-items: center; gap: .25rem; grid-column: 1 / -1; }
.cart-quantity { display: inline-flex; align-items: center; border: 1px solid var(--store-line); border-radius: .65rem; color: var(--store-accent); font-weight: 800; }
.cart-quantity button, .cart-remove { display: grid; place-items: center; width: 2.75rem; min-height: 2.75rem; border-radius: .6rem; }
.cart-quantity button:hover:not(:disabled), .cart-remove:hover:not(:disabled) { background: var(--store-soft); }
.cart-quantity button:disabled, .cart-remove:disabled { opacity: .43; }
.cart-quantity output { min-width: 1.5rem; text-align: center; color: var(--store-ink); font-size: .86rem; }
.cart-remove { color: var(--checkout-error); }
.cart-remove svg { fill: currentColor; }
.cart-price { grid-column: 2; justify-self: end; font-size: .88rem; }
@media (min-width: 380px) {
    .cart-item { grid-template-columns: 3.65rem minmax(0, 1fr) auto; }
    .cart-copy { grid-column: 2 / -1; }
    .cart-controls { grid-column: 1 / 3; }
    .cart-price { grid-column: 3; align-self: center; }
}
@media (min-width: 960px) {
    .cart-item { grid-template-columns: 4.25rem minmax(0, 1fr) auto; gap: .45rem .8rem; }
    .cart-image { width: 4.25rem; height: 4.25rem; grid-row: span 2; }
    .cart-copy { grid-column: 2; grid-row: span 2; align-self: center; }
    .cart-controls, .cart-price { grid-column: 3; justify-self: end; }
}
</style>
