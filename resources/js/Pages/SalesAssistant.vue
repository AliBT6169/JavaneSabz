<script setup>
import axios from 'axios';
import {Head, Link} from '@inertiajs/vue3';
import {computed, nextTick, onBeforeUnmount, onMounted, ref} from 'vue';
import IndexLayout from '@/Pages/IndexLyout.vue';
import {useAuthStore} from '@/Pages/Components/Helper/authStore.js';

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
const scroller = ref(null);
const composer = ref(null);
const requests = new AbortController();
const last = computed(() => turns.value.at(-1));
const sending = computed(() => busy.value === 'send');
const number = new Intl.NumberFormat('fa-IR');
const examples = [
    'برگ‌های گیاه آپارتمانی‌ام زرد شده‌اند. چه چیزهایی را بررسی کنم؟',
    'برای انتخاب خاک مناسب گلدان راهنمایی می‌خواهم.',
    'برای انتخاب کود مناسب گیاهان آپارتمانی چه اطلاعاتی لازم است؟',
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
    failed.value = '';
    void scrollToLatest();
    try {
        const {data} = await axios.post(route('sales-assistant.send'), {message, request_key: key}, {
            ...requestConfig, timeout: props.sendTimeoutMs,
        });
        const position = turns.value.findIndex(turn => turn.request_key === key);
        if (position >= 0) turns.value.splice(position, 1, data);
        await scrollToLatest();
    } catch (error) {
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
    if (busy.value || !window.confirm('تمام پیام‌های این گفت‌وگو از حساب فروشگاه حذف شوند؟')) return;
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
    void loadHistory();
}

/** Stop outstanding client requests when the customer leaves this page. */
function stop() {
    requests.abort();
}

onMounted(start);
onBeforeUnmount(stop);
</script>

<template>
    <Head title="دستیار خرید جوانه سبز"/>
    <IndexLayout>
        <main class="assistant-page" dir="rtl">
            <aside class="assistant-intro">
                <h1>دستیار خرید جوانه سبز</h1>
                <p>دربارهٔ گیاه، شرایط نگهداری یا محصولی که لازم دارید بپرسید.</p>
                <div v-if="canSend && !turns.length && ready" class="examples">
                    <button v-for="example in examples" :key="example" type="button" @click="chooseExample(example)">
                        {{ example }}
                    </button>
                </div>
                <Link :href="route('cart.show')" class="text-link">مشاهدهٔ سبد خرید</Link>
            </aside>

            <section class="assistant-chat" aria-label="گفت‌وگو با دستیار">
                <div class="chat-toolbar">
                    <h2>گفت‌وگو</h2>
                    <button v-if="turns.length" type="button" class="text-link" :disabled="!!busy || expired" @click="clearHistory">
                        حذف تاریخچه
                    </button>
                </div>
                <div ref="scroller" class="transcript" tabindex="0" role="log" aria-label="پیام‌های گفت‌وگو">
                    <button v-if="before" type="button" class="text-link" :disabled="!!busy" @click="loadHistory(true)">
                        پیام‌های قدیمی‌تر
                    </button>
                    <p v-if="!ready && busy === 'history'" class="muted" role="status">در حال بارگیری گفت‌وگو…</p>
                    <p v-if="ready && !turns.length" class="muted empty">پیامی در این گفت‌وگو ثبت نشده است.</p>
                    <article v-for="turn in turns" :key="turn.request_key" class="turn">
                        <div class="bubble question">
                            <strong>شما</strong>
                            <p>{{ turn.question }}</p>
                        </div>
                        <div v-if="turn.answer" class="bubble answer">
                            <strong>دستیار خرید</strong>
                            <p>{{ turn.answer }}</p>
                            <ul v-if="turn.products.length" class="recommendations">
                                <li v-for="product in turn.products" :key="product.id" class="recommendation">
                                    <Link :href="product.url" class="text-link">{{ product.name }} {{ product.value }}</Link>
                                    <span v-if="product.price !== null" class="muted">{{ number.format(product.price) }} تومان</span>
                                    <button v-if="product.available" class="primary" type="button"
                                            :disabled="!auth.isAuthenticated || expired || !!auth.cartBusy[`add-${product.id}`]"
                                            @click="auth.addToCart(product.id)">
                                        {{ auth.cartBusy[`add-${product.id}`] ? 'در حال افزودن…' : 'افزودن به سبد' }}
                                    </button>
                                    <span v-else class="muted">فعلاً قابل خرید نیست</span>
                                </li>
                            </ul>
                            <ul v-if="turn.sources.length" class="sources" aria-label="منابع">
                                <li v-for="source in turn.sources" :key="source.url">
                                    <a :href="source.url" target="_blank" rel="noopener noreferrer" class="text-link">{{ source.title }}</a>
                                </li>
                            </ul>
                        </div>
                        <p v-else-if="turn === last && sending" class="muted" role="status">در حال آماده‌کردن پاسخ…</p>
                        <button v-else-if="turn === last && canSend && !expired" type="button" class="text-link"
                                :disabled="!!busy" @click="send(turn)">ارسال دوبارهٔ همین پیام</button>
                        <p v-else class="muted">پاسخی برای این پیام ثبت نشده است.</p>
                    </article>
                </div>
                <div v-if="failed" class="chat-feedback">
                    <p role="alert">{{ failed }}</p>
                    <p v-if="requestId" class="muted text-xs">شناسهٔ پیگیری <bdi>{{ requestId }}</bdi></p>
                    <Link v-if="expired" :href="route('login')" class="text-link">ورود به حساب</Link>
                    <button v-else-if="!ready" type="button" class="text-link" @click="loadHistory()">بارگیری دوباره</button>
                </div>
                <form v-if="canSend && !expired" class="composer" @submit.prevent="send()">
                    <label for="assistant-message">پیام شما</label>
                    <div class="compose-row">
                        <textarea id="assistant-message" ref="composer" v-model="draft" rows="2" maxlength="1800"
                                  placeholder="مثلاً نام گیاه و علائمی که دیده‌اید" :disabled="!ready || !!busy" required/>
                        <button class="primary" type="submit" :disabled="!ready || !!busy || !draft.trim()">ارسال</button>
                    </div>
                    <p class="muted">
                        گفت‌وگو در حساب شما ذخیره می‌شود و متن لازم برای پاسخ‌گویی به چابکان ارسال می‌شود.
                        اطلاعات شخصی یا رمز وارد نکنید.
                        <Link :href="route('privacy-policy')" class="text-link">حریم خصوصی</Link>
                    </p>
                </form>
                <p v-else-if="!canSend" class="chat-feedback muted">ارسال پیام موقتاً غیرفعال است.</p>
            </section>
        </main>
    </IndexLayout>
</template>

<style scoped>
.assistant-page { display:grid; grid-template-columns: minmax(13rem, 1fr) minmax(0, 3fr); align-items:start; gap:clamp(1rem, 3vw, 2rem); width:min(100%, 70rem); }
.assistant-intro { display:grid; gap:1rem; padding:1rem .25rem; }
.assistant-intro h1 { font-size:clamp(1.35rem, 2.8vw, 2rem); font-weight:900; line-height:1.55; }
.assistant-intro p, .muted { color:var(--store-muted); }
.examples, .turn { display:grid; gap:.65rem; }
.examples button { padding:.65rem .8rem; border:1px solid var(--store-line); border-radius:.75rem; background:var(--store-card); text-align:start; font-size:.85rem; }
.examples button:hover { border-color:var(--store-accent); }
.assistant-chat { min-width:0; border:1px solid var(--store-line); border-radius:1rem; background:var(--store-card); }
.chat-toolbar { display:flex; align-items:center; justify-content:space-between; gap:.65rem; padding:.75rem 1rem; border-bottom:1px solid var(--store-line); }
.chat-toolbar h2, .composer label { font-weight:800; }
.transcript { display:flex; flex-direction:column; gap:1rem; height:clamp(15rem, 47dvh, 32rem); overflow:auto; padding:1rem; overflow-anchor:none; }
.empty { margin:auto; }
.bubble { max-width:min(100%, 40rem); padding:.75rem .9rem; border-radius:.85rem; line-height:1.9; overflow-wrap:anywhere; }
.bubble strong { font-size:.8rem; }
.bubble p { white-space:pre-wrap; }
.question { justify-self:start; background:var(--store-soft); }
.answer { justify-self:end; border:1px solid var(--store-line); }
.recommendations { display:grid; gap:.5rem; margin-top:.65rem; }
.recommendation { display:flex; flex-wrap:wrap; align-items:center; gap:.45rem .8rem; padding:.55rem .65rem; border-radius:.6rem; background:var(--store-soft); font-size:.85rem; }
.recommendation .primary { margin-inline-start:auto; }
.sources { margin-top:.65rem; font-size:.8rem; }
.chat-feedback, .composer { padding:.75rem 1rem; border-top:1px solid var(--store-line); }
.composer { display:grid; gap:.55rem; }
.compose-row { display:flex; gap:.5rem; align-items:stretch; }
.compose-row textarea { width:100%; min-width:0; min-height:3rem; padding:.55rem; border:1px solid var(--store-line); border-radius:.65rem; background:var(--store-card); color:var(--store-ink); resize:vertical; }
.composer p { font-size:.8rem; line-height:1.8; }
.primary { min-height:2.6rem; padding:.35rem .85rem; border-radius:.65rem; background:#1c6040; color:white; font-weight:750; }
.primary:disabled, .text-link:disabled { opacity:.55; cursor:not-allowed; }
.text-link { width:fit-content; color:var(--store-accent); text-decoration:underline; text-underline-offset:.2em; }
@media (max-width: 720px) {
    .assistant-page { grid-template-columns:minmax(0, 1fr); gap:.5rem; }
    .assistant-intro { padding:.25rem; gap:.65rem; }
    .transcript { height:clamp(13rem, 42dvh, 25rem); }
}
</style>
