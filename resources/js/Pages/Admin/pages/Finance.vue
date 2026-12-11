<script setup>
import {reactive} from 'vue';
import {Link, router} from '@inertiajs/vue3';
import axios from 'axios';
import {useToast} from 'vue-toastification';
import Layout from '@/Pages/Admin/Components/Layout.vue';
import {errorMessage} from '@/Pages/Components/Helper/requestError.js';
defineProps({refunds: Object, attempts: Object, pendingZibal: Object});
const forms = reactive({});
function form(key) { return forms[key] ||= {reference: '', confirmed: false, busy: false}; }
async function submit(kind, record) {
    const state = form(`${kind}-${record.id}`);
    if (state.busy || !state.confirmed) return;
    state.busy = true;
    try {
        await axios.post(route(kind === 'refund' ? 'admin.finance.refund' : 'admin.finance.resolve', record.id), {
            reference: state.reference, confirmed: state.confirmed,
            resolution: record.status === 3 ? 'refunded' : 'not_charged',
        });
        useToast().success('نتیجه رسیدگی ثبت شد.');
        router.reload();
    } catch (error) { useToast().error(errorMessage(error)); }
    finally { state.busy = false; }
}
</script>
<template>
    <Layout>
        <main class="p-5 space-y-8">
            <h1 class="text-xl font-bold">پیگیری مالی</h1>
            <p>این فرم فقط نتیجه بررسی و انتقال وجه انجام‌شده را ثبت می‌کند. ابتدا گردش واقعی درگاه یا بانک را تطبیق دهید و سپس شناسه رسید را وارد کنید. ثبت فرم، انتقال وجه بانکی انجام نمی‌دهد.</p>
            <section class="space-y-4">
                <h2 class="font-bold">بازپرداخت سفارش</h2>
                <form v-for="item in refunds.data" :key="item.id" @submit.prevent="submit('refund', item)" class="p-4 border rounded space-y-3">
                    <p>سفارش {{ item.code }} — مبلغ {{ Number(item.refund_amount).toLocaleString('fa-IR') }} تومان</p>
                    <input v-model="form(`refund-${item.id}`).reference" required minlength="3" maxlength="100" placeholder="شناسه رسید بانکی" class="text-black"/>
                    <label class="block"><input type="checkbox" v-model="form(`refund-${item.id}`).confirmed" required/> بازپرداخت انجام شده و رسید آن بررسی شده است.</label>
                    <button :disabled="form(`refund-${item.id}`).busy" class="px-4 py-2 bg-green-700 text-white rounded">ثبت انجام بازپرداخت</button>
                </form>
                <nav class="flex gap-5"><Link v-if="refunds.prev_page_url" :href="refunds.prev_page_url">قبلی</Link><Link v-if="refunds.next_page_url" :href="refunds.next_page_url">بعدی</Link></nav>
            </section>
            <section class="space-y-4">
                <h2 class="font-bold">پرداخت‌های نیازمند تطبیق</h2>
                <form v-for="item in attempts.data" :key="item.id" @submit.prevent="submit('attempt', item)" class="p-4 border rounded space-y-3">
                    <p>تراکنش {{ item.id }} — سفارش {{ item.order_id }} — {{ Number(item.amount_rial).toLocaleString('fa-IR') }} ریال</p>
                    <p>{{ item.status === 3 ? 'پرداخت دریافت‌شده باید پس از بررسی به پرداخت‌کننده مسترد شود.' : 'فقط پس از تأیید عدم برداشت وجه در پنل درگاه، این تلاش را ببندید.' }}</p>
                    <input v-model="form(`attempt-${item.id}`).reference" required minlength="3" maxlength="100" placeholder="شناسه رسید یا پیگیری درگاه" class="text-black"/>
                    <label class="block"><input type="checkbox" v-model="form(`attempt-${item.id}`).confirmed" required/> نتیجه واقعی بررسی شده است.</label>
                    <button :disabled="form(`attempt-${item.id}`).busy" class="px-4 py-2 bg-green-700 text-white rounded">ثبت نتیجه رسیدگی</button>
                </form>
                <nav class="flex gap-5"><Link v-if="attempts.prev_page_url" :href="attempts.prev_page_url">قبلی</Link><Link v-if="attempts.next_page_url" :href="attempts.next_page_url">بعدی</Link></nav>
            </section>
            <section v-if="pendingZibal.data.length" class="space-y-4">
                <h2 class="font-bold">پرداخت‌های معلق زیبال</h2>
                <p>سامانه وضعیت این پرداخت‌ها را دوباره از زیبال استعلام می‌کند. برای پیگیری در پنل زیبال از شناسه پیگیری استفاده کنید.</p>
                <ul class="space-y-2">
                    <li v-for="item in pendingZibal.data" :key="item.id">
                        تراکنش {{ item.id }} — سفارش {{ item.order_id }} — شناسه پیگیری زیبال <bdi>{{ item.track_id }}</bdi>
                    </li>
                </ul>
                <nav class="flex gap-5"><Link v-if="pendingZibal.prev_page_url" :href="pendingZibal.prev_page_url">قبلی</Link><Link v-if="pendingZibal.next_page_url" :href="pendingZibal.next_page_url">بعدی</Link></nav>
            </section>
        </main>
    </Layout>
</template>
