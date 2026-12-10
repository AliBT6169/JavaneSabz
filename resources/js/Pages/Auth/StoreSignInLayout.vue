<script setup>
import {Head, Link} from "@inertiajs/vue3";
import SvgComponent from "@/Pages/Components/svg-component.vue";

defineProps({
    title: {type: String, required: true},
    description: {type: String, required: true},
    icon: {type: String, default: 'person'},
});
</script>

<template>
    <Head :title="title"/>
    <main class="signin-page" aria-labelledby="signin-title">
        <div class="signin-shell">
            <div class="signin-toolbar">
                <span class="signin-brand">جوانه سبز</span>
                <Link :href="route('index')" class="signin-back">
                    بازگشت به فروشگاه
                    <SvgComponent name="arrow-left" aria-hidden="true"/>
                </Link>
            </div>

            <section class="signin-panel">
                <header class="signin-heading">
                    <span class="signin-mark" aria-hidden="true">
                        <SvgComponent :name="icon"/>
                    </span>
                    <h1 id="signin-title">{{ title }}</h1>
                    <p>{{ description }}</p>
                </header>

                <div class="signin-content">
                    <slot/>
                </div>
            </section>

            <nav class="signin-footer" aria-label="حریم خصوصی و شرایط استفاده">
                <Link :href="route('privacy-policy')">حریم خصوصی و امنیت</Link>
                <Link :href="route('terms-conditions')">شرایط و خدمات</Link>
            </nav>
        </div>
    </main>
</template>

<style scoped>
.signin-page {
    --signin-card: #fff;
    --signin-input: #f7f9f6;
    --signin-line: #d7e2d7;
    --signin-ink: #172f25;
    --signin-muted: #526357;
    --signin-accent: #1c6040;
    --signin-soft: #eaf2e4;
    --signin-error: #a12538;
    --signin-shadow: #15352515;
    --signin-background: #f4f6ef;
    --signin-glow: #dfece0;
    display: grid;
    min-height: 100dvh;
    align-items: safe center;
    justify-items: center;
    padding: clamp(1rem, 5vw, 3rem);
    background:
        radial-gradient(ellipse at 82% 0%, var(--signin-glow), transparent 58%),
        var(--signin-background);
    color: var(--signin-ink);
}

:global(.dark .signin-page) {
    --signin-card: #202f27;
    --signin-input: #26382e;
    --signin-line: #405748;
    --signin-ink: #edf4ec;
    --signin-muted: #b7c8b9;
    --signin-accent: #a4d8ac;
    --signin-soft: #2e4436;
    --signin-error: #ffb8bc;
    --signin-shadow: #0004;
    --signin-background: #142019;
    --signin-glow: #243b2c;
}

.signin-shell {
    display: grid;
    gap: .75rem;
    width: min(100%, 30rem);
}

.signin-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0 .75rem;
    padding-inline: .2rem;
}

.signin-brand {
    color: var(--signin-accent);
    font-size: 1.15rem;
    font-weight: 900;
}

.signin-back,
.signin-footer a,
.signin-content :deep(.signin-link) {
    display: inline-flex;
    min-height: 2.75rem;
    align-items: center;
    gap: .45rem;
    font-size: .85rem;
    font-weight: 750;
}

.signin-back { color: var(--signin-muted); }
.signin-back svg { width: .9rem; height: .9rem; fill: currentColor; }
.signin-back:hover,
.signin-footer a:hover,
.signin-content :deep(.signin-link:hover:not(:disabled)) { text-decoration: underline; }

.signin-panel {
    overflow: hidden;
    border: 1px solid var(--signin-line);
    border-radius: 1.45rem;
    background: var(--signin-card);
    box-shadow: 0 18px 48px var(--signin-shadow);
}

.signin-heading {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    padding: clamp(1.25rem, 5vw, 1.95rem);
    background: linear-gradient(125deg, #276247, #153d2d 68%);
    color: #fff;
}

.signin-heading::before {
    position: absolute;
    z-index: -1;
    inset: 0;
    background: repeating-radial-gradient(circle at 0% 12%, #def7ce3b 0 1px, transparent 1px 15px);
    mask-image: linear-gradient(to right, #000 0%, transparent 58%);
    pointer-events: none;
    content: "";
}

.signin-mark {
    display: grid;
    width: 2.65rem;
    height: 2.65rem;
    margin-bottom: .85rem;
    place-items: center;
    border: 1px solid #d5efcb55;
    border-radius: .8rem;
    background: #e0f6d51a;
    color: #e0f6d5;
}

.signin-mark svg { width: 1.25rem; height: 1.25rem; fill: currentColor; }
.signin-heading h1 { font-size: clamp(1.45rem, 4.5vw, 2rem); font-weight: 900; line-height: 1.35; }
.signin-heading p { max-width: 34ch; margin-top: .5rem; color: #def1e4; font-size: .9rem; line-height: 1.85; overflow-wrap: anywhere; }

.signin-content { display: grid; gap: .75rem; padding: clamp(1.2rem, 5vw, 1.95rem); }
.signin-content :deep(.signin-form) { display: grid; gap: .95rem; }
.signin-content :deep(.signin-submit) {
    display: inline-flex;
    width: 100%;
    min-height: 3.2rem;
    align-items: center;
    justify-content: center;
    margin-top: .15rem;
    padding: .6rem 1rem;
    border-radius: .8rem;
    background: #21573d;
    color: #fff;
    font-weight: 800;
}

.signin-content :deep(.signin-submit:hover:not(:disabled)) { background: #2d694c; }
.signin-content :deep(.signin-submit:disabled) { opacity: .65; cursor: wait; }
.signin-content :deep(.signin-link) { width: fit-content; color: var(--signin-accent); }
.signin-content :deep(.signin-link:disabled) { opacity: .65; }
.signin-content :deep(.signin-error) { padding: .55rem .7rem; border: 1px solid currentColor; border-radius: .65rem; color: var(--signin-error); font-size: .83rem; }

.signin-footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0 1.25rem;
    color: var(--signin-muted);
}

.signin-footer a { font-size: .8rem; font-weight: 500; }
.signin-page :deep(:focus-visible) { outline: 2px solid var(--signin-accent); outline-offset: 2px; }
</style>
