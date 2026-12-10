<script setup>
import {Head, Link, usePage} from "@inertiajs/vue3";
import {computed} from "vue";
import DarkLight from "@/Pages/Components/Home/DarkLight.vue";

const props = defineProps({
    title: {type: String, required: true},
    step: {type: Number, default: null},
    hasAction: Boolean,
});

const page = usePage();
const logo = computed(() => page.props.site?.settings?.data?.icon || "/images/default/logo.png");
const steps = [
    {label: "سبد و نشانی", number: "۱"},
    {label: "بازبینی و پرداخت", number: "۲"},
    {label: "نتیجه پرداخت", number: "۳"},
];
</script>

<template>
    <Head :title="title"/>
    <div class="checkout-shell" :class="{'checkout-with-action': hasAction}">
        <header class="checkout-header">
            <Link :href="route('index')" class="checkout-brand">
                <img :src="logo" width="40" height="40" alt="">
                <strong>جوانه سبز</strong>
            </Link>
            <div class="checkout-header-actions">
                <Link :href="route('products.showAll')" class="checkout-text-link">فروشگاه</Link>
                <DarkLight/>
            </div>
        </header>

        <main class="checkout-main">
            <nav v-if="step" aria-label="مراحل خرید" class="checkout-progress">
                <ol>
                    <li v-for="(item, index) in steps" :key="item.number"
                        :aria-current="index + 1 === props.step ? 'step' : undefined">
                        <span class="step-number" aria-hidden="true">{{ item.number }}</span>
                        <span>{{ item.label }}</span>
                    </li>
                </ol>
            </nav>
            <h1>{{ title }}</h1>
            <slot/>
        </main>
    </div>
</template>

<style>
.checkout-shell {
    --store-ink: #172f21;
    --store-muted: #526357;
    --store-card: #fff;
    --store-line: #d7e3d3;
    --store-accent: #1c6040;
    --store-soft: #e9f1e4;
    --checkout-bg: #f5f6ef;
    --checkout-error: #963b2b;
    min-height: 100dvh;
    background: var(--checkout-bg);
    color: var(--store-ink);
}
.dark .checkout-shell {
    --store-ink: #edf4ec;
    --store-muted: #c1cdbf;
    --store-card: #202c24;
    --store-line: #3f5044;
    --store-accent: #a4d8ac;
    --store-soft: #2b3d2e;
    --checkout-bg: #142019;
    --checkout-error: #ffc0af;
}
.checkout-shell :focus-visible { outline: 2px solid var(--store-accent); outline-offset: 3px; }
.checkout-header, .checkout-main { width: min(100% - 1.5rem, 72rem); margin-inline: auto; }
.checkout-header { display: flex; align-items: center; justify-content: space-between; gap: .5rem; min-height: 4.2rem; border-bottom: 1px solid var(--store-line); }
.checkout-brand, .checkout-header-actions { display: flex; align-items: center; gap: .55rem; }
.checkout-brand img { object-fit: contain; }
.checkout-brand strong { font-weight: 900; }
.checkout-main { padding-block: .9rem 2rem; }
.checkout-main h1 { margin-block: .9rem .75rem; font-size: clamp(1.45rem, 4vw, 2.2rem); font-weight: 900; }
.checkout-progress ol { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .25rem; }
.checkout-progress li { display: flex; align-items: center; gap: .3rem; padding: .35rem .25rem; border-radius: .65rem; color: var(--store-muted); font-size: clamp(.67rem, 2.4vw, .87rem); line-height: 1.45; }
.checkout-progress li[aria-current="step"] { background: var(--store-soft); color: var(--store-accent); font-weight: 800; }
.checkout-progress .step-number { display: grid; place-items: center; flex: 0 0 1.3rem; height: 1.3rem; border: 1px solid var(--store-line); border-radius: 50%; }
.checkout-progress li[aria-current="step"] .step-number { background: #1c6040; color: #fff; border-color: #1c6040; }
.checkout-grid, .checkout-stack { display: grid; gap: .7rem; min-width: 0; align-items: start; }
.checkout-card { min-width: 0; padding: clamp(.75rem, 2.4vw, 1.35rem); border: 1px solid var(--store-line); border-radius: 1.05rem; background: var(--store-card); }
.checkout-card h2 { font-size: 1.06rem; font-weight: 900; }
.checkout-section-head { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: .15rem .6rem; margin-bottom: .35rem; }
.checkout-muted { color: var(--store-muted); font-size: .83rem; line-height: 1.7; }
.checkout-error { color: var(--checkout-error); font-size: .86rem; line-height: 1.7; }
.checkout-text-link { display: inline-flex; align-items: center; min-height: 2.75rem; gap: .35rem; color: var(--store-accent); font-size: .86rem; font-weight: 800; text-align: start; }
.checkout-text-link:hover { text-decoration: underline; text-underline-offset: .2em; }
.checkout-btn { display: inline-flex; align-items: center; justify-content: center; gap: .45rem; min-height: 2.85rem; padding: .55rem .8rem; border: 1px solid transparent; border-radius: .7rem; font-size: .87rem; font-weight: 800; line-height: 1.5; text-align: center; }
.checkout-primary { color: #fff; background: #1c6040; }
.checkout-primary:hover { background: #144a31; }
.checkout-secondary { border-color: var(--store-line); color: var(--store-accent); background: var(--store-card); }
.checkout-secondary:hover { background: var(--store-soft); }
.checkout-btn:disabled { cursor: default; opacity: .58; }
.checkout-totals { margin-top: .5rem; display: grid; gap: .45rem; }
.checkout-totals > div { display: flex; justify-content: space-between; gap: .5rem; font-size: .86rem; }
.checkout-totals dt { color: var(--store-muted); }
.checkout-totals dd { text-align: end; }
.checkout-amount { white-space: nowrap; font-weight: 900; }
.checkout-total { padding-top: .65rem; margin-top: .25rem; border-top: 1px solid var(--store-line); }
.checkout-total .checkout-amount { color: var(--store-accent); font-size: 1rem; }
.checkout-action { display: grid; margin-top: .75rem; gap: .35rem; }
.checkout-action-value { display: none; }
.checkout-form { display: grid; gap: .65rem; margin-top: .65rem; }
.checkout-form label { display: grid; min-width: 0; gap: .25rem; font-size: .84rem; font-weight: 700; }
.checkout-form input, .checkout-form select, .checkout-form textarea { width: 100%; min-width: 0; min-height: 2.75rem; border: 1px solid var(--store-line); border-radius: .6rem; background-color: var(--store-card); color: var(--store-ink); padding: .45rem .65rem; font-size: 1rem; }
.checkout-form select { background-position: left .5rem center; padding-inline-end: 1.75rem; }
.checkout-form textarea { resize: vertical; }
.checkout-form input[dir="ltr"] { text-align: start; }
.checkout-form fieldset { display: grid; gap: .65rem; min-width: 0; }
.checkout-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .5rem; }
.checkout-address { display: grid; gap: .2rem; margin-block: .3rem; line-height: 1.8; font-size: .88rem; font-style: normal; overflow-wrap: anywhere; }
.checkout-address strong { font-weight: 800; }
.checkout-empty { display: grid; justify-items: center; gap: .65rem; text-align: center; padding: clamp(1.5rem, 6vw, 3rem); }
.checkout-empty .state-icon { display: grid; place-items: center; width: 3rem; height: 3rem; border-radius: 1rem; color: var(--store-accent); background: var(--store-soft); }
.checkout-notice { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .5rem; padding: .4rem .8rem; border-radius: .75rem; background: var(--store-soft); color: var(--store-ink); font-size: .87rem; }
@media (max-width: 767px) {
    .checkout-with-action .checkout-main { padding-bottom: calc(6rem + env(safe-area-inset-bottom)); }
    .checkout-action { position: fixed; z-index: 20; bottom: 0; inset-inline: 0; margin: 0; padding: .55rem .75rem calc(.55rem + env(safe-area-inset-bottom)); display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: .55rem; background: var(--store-card); border-top: 1px solid var(--store-line); box-shadow: 0 -3px 20px #142a1918; }
    .checkout-action-value { display: grid; gap: .1rem; min-width: 0; }
    .checkout-action-value span { color: var(--store-muted); font-size: .7rem; }
    .checkout-action-value strong { font-size: clamp(.78rem, 3.75vw, 1rem); }
    .checkout-action .checkout-btn { padding-inline: .4rem; font-size: .8rem; }
}
@media (min-width: 768px) {
    .checkout-grid { grid-template-columns: minmax(0, 1.5fr) minmax(17rem, 1fr); gap: 1rem; }
    .checkout-stack { gap: 1rem; }
    .checkout-progress ol { max-width: 36rem; gap: .5rem; }
    .checkout-progress li { padding: .45rem .65rem; gap: .5rem; }
    .checkout-summary { position: sticky; top: 1rem; }
}
</style>
