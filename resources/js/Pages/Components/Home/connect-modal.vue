<script setup>
import axios from "axios";
import {usePage} from "@inertiajs/vue3";
import {computed, nextTick, onBeforeUnmount, onMounted, reactive, ref} from "vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import {connectUsModalVisibility} from "@/Pages/Components/Helper/Helper.js";

const page = usePage();
const storePhone = computed(() => page.props.site?.settings?.data?.phone);
const dialog = ref(null);
const form = reactive({name: '', phone: '', text: ''});
const errors = ref({});
const notice = ref('');
const draft = ref(null);
const step = ref('edit');
const sending = ref(false);
const textLimit = 500;
const number = new Intl.NumberFormat('fa-IR');
let pointerOnBackdrop = false;

onMounted(() => dialog.value?.showModal());
onBeforeUnmount(() => dialog.value?.close());

function normalizePhone(phone) {
    const digits = '۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩';
    return phone.replace(/[۰-۹٠-٩]/g, digit => String(digits.indexOf(digit) % 10))
        .replace(/[\s()-]/g, '')
        .replace(/^(?:\+98|0098)(?=9)/, '0');
}

function close() {
    if (sending.value) return;
    dialog.value?.close();
    connectUsModalVisibility.value = false;
}

function focusAfterRender(selector) {
    nextTick(() => dialog.value?.querySelector(selector)?.focus());
}

function reviewMessage() {
    notice.value = '';
    errors.value = {};
    const message = {name: form.name.trim(), phone: normalizePhone(form.phone), text: form.text.trim()};

    if (!message.name) errors.value.name = 'نام و نام خانوادگی را وارد کنید.';
    else if (message.name.length > 255) errors.value.name = 'نام باید حداکثر ۲۵۵ نویسه باشد.';
    if (!/^09[0-9]{9}$/.test(message.phone)) errors.value.phone = 'یک شمارهٔ همراه معتبر، مثل ۰۹۱۲۳۴۵۶۷۸۹، وارد کنید.';
    if (!message.text) errors.value.text = 'متن پیام را وارد کنید.';
    else if (message.text.length > textLimit) errors.value.text = 'متن پیام باید حداکثر ۵۰۰ نویسه باشد.';

    if (Object.keys(errors.value).length) {
        focusAfterRender('[aria-invalid="true"]');
        return;
    }

    draft.value = message;
    step.value = 'review';
    focusAfterRender('#contact-step-title');
}

function editMessage() {
    notice.value = '';
    step.value = 'edit';
    focusAfterRender('#contact-step-title');
}

async function sendMessage() {
    if (sending.value) return;
    notice.value = '';
    sending.value = true;

    try {
        await axios.post(route('textToAdmin'), draft.value, {timeout: 15000});
        step.value = 'sent';
        focusAfterRender('#contact-step-title');
    } catch (error) {
        const response = error.response;
        if (response?.status === 422) {
            editMessage();
            errors.value = Object.fromEntries(
                Object.entries(response.data.errors ?? {}).map(([field, messages]) => [field, messages[0]]),
            );
            notice.value = 'اطلاعات مشخص‌شده را بررسی کنید.';
            focusAfterRender('[aria-invalid="true"]');
        } else {
            notice.value = 'ارسال پیام تأیید نشد. کمی بعد دوباره تلاش کنید.';
        }
    } finally {
        sending.value = false;
    }
}
</script>

<template>
    <dialog ref="dialog" class="contact-dialog" aria-labelledby="store-contact-title"
            @cancel.prevent="close"
            @pointerdown="pointerOnBackdrop = $event.target === $event.currentTarget"
            @click.self="pointerOnBackdrop && close()">
        <div class="contact-frame">
            <aside class="contact-intro">
                <div class="contact-symbol">
                    <SvgComponent name="mail" class="size-6" aria-hidden="true"/>
                </div>
                <h2 id="store-contact-title">تماس با ما</h2>
                <p>برای سؤال دربارهٔ محصولات یا پیگیری سفارش، به فروشگاه پیام بدهید.</p>
                <a v-if="storePhone" :href="'tel:' + storePhone" class="contact-phone">
                    <SvgComponent name="tell" class="size-4 shrink-0" aria-hidden="true"/>
                    <bdi dir="ltr">{{ storePhone }}</bdi>
                </a>
            </aside>

            <div class="contact-content" :aria-busy="sending">
                <div class="contact-heading">
                    <h3 id="contact-step-title" tabindex="-1">
                        {{ step === 'edit' ? 'پیام شما' : step === 'review' ? 'بازبینی پیام' : 'پیام ارسال شد' }}
                    </h3>
                    <button type="button" class="contact-close" aria-label="بستن پنجره" :disabled="sending" autofocus @click="close">
                        <SvgComponent name="close" class="size-5" aria-hidden="true"/>
                    </button>
                </div>

                <p v-if="notice" class="contact-error" role="alert">{{ notice }}</p>

                <form v-if="step === 'edit'" class="contact-form" novalidate @submit.prevent="reviewMessage">
                    <div class="contact-field">
                        <label for="contact-name">نام و نام خانوادگی</label>
                        <input id="contact-name" v-model="form.name" name="name" autocomplete="name" maxlength="255" required
                               :aria-invalid="Boolean(errors.name)" :aria-describedby="errors.name ? 'contact-name-error' : undefined"
                               @input="delete errors.name">
                        <p v-if="errors.name" id="contact-name-error" class="field-error">{{ errors.name }}</p>
                    </div>
                    <div class="contact-field">
                        <label for="contact-phone">شمارهٔ همراه</label>
                        <input id="contact-phone" v-model="form.phone" name="phone" type="tel" inputmode="tel"
                               autocomplete="tel" maxlength="24" dir="ltr" placeholder="۰۹۱۲۳۴۵۶۷۸۹" required
                               :aria-invalid="Boolean(errors.phone)" :aria-describedby="errors.phone ? 'contact-phone-error' : undefined"
                               @input="delete errors.phone">
                        <p v-if="errors.phone" id="contact-phone-error" class="field-error">{{ errors.phone }}</p>
                    </div>
                    <div class="contact-field">
                        <div class="contact-label-row">
                            <label for="contact-text">متن پیام</label>
                            <span id="contact-text-count">{{ number.format(form.text.length) }} از {{ number.format(textLimit) }}</span>
                        </div>
                        <textarea id="contact-text" v-model="form.text" name="text" rows="4" :maxlength="textLimit" required
                                  :aria-invalid="Boolean(errors.text)"
                                  :aria-describedby="errors.text ? 'contact-text-error contact-text-count' : 'contact-text-count'"
                                  @input="delete errors.text"/>
                        <p v-if="errors.text" id="contact-text-error" class="field-error">{{ errors.text }}</p>
                    </div>
                    <div class="contact-actions">
                        <button type="submit" class="contact-primary">
                            بازبینی پیام
                            <SvgComponent name="arrow-left" class="size-4" aria-hidden="true"/>
                        </button>
                    </div>
                </form>

                <template v-else-if="step === 'review'">
                    <dl class="contact-review">
                        <div><dt>نام و نام خانوادگی</dt><dd>{{ draft.name }}</dd></div>
                        <div><dt>شمارهٔ همراه</dt><dd><bdi dir="ltr">{{ draft.phone }}</bdi></dd></div>
                        <div class="review-message"><dt>متن پیام</dt><dd>{{ draft.text }}</dd></div>
                    </dl>
                    <div class="contact-actions">
                        <button type="button" class="contact-secondary" :disabled="sending" @click="editMessage">ویرایش پیام</button>
                        <button type="button" class="contact-primary" :disabled="sending" @click="sendMessage">
                            {{ sending ? 'در حال ارسال…' : 'ارسال پیام' }}
                            <SvgComponent :name="sending ? 'spinner' : 'arrow-left'" class="size-4" aria-hidden="true"/>
                        </button>
                    </div>
                </template>

                <div v-else class="contact-success">
                    <SvgComponent name="tick" class="size-9" aria-hidden="true"/>
                    <p role="status">پیام شما به فروشگاه رسید.</p>
                    <button type="button" class="contact-primary" @click="close">بستن</button>
                </div>
            </div>
        </div>
    </dialog>
</template>

<style scoped>
:global(body:has(.contact-dialog[open])) { overflow: hidden; }

.contact-dialog {
    width: min(45rem, calc(100% - 2rem));
    max-width: none;
    max-height: calc(100dvh - 2rem);
    margin: auto;
    overflow: auto;
    padding: 0;
    border: 1px solid var(--store-line);
    border-radius: 1.2rem;
    background: var(--store-card);
    color: var(--store-ink);
    box-shadow: 0 24px 80px #10271e55;
}
.contact-dialog::backdrop { background: #10251caa; }
.contact-frame { display: grid; grid-template-columns: minmax(0, .75fr) minmax(0, 1.25fr); gap: 0; }
.contact-intro { padding: clamp(1.1rem, 3vw, 2rem); background: #12392b; color: #fbfcf4; }
.contact-symbol { display: grid; width: 3.1rem; height: 3.1rem; place-items: center; margin-bottom: .95rem; border-radius: .8rem; background: #e4efae; color: #183c2d; }
.contact-intro h2 { font-size: clamp(1.5rem, 3vw, 2.25rem); font-weight: 900; line-height: 1.28; }
.contact-intro p { margin-top: .55rem; color: #e0ead8; font-size: .88rem; line-height: 1.85; }
.contact-phone { display: inline-flex; min-height: 2.65rem; align-items: center; gap: .45rem; margin-top: .8rem; border: 1px solid #ffffff50; border-radius: .65rem; padding-inline: .65rem; font-size: .86rem; font-weight: 700; }
.contact-phone:hover { background: #ffffff19; }
.contact-phone:focus-visible { outline-color: #e4efae; }
.contact-frame bdi, .contact-field input[dir="ltr"] { direction: ltr; }

.contact-content { min-width: 0; padding: clamp(.85rem, 3vw, 1.75rem); }
.contact-heading, .contact-label-row { display: flex; align-items: center; justify-content: space-between; gap: .5rem; }
.contact-heading { margin-bottom: .85rem; }
.contact-heading h3 { font-weight: 900; font-size: 1.1rem; }
.contact-heading h3:focus { outline: none; }
.contact-close { display: grid; width: 2.75rem; height: 2.75rem; flex-shrink: 0; place-items: center; border: 1px solid var(--store-line); border-radius: .7rem; }
.contact-close:hover { background: var(--store-soft); }
.contact-form, .contact-field { display: grid; gap: .35rem; }
.contact-form { gap: .8rem; }
.contact-field label { font-size: .88rem; font-weight: 800; }
.contact-label-row span { color: var(--store-muted); font-size: .76rem; }
.contact-field input, .contact-field textarea { width: 100%; min-height: 2.75rem; padding: .55rem .65rem; border: 1px solid var(--store-line); border-radius: .65rem; background: var(--store-card); color: var(--store-ink); font-size: .9rem; }
.contact-field input::placeholder { color: var(--store-muted); }
.contact-field textarea { resize: vertical; }
.contact-field input:focus, .contact-field textarea:focus { border-color: var(--store-accent); outline: 1px solid var(--store-accent); outline-offset: 0; box-shadow: none; }
.contact-field [aria-invalid="true"] { border-color: #b94a4b; }
.field-error, .contact-error { color: #9c2c39; font-size: .82rem; }
:global(.dark .contact-dialog .field-error), :global(.dark .contact-dialog .contact-error) { color: #ffb8bc; }
.contact-error { margin-bottom: .65rem; }

.contact-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: .5rem; margin-top: .2rem; }
.contact-primary, .contact-secondary { display: inline-flex; min-height: 2.75rem; align-items: center; justify-content: center; gap: .45rem; padding-inline: .8rem; border: 1px solid transparent; border-radius: .65rem; font-size: .85rem; font-weight: 800; }
.contact-primary { background: #1a4d36; color: white; }
.contact-primary:hover { background: #2a6147; }
.contact-secondary { border-color: var(--store-line); color: var(--store-accent); }
.contact-secondary:hover { background: var(--store-soft); }
.contact-dialog button:disabled { opacity: .6; cursor: wait; }
.contact-review { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .7rem; margin-bottom: .85rem; padding: .75rem; border: 1px solid var(--store-line); border-radius: .65rem; background: var(--store-soft); }
.contact-review dt { color: var(--store-muted); font-size: .76rem; }
.contact-review dd { margin-top: .15rem; overflow-wrap: anywhere; }
.review-message { grid-column: 1 / -1; }
.review-message dd { white-space: pre-wrap; }
.contact-success { display: grid; justify-items: start; gap: .65rem; color: var(--store-accent); }
.contact-success p { color: var(--store-ink); }

@media (max-width: 640px) {
    .contact-dialog { width: 100%; max-height: calc(100dvh - .5rem); margin: auto auto 0; border-radius: 1.15rem 1.15rem 0 0; }
    .contact-frame { grid-template-columns: minmax(0, 1fr); }
    .contact-intro { padding: .9rem 1rem; }
    .contact-symbol { display: none; }
    .contact-intro p { margin-top: .25rem; }
    .contact-phone { margin-top: .45rem; }
    .contact-content { padding-bottom: max(.85rem, env(safe-area-inset-bottom)); }
}
</style>
