<script setup>
import axios from 'axios';
import {Head, Link} from '@inertiajs/vue3';
import {computed, nextTick, onBeforeUnmount, onMounted, ref} from 'vue';
import IndexLayout from '@/Pages/IndexLyout.vue';
import {useAuthStore} from '@/Pages/Components/Helper/authStore.js';
import SvgComponent from '@/Pages/Components/svg-component.vue';
import DarkLight from '@/Pages/Components/Home/DarkLight.vue';

const props = defineProps({canSend: Boolean, sendTimeoutMs: {type: Number, required: true}});
const auth = useAuthStore();
const turns = ref([]);
const before = ref(null);
const draft = ref('');
const busy = ref('');
const failed = ref('');
const requestId = ref('');
const expired = ref(false);
const ready = ref(false);
const announcement = ref('');
const scroller = ref(null);
const composer = ref(null);
const workspace = ref(null);
const deleteDialog = ref(null);
const atLatest = ref(true);
const requests = new AbortController();
const last = computed(() => turns.value.at(-1));
const sending = computed(() => busy.value === 'send');
const number = new Intl.NumberFormat('fa-IR');
const cartCount = computed(() => auth.Products.reduce((total, item) => total + Number(item.quantity || 0), 0));
const examples = [
    {label: 'برگ‌های گیاه زرد شده', prompt: 'برگ‌های گیاه آپارتمانی‌ام زرد شده‌اند. چه چیزهایی را بررسی کنم؟', icon: 'show'},
    {label: 'به دنبال خاک مناسبم', prompt: 'برای انتخاب خاک مناسب گلدان راهنمایی می‌خواهم.', icon: 'products'},
    {label: 'برای انتخاب کود کمک می‌خوام', prompt: 'برای انتخاب کود مناسب گیاهان آپارتمانی چه اطلاعاتی لازم است؟', icon: 'magic'},
];
const requestConfig = {
    headers: {Accept: 'application/json'},
    signal: requests.signal,
    timeout: 15000,
};

/** Present a customer-facing error without displaying raw upstream or exception details. */
function showError(error, fallback) {
    if (requests.signal.aborted) return;
    const status = error.response?.status;
    requestId.value = error.response?.headers?.['x-request-id'] || '';
    expired.value = [401, 403, 419].includes(status);
    if (expired.value) failed.value = 'برای ادامه دوباره وارد حساب خود شوید.';
    else if (status === 429) failed.value = 'به سقف ارسال درخواست رسیدید. بعداً دوباره تلاش کنید.';
    else if (status === 409) failed.value = error.response?.data?.message || fallback;
    else if (busy.value === 'send' && status === 502) failed.value = 'پاسخ چابکان در قالب قابل‌خواندن دریافت نشد. می‌توانید همین پیام را دوباره بفرستید.';
    else if (busy.value === 'send' && status === 504) failed.value = 'مهلت دریافت پاسخ از چابکان تمام شد. می‌توانید همین پیام را دوباره بفرستید.';
    else if (busy.value === 'send' && status === 503) failed.value = 'دستیار موقتاً در دسترس نیست. کمی بعد همین پیام را دوباره بفرستید.';
    else if (busy.value === 'send' && ['ECONNABORTED', 'ETIMEDOUT'].includes(error.code)) {
        failed.value = 'مرورگر در زمان مقرر پاسخی نگرفت. ارسال دوباره، پاسخ ثبت‌شدهٔ همین پیام را هم بازیابی می‌کند.';
    }
    else failed.value = fallback;
}

/** Scroll to the newest turn after the transcript has rendered. */
async function scrollToLatest() {
    await nextTick();
    if (scroller.value) scroller.value.scrollTop = scroller.value.scrollHeight;
    trackScroll();
}

/** Keep the return-to-latest action available while reading earlier messages. */
function trackScroll() {
    const pane = scroller.value;
    if (pane) atLatest.value = pane.scrollHeight - pane.clientHeight - pane.scrollTop < 80;
}

/** Match the visible viewport when a mobile keyboard changes the available height. */
function fitViewport() {
    const viewport = window.visualViewport;
    if (!viewport || !workspace.value) return;
    const follow = atLatest.value;
    workspace.value.style.setProperty('--visible-height', `${Math.floor(viewport.height)}px`);
    if (follow) void scrollToLatest();
}

/** Load the latest or next older page while preserving the reading position. */
async function loadHistory(older = false) {
    if (busy.value) return;
    busy.value = 'history';
    failed.value = '';
    const previousHeight = scroller.value?.scrollHeight ?? 0;
    const previousTop = scroller.value?.scrollTop ?? 0;
    try {
        const {data} = await axios.get(route('sales-assistant.history'), {
            ...requestConfig,
            params: older ? {before: before.value} : {},
        });
        turns.value = older ? [...data.turns, ...turns.value] : data.turns;
        before.value = data.before;
        ready.value = true;
        if (older) {
            await nextTick();
            if (scroller.value) scroller.value.scrollTop = scroller.value.scrollHeight - previousHeight + previousTop;
            trackScroll();
        } else {
            await scrollToLatest();
        }
    } catch (error) {
        showError(error, 'تاریخچه باز نشد. دوباره تلاش کنید.');
    } finally {
        busy.value = '';
    }
}

/** Reuse the turn key on retry so a lost response cannot create a duplicate answer. */
async function send(retry = null) {
    if (!props.canSend || !ready.value || expired.value || busy.value) return;
    const message = retry?.question ?? draft.value.trim();
    if (!message) return;
    const key = retry?.request_key ?? window.crypto.randomUUID();
    if (!retry) {
        turns.value.push({request_key: key, question: message, answer: null});
        draft.value = '';
    }
    busy.value = 'send';
    announcement.value = 'دستیار در حال آماده‌کردن پاسخ است.';
    failed.value = '';
    void scrollToLatest();
    try {
        const {data} = await axios.post(route('sales-assistant.send'), {message, request_key: key}, {
            ...requestConfig, timeout: props.sendTimeoutMs,
        });
        const position = turns.value.findIndex(turn => turn.request_key === key);
        if (position >= 0) turns.value.splice(position, 1, data);
        announcement.value = 'پاسخ دستیار در گفت‌وگو آماده است.';
        if (atLatest.value) await scrollToLatest();
    } catch (error) {
        announcement.value = '';
        showError(error, 'پاسخ آماده نشد. می‌توانید همین پیام را دوباره بفرستید.');
    } finally {
        busy.value = '';
    }
}

/** Copy an example into the composer so the customer can edit it before sending. */
function chooseExample(example) {
    draft.value = example;
    composer.value?.focus();
}

/** Clear the server-side conversation only after the customer confirms deletion. */
async function clearHistory() {
    if (busy.value) return;
    deleteDialog.value?.close();
    busy.value = 'clear';
    failed.value = '';
    try {
        await axios.delete(route('sales-assistant.clear'), requestConfig);
        turns.value = [];
        before.value = null;
        draft.value = '';
    } catch (error) {
        showError(error, 'حذف گفت‌وگو انجام نشد. دوباره تلاش کنید.');
    } finally {
        busy.value = '';
    }
}

/** Fetch the private transcript only after the browser mounts the page. */
function start() {
    fitViewport();
    window.visualViewport?.addEventListener('resize', fitViewport);
    void loadHistory();
}

/** Stop outstanding client requests when the customer leaves this page. */
function stop() {
    window.visualViewport?.removeEventListener('resize', fitViewport);
    requests.abort();
}

onMounted(start);
onBeforeUnmount(stop);
</script>

<template>
    <Head title="دستیار خرید جوانه سبز"/>
    <IndexLayout conversation>
        <main ref="workspace" class="assistant-page" dir="rtl">
            <aside class="guide">
                <Link :href="route('index')" class="guide-home">
                    <img src="/images/default/logo.png" width="36" height="36" alt="">
                    جوانه سبز
                </Link>
                <div class="guide-copy">
                    <div class="guide-mark" aria-hidden="true">
                        <SvgComponent name="comment" class="size-8"/>
                    </div>
                    <p class="guide-title">برای گیاه‌تون چه کمکی از دستمون برمیاد؟</p>
                    <p>برای شناخت علائم گیاه، انتخاب محصول و روش مصرف از دستیار کمک بگیرید.</p>
                </div>
                <Link :href="route('cart.show')" class="guide-cart">
                    <SvgComponent name="cart" class="size-5" aria-hidden="true"/>
                    سبد خرید
                    <span v-if="cartCount" class="cart-count">{{ number.format(cartCount) }}</span>
                </Link>
            </aside>

            <section class="chat" aria-labelledby="assistant-heading">
                <header class="chat-toolbar">
                    <Link :href="route('index')" class="icon-button mobile-action" aria-label="بازگشت به فروشگاه">
                        <SvgComponent name="arrow-left" class="size-4 rotate-180" aria-hidden="true"/>
                    </Link>
                    <span class="assistant-avatar toolbar-avatar" aria-hidden="true">
                        <SvgComponent name="comment" class="size-5"/>
                    </span>
                    <h1 id="assistant-heading">دستیار خرید <span>جوانه سبز</span></h1>
                    <Link :href="route('cart.show')" class="icon-button mobile-action cart-action"
                          :aria-label="cartCount ? 'سبد خرید، ' + number.format(cartCount) + ' کالا' : 'سبد خرید'">
                        <SvgComponent name="cart" class="size-5" aria-hidden="true"/>
                        <span v-if="cartCount" class="cart-count" aria-hidden="true">{{ number.format(cartCount) }}</span>
                    </Link>
                    <DarkLight class="chat-theme-toggle"/>
                    <button v-if="turns.length" type="button" class="icon-button delete-action" aria-label="حذف تاریخچه"
                            title="حذف تاریخچه" :disabled="!!busy || expired" @click="deleteDialog?.showModal()">
                        <SvgComponent name="delete" class="size-5" aria-hidden="true"/>
                    </button>
                </header>

                <div class="transcript-shell">
                    <div ref="scroller" class="transcript" tabindex="0" aria-label="پیام‌های گفت‌وگو" @scroll.passive="trackScroll">
                        <div class="messages">
                            <button v-if="before" type="button" class="quiet-action older" :disabled="!!busy" @click="loadHistory(true)">
                                {{ busy === 'history' ? 'در حال بارگیری…' : 'پیام‌های قدیمی‌تر' }}
                            </button>
                            <div v-if="!ready && !failed" class="welcome loading-state" role="status">
                                <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
                                در حال بارگیری گفت‌وگو…
                            </div>
                            <div v-if="ready && !turns.length" class="welcome">
                                <span class="assistant-avatar welcome-avatar" aria-hidden="true">
                                    <SvgComponent name="comment" class="size-8"/>
                                </span>
                                <h2>سلام! چطور می‌تونم کمک کنم؟</h2>
                                <p class="muted">از گیاه‌تون یا چیزی که دنبالش هستید بگید.</p>
                                <div v-if="canSend" class="examples" aria-label="پیشنهاد برای شروع گفتگو">
                                    <button v-for="example in examples" :key="example.label" type="button" :disabled="!!busy"
                                            @click="chooseExample(example.prompt)">
                                        <SvgComponent :name="example.icon" class="size-5" aria-hidden="true"/>
                                        <span>{{ example.label }}</span>
                                        <SvgComponent name="arrow-left" class="size-3 example-arrow" aria-hidden="true"/>
                                    </button>
                                </div>
                            </div>

                            <article v-for="turn in turns" :key="turn.request_key" class="turn">
                                <div class="bubble question">
                                    <span class="sr-only">شما</span>
                                    <p dir="auto">{{ turn.question }}</p>
                                </div>
                                <div class="assistant-message">
                                    <span class="assistant-avatar message-avatar" aria-hidden="true">
                                        <SvgComponent name="comment" class="size-4"/>
                                    </span>
                                    <div v-if="turn.answer" class="bubble answer">
                                        <span class="sr-only">دستیار خرید</span>
                                        <p dir="auto">{{ turn.answer }}</p>
                                        <ul v-if="turn.products.length" class="recommendations" aria-label="محصولات پیشنهادی">
                                            <li v-for="product in turn.products" :key="product.id" class="recommendation">
                                                <span class="product-icon" aria-hidden="true"><SvgComponent name="products" class="size-5"/></span>
                                                <div class="product-details">
                                                    <Link :href="product.url" class="product-name">{{ product.name }} {{ product.value }}</Link>
                                                    <span v-if="product.price !== null" class="price">{{ number.format(product.price) }} تومان</span>
                                                </div>
                                                <button v-if="product.available" class="primary add-button" type="button"
                                                        :aria-label="'افزودن ' + product.name + ' به سبد'"
                                                        :disabled="!auth.isAuthenticated || expired || !!auth.cartBusy['add-' + product.id]"
                                                        @click="auth.addToCart(product.id)">
                                                    {{ auth.cartBusy['add-' + product.id] ? 'در حال افزودن…' : 'افزودن به سبد' }}
                                                </button>
                                                <span v-else class="muted availability">فعلاً قابل خرید نیست</span>
                                            </li>
                                        </ul>
                                        <ul v-if="turn.sources.length" class="sources" aria-label="منابع">
                                            <li v-for="source in turn.sources" :key="source.url">
                                                <a :href="source.url" target="_blank" rel="noopener noreferrer" class="text-link">{{ source.title }}</a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div v-else class="bubble pending">
                                        <span v-if="turn === last && sending" class="typing">
                                            <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
                                            در حال آماده‌کردن پاسخ
                                        </span>
                                        <button v-else-if="turn === last && canSend && !expired" type="button" class="quiet-action"
                                                :disabled="!!busy" @click="send(turn)">ارسال دوبارهٔ همین پیام</button>
                                        <span v-else>پاسخی برای این پیام ثبت نشده است.</span>
                                    </div>
                                </div>
                            </article>
                        </div>
                    </div>
                    <button v-if="!atLatest && turns.length" type="button" class="quiet-action latest" @click="scrollToLatest">
                        آخرین پیام <span aria-hidden="true">↓</span>
                    </button>
                </div>

                <p class="sr-only" role="status">{{ announcement }}</p>

                <div class="chat-bottom">
                    <div v-if="failed" class="chat-feedback">
                        <p role="alert">{{ failed }}</p>
                        <p v-if="requestId" class="request-id">شناسهٔ پیگیری <bdi>{{ requestId }}</bdi></p>
                        <Link v-if="expired" :href="route('login')" class="quiet-action">ورود به حساب</Link>
                        <button v-else-if="!ready" type="button" class="quiet-action" @click="loadHistory()">بارگیری دوباره</button>
                    </div>
                    <form v-if="canSend && !expired" class="composer" @submit.prevent="send()">
                        <label class="sr-only" for="assistant-message">پیام شما</label>
                        <div class="compose-row">
                            <textarea id="assistant-message" ref="composer" v-model="draft" rows="1" maxlength="1800"
                                      dir="auto" placeholder="پیام‌تون رو بنویسید…" aria-describedby="chat-privacy"
                                      :readonly="!ready" required/>
                            <button class="primary send-button" type="submit" :disabled="!ready || !!busy || !draft.trim()">
                                <SvgComponent name="arrow-left" class="size-4" aria-hidden="true"/>
                                <span>ارسال</span>
                            </button>
                        </div>
                        <p id="chat-privacy" class="privacy">
                            گفتگو ذخیره و برای پاسخ به چابکان ارسال می‌شود. اطلاعات حساس وارد نکنید.
                            <Link :href="route('privacy-policy')" class="text-link">حریم خصوصی</Link>
                        </p>
                    </form>
                    <p v-else-if="!canSend" class="chat-feedback muted">ارسال پیام موقتاً غیرفعال است.</p>
                </div>
            </section>

            <dialog ref="deleteDialog" class="delete-dialog" aria-labelledby="delete-title" aria-describedby="delete-description">
                <h2 id="delete-title">حذف تاریخچهٔ گفت‌وگو</h2>
                <p id="delete-description">همهٔ پیام‌های این گفت‌وگو از حساب فروشگاه پاک می‌شوند.</p>
                <div class="dialog-actions">
                    <form method="dialog"><button class="quiet-action" autofocus>انصراف</button></form>
                    <button type="button" class="primary danger" @click="clearHistory">حذف تاریخچه</button>
                </div>
            </dialog>
        </main>
    </IndexLayout>
</template>

<style scoped>
.assistant-page {
    --chat-canvas: #f3f6ef;
    --chat-question: #e4efdb;
    --chat-accent: #1b6041;
    --chat-accent-hover: #144b32;
    display: grid;
    grid-template-columns: minmax(13rem, 17.5rem) minmax(0, 1fr);
    gap: clamp(.85rem, 2vw, 1.6rem);
    width: min(100%, 78rem);
    height: calc(var(--visible-height, 100dvh) - 3rem);
    min-height: 34rem;
    margin: 1.5rem auto;
    padding-inline: clamp(1rem, 3vw, 2rem);
}
.dark .assistant-page {
    color-scheme: dark;
    --chat-canvas: #18251e;
    --chat-question: #2a4333;
    --chat-accent: #277047;
    --chat-accent-hover: #21613d;
}
.guide {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1rem;
    padding: clamp(1rem, 2.5vw, 1.6rem);
    border-radius: 1.35rem;
    background: radial-gradient(ellipse at 92% 10%, #326b4d 0, transparent 56%), #193c2c;
    color: #f5faf1;
}
.guide-home, .guide-cart { display: flex; align-items: center; gap: .6rem; min-height: 44px; font-weight: 750; }
.guide-home { width: fit-content; }
.guide-home img { padding: .2rem; border-radius: .65rem; background: #f5faf1; object-fit: contain; }
.guide-copy { display: grid; gap: .85rem; color: #dcebdd; font-size: .9rem; line-height: 1.85; }
.guide-title { color: #fff; font-size: clamp(1.35rem, 2.3vw, 1.9rem); font-weight: 850; line-height: 1.55; }
.guide-mark {
    display: grid; place-items: center; width: 3.8rem; height: 3.8rem;
    border-radius: 1.2rem; background: #dcecc7; color: #20452e;
}
.guide-cart { padding: .55rem .75rem; border: 1px solid #759b82; border-radius: .85rem; }
.guide-cart:hover { background: #ffffff19; }
.guide :focus-visible { outline-color: #e0f0cb; }
.cart-count {
    display: inline-flex; align-items: center; justify-content: center; min-width: 1.3rem; height: 1.3rem;
    padding-inline: .2rem; margin-inline-start: auto; border-radius: 99px; background: #dcecc7;
    color: #173a28; font-size: .72rem; font-weight: 850;
}
.chat {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr) auto;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    border: 1px solid var(--store-line);
    border-radius: 1.35rem;
    background: var(--store-card);
    box-shadow: 0 16px 42px #203b2510;
}
.chat-toolbar {
    display: flex; align-items: center; gap: .65rem; min-width: 0;
    padding: .6rem clamp(.8rem, 2.5vw, 1.45rem); border-bottom: 1px solid var(--store-line);
}
.chat-toolbar h1 { flex: 1; min-width: 0; font-size: clamp(1rem, 1.6vw, 1.3rem); font-weight: 850; line-height: 1.5; }
.chat-theme-toggle { flex: none; }
.icon-button, .quiet-action {
    display: inline-flex; align-items: center; justify-content: center; gap: .4rem; min-height: 44px;
    padding: .3rem .7rem; border: 1px solid var(--store-line); border-radius: .7rem;
    background: var(--store-card); color: var(--store-ink); font-size: .84rem; font-weight: 750;
}
.icon-button { position: relative; flex: none; width: 44px; padding: 0; }
.icon-button:hover, .quiet-action:hover { border-color: var(--store-accent); color: var(--store-accent); }
.mobile-action { display: none; }
.transcript-shell { position: relative; min-height: 0; background: var(--chat-canvas); }
.transcript {
    height: 100%; overflow: auto; overscroll-behavior-y: contain; overflow-anchor: none;
    padding: clamp(.85rem, 2.8vw, 1.9rem); scrollbar-color: var(--store-line) transparent;
}
.transcript:focus-visible { outline-offset: -3px; }
.messages { display: flex; flex-direction: column; gap: clamp(.9rem, 2vw, 1.5rem); min-height: 100%; max-width: 51rem; margin-inline: auto; }
.welcome { display: grid; justify-items: center; gap: .6rem; width: 100%; margin: auto; padding-block: .3rem; text-align: center; }
.welcome h2 { font-size: clamp(1.25rem, 3vw, 1.85rem); font-weight: 850; line-height: 1.55; }
.muted, .privacy { color: var(--store-muted); }
.examples { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: .55rem; width: min(100%, 39rem); margin-block-start: .65rem; }
.examples button {
    display: flex; align-items: center; gap: .55rem; min-height: 54px; padding: .6rem .7rem;
    border: 1px solid var(--store-line); border-radius: .85rem; background: var(--store-card);
    color: var(--store-ink); text-align: start; font-size: .84rem; font-weight: 700;
}
.examples button:hover { border-color: var(--store-accent); }
.examples svg { flex: none; color: var(--store-accent); }
.example-arrow { margin-inline-start: auto; }
.assistant-avatar, .product-icon {
    display: grid; place-items: center; flex: none; width: 2.25rem; height: 2.25rem;
    border: 1px solid var(--store-line); border-radius: .75rem; background: var(--chat-question); color: var(--store-accent);
}
.welcome-avatar { width: 3.75rem; height: 3.75rem; margin-bottom: .3rem; border-radius: 1.2rem; }
.message-avatar { width: 1.9rem; height: 1.9rem; margin-top: .2rem; border-radius: .6rem; }
.turn { display: grid; gap: .7rem; min-width: 0; }
.bubble { min-width: 0; padding: .72rem .9rem; border-radius: 1rem; line-height: 1.9; overflow-wrap: anywhere; }
.bubble p { white-space: pre-wrap; }
.question { justify-self: end; max-width: min(87%, 36rem); border-end-end-radius: .25rem; background: var(--chat-question); }
.assistant-message { display: flex; align-items: flex-start; gap: .45rem; min-width: 0; }
.answer, .pending { max-width: min(100%, 42rem); border: 1px solid var(--store-line); border-start-start-radius: .25rem; background: var(--store-card); }
.pending { padding: .35rem .7rem; color: var(--store-muted); font-size: .84rem; }
.typing { display: flex; align-items: center; gap: .6rem; min-height: 2rem; }
.dots { display: inline-flex; gap: .23rem; color: var(--store-accent); }
.dots i { width: .3rem; height: .3rem; border-radius: 50%; background: currentColor; }
@media (prefers-reduced-motion: no-preference) {
    .dots i { animation: typing 1.2s ease-in-out infinite alternate; }
    .dots i:nth-child(2) { animation-delay: .18s; }
    .dots i:nth-child(3) { animation-delay: .36s; }
    @keyframes typing { 0%, 30% { opacity: .42; } 75%, 100% { opacity: 1; transform: translateY(-2px); } }
}
.recommendations { display: grid; gap: .55rem; margin-block-start: .8rem; }
.recommendation {
    display: flex; flex-wrap: wrap; align-items: center; gap: .45rem .65rem;
    padding: .55rem; border: 1px solid var(--store-line); border-radius: .75rem; background: var(--chat-canvas);
}
.product-details { display: grid; flex: 1 1 9rem; min-width: 0; }
.product-name { display: inline-flex; align-items: center; min-height: 44px; font-size: .91rem; font-weight: 800; line-height: 1.45; }
.product-name:hover { text-decoration: underline; }
.price { color: var(--store-accent); font-size: .82rem; font-weight: 800; }
.availability { font-size: .78rem; }
.sources { display: flex; flex-wrap: wrap; gap: .35rem .8rem; margin-block-start: .6rem; font-size: .8rem; }
.sources a { display: inline-flex; align-items: center; min-height: 44px; }
.older { align-self: center; }
.latest { position: absolute; inset-block-end: .7rem; inset-inline-end: .8rem; box-shadow: 0 3px 12px #112c2426; }
.chat-bottom { min-width: 0; border-top: 1px solid var(--store-line); }
.chat-feedback {
    padding: .55rem .8rem; background: var(--store-soft); color: var(--store-ink);
    font-size: .85rem; line-height: 1.65; overflow-wrap: anywhere;
}
.chat-feedback .quiet-action { margin-block-start: .25rem; }
.request-id { font-size: .72rem; }
.composer { display: grid; gap: .35rem; max-width: 54rem; margin-inline: auto; padding: .62rem clamp(.75rem, 2vw, 1.3rem); }
.compose-row {
    display: flex; align-items: end; gap: .4rem; padding: .3rem;
    border: 1px solid var(--store-line); border-radius: .9rem; background: var(--chat-canvas);
}
.compose-row:focus-within { border-color: var(--store-accent); box-shadow: 0 0 0 1px var(--store-accent); }
.compose-row textarea {
    flex: 1; width: 100%; min-width: 0; min-height: 44px; max-height: 6rem; padding: .55rem;
    border: 0; outline: none; background: transparent; color: var(--store-ink);
    resize: none; field-sizing: content; font-size: 1rem; line-height: 1.55; box-shadow: none;
}
.compose-row textarea:focus { outline: 0; box-shadow: none; }
.compose-row textarea::placeholder { color: var(--store-muted); }
.privacy { margin-inline: .15rem; font-size: .73rem; line-height: 1.6; }
.primary {
    display: inline-flex; align-items: center; justify-content: center; gap: .35rem; min-height: 44px;
    padding: .35rem .8rem; border-radius: .66rem; background: var(--chat-accent); color: #fff;
    font-size: .85rem; font-weight: 800; white-space: nowrap;
}
.primary:hover:not(:disabled) { background: var(--chat-accent-hover); }
button:disabled { opacity: .58; cursor: not-allowed; }
.text-link { color: var(--store-accent); text-decoration: underline; text-underline-offset: .18em; }
.delete-dialog {
    width: min(27rem, calc(100% - 2rem)); margin: auto; padding: 1.15rem; border: 1px solid var(--store-line);
    border-radius: 1rem; background: var(--store-card); color: var(--store-ink);
}
.delete-dialog::backdrop { background: #11251db3; }
.delete-dialog h2 { font-size: 1.15rem; font-weight: 850; }
.delete-dialog p { margin-block: .55rem 1rem; color: var(--store-muted); }
.dialog-actions { display: flex; flex-wrap: wrap; justify-content: end; gap: .5rem; }
.danger, .danger:hover:not(:disabled) { background: #983b37; }
@media (max-width: 767px) {
    .assistant-page {
        grid-template-columns: minmax(0, 1fr); gap: 0; height: var(--visible-height, 100dvh);
        min-height: min(16rem, var(--visible-height, 100dvh)); padding: 0; margin: 0;
    }
    .guide, .toolbar-avatar { display: none; }
    .chat { border: 0; border-radius: 0; box-shadow: none; }
    .mobile-action { display: inline-flex; }
    .chat-toolbar { gap: .35rem; padding: .38rem .55rem; padding-top: max(.38rem, env(safe-area-inset-top)); }
    .cart-action .cart-count { position: absolute; inset-block-start: -.2rem; inset-inline-end: -.1rem; }
    .examples { grid-template-columns: minmax(0, 1fr); max-width: 22rem; }
    .examples button { min-height: 46px; }
    .transcript { padding: .7rem .65rem; }
    .bubble { padding: .55rem .65rem; }
    .question { max-width: 90%; }
    .assistant-message { gap: .35rem; }
    .message-avatar { width: 1.6rem; height: 1.6rem; }
    .chat-bottom { padding-bottom: env(safe-area-inset-bottom); }
    .composer { padding: .45rem .6rem; }
    .recommendation .add-button { flex: 1 1 100%; }
}
@media (max-width: 400px) {
    .chat-toolbar h1 span { display: none; }
}
</style>
