<script setup>
import {Head, Link} from "@inertiajs/vue3";
import IndexLayout from "@/Pages/IndexLyout.vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import {connectUsModalVisibility} from "@/Pages/Components/Helper/Helper.js";

defineProps({
    title: {type: String, required: true},
    introduction: {type: String, required: true},
    icon: {type: String, required: true},
    sections: {type: Array, required: true},
    helpTitle: {type: String, required: true},
});
</script>

<template>
    <Head :title="title"/>
    <IndexLayout>
        <main class="policy-page" aria-labelledby="policy-title">
            <nav class="policy-breadcrumb" aria-label="مسیر صفحه">
                <Link :href="route('index')">خانه</Link>
                <SvgComponent name="chev-left" class="size-3" aria-hidden="true"/>
                <span aria-current="page">{{ title }}</span>
            </nav>

            <header class="policy-header">
                <div>
                    <h1 id="policy-title">{{ title }}</h1>
                    <p>{{ introduction }}</p>
                </div>
                <div class="policy-emblem" aria-hidden="true">
                    <SvgComponent :name="icon" class="policy-emblem-icon"/>
                </div>
            </header>

            <nav class="policy-contents" aria-label="فهرست بخش‌ها">
                <ul>
                    <li v-for="section in sections" :key="section.id">
                        <a :href="'#' + section.id">
                            {{ section.title }}
                            <SvgComponent name="chev-left" class="size-3 shrink-0 -rotate-90" aria-hidden="true"/>
                        </a>
                    </li>
                </ul>
            </nav>

            <div class="policy-sections">
                <section v-for="section in sections" :id="section.id" :key="section.id" :aria-labelledby="section.id + '-title'" tabindex="-1">
                    <div class="policy-section-heading">
                        <span class="policy-section-icon" aria-hidden="true">
                            <SvgComponent :name="section.icon" class="size-5"/>
                        </span>
                        <h2 :id="section.id + '-title'">{{ section.title }}</h2>
                    </div>
                    <p v-if="section.text">{{ section.text }}</p>
                    <component v-if="section.items" :is="section.ordered ? 'ol' : 'ul'">
                        <li v-for="item in section.items" :key="item">{{ item }}</li>
                    </component>
                </section>
            </div>

            <section class="policy-help" aria-labelledby="policy-help-title">
                <h2 id="policy-help-title">{{ helpTitle }}</h2>
                <button type="button" class="policy-help-button" @click="connectUsModalVisibility = true">
                    <SvgComponent name="mail" class="size-4" aria-hidden="true"/>
                    ارسال پیام
                </button>
            </section>
        </main>
    </IndexLayout>
</template>

<style scoped>
.policy-page { width: min(100%, 68rem); margin-inline: auto; }
.policy-breadcrumb { display: flex; flex-wrap: wrap; align-items: center; gap: .45rem; color: var(--store-muted); font-size: .82rem; }
.policy-breadcrumb a:hover { color: var(--store-accent); text-decoration: underline; }

.policy-header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) clamp(8rem, 19vw, 13rem);
    align-items: center;
    gap: clamp(1rem, 4vw, 3rem);
    margin-block: .9rem 1rem;
    padding: clamp(1.3rem, 4vw, 3rem);
    border-radius: 1.5rem;
    background: radial-gradient(ellipse at left top, #2c5a40, transparent 65%), #12392b;
    color: #fbfcf4;
}
.policy-header h1 { font-size: clamp(1.9rem, 4vw, 3.4rem); font-weight: 900; line-height: 1.25; }
.policy-header p { max-width: 39rem; margin-top: .65rem; color: #e1ecdc; line-height: 2; }
.policy-emblem {
    display: grid;
    aspect-ratio: 1;
    place-items: center;
    border: 1px solid #d5e6ab55;
    border-radius: 50%;
    background: radial-gradient(circle, #d5e6ab24 0 46%, transparent 47% 62%, #d5e6ab13 63%);
    color: #e4efae;
}
.policy-emblem-icon { width: 49%; height: 49%; }

.policy-contents { margin-bottom: 1rem; }
.policy-contents ul { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: .55rem; }
.policy-contents a { display: flex; min-height: 2.85rem; align-items: center; justify-content: space-between; gap: .35rem; padding: .45rem .75rem; border: 1px solid var(--store-line); border-radius: .7rem; background: var(--store-card); color: var(--store-accent); font-size: .84rem; font-weight: 800; }
.policy-contents a:hover, .policy-contents a:focus-visible { border-color: var(--store-accent); background: var(--store-soft); }
.policy-sections { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .85rem; }
.policy-sections section { padding: clamp(1rem, 2.8vw, 1.65rem); scroll-margin-top: 5rem; border: 1px solid var(--store-line); border-radius: 1rem; background: var(--store-card); }
.policy-sections section:target { border-color: var(--store-accent); }
.policy-section-heading { display: flex; align-items: center; gap: .65rem; margin-bottom: .7rem; }
.policy-section-icon { display: grid; width: 2.45rem; height: 2.45rem; flex-shrink: 0; place-items: center; border-radius: .65rem; background: var(--store-soft); color: var(--store-accent); }
.policy-sections h2 { font-size: clamp(1.1rem, 2vw, 1.42rem); font-weight: 900; }
.policy-sections p, .policy-sections :is(ul, ol) { color: var(--store-muted); line-height: 1.95; }
.policy-sections :is(ul, ol) { display: grid; gap: .15rem; padding-inline-start: 1.2rem; }
.policy-sections ul { list-style: disc; }
.policy-sections ol { list-style: decimal; }
.policy-sections p + :is(ul, ol) { margin-top: .3rem; }
.policy-sections li::marker { color: var(--store-accent); }
.policy-help { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .65rem 1rem; margin-top: 1rem; padding: clamp(.85rem, 2.5vw, 1.4rem); border: 1px solid var(--store-line); border-radius: 1rem; background: var(--store-soft); }
.policy-help h2 { font-size: clamp(1rem, 2vw, 1.25rem); font-weight: 900; }
.policy-help-button { display: inline-flex; min-height: 2.85rem; align-items: center; gap: .5rem; padding-inline: .85rem; border-radius: .65rem; background: #1a4d36; color: white; font-size: .85rem; font-weight: 800; }
.policy-help-button:hover { background: #2a6147; }

@media (max-width: 767px) {
    .policy-header { grid-template-columns: minmax(0, 1fr); border-radius: 1.1rem; }
    .policy-emblem { display: none; }
    .policy-contents ul { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .policy-sections { grid-template-columns: minmax(0, 1fr); }
    .policy-sections section { scroll-margin-top: 1rem; }
}
</style>
