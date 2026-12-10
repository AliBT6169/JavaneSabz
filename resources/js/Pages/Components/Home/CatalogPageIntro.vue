<script setup>
import {Link} from "@inertiajs/vue3";
import SvgComponent from "@/Pages/Components/svg-component.vue";

defineProps({
    title: {type: String, required: true},
    description: {type: String, default: ""},
    image: {type: String, required: true},
});
</script>

<template>
    <div class="catalog-intro">
        <nav class="catalog-breadcrumb" aria-label="مسیر صفحه">
            <ol>
                <li><Link :href="route('index')">خانه</Link></li>
                <li>
                    <SvgComponent name="chev-left" class="size-3" aria-hidden="true"/>
                    <span aria-current="page">{{ title }}</span>
                </li>
            </ol>
        </nav>
        <header class="catalog-hero">
            <div class="hero-copy">
                <h1 id="catalog-page-title">{{ title }}</h1>
                <p v-if="description">{{ description }}</p>
            </div>
            <div class="hero-art">
                <img :src="image" alt="" width="420" height="200">
            </div>
        </header>
    </div>
</template>

<style scoped>
.catalog-intro { min-width: 0; }
.catalog-breadcrumb { margin-bottom: .35rem; color: var(--store-muted); font-size: .77rem; }
.catalog-breadcrumb ol, .catalog-breadcrumb li { display: flex; flex-wrap: wrap; align-items: center; gap: .35rem; }
.catalog-breadcrumb a { display: inline-flex; min-height: 2.75rem; align-items: center; }
.catalog-breadcrumb a:hover { color: var(--store-accent); text-decoration: underline; }
.catalog-breadcrumb [aria-current] { color: var(--store-ink); font-weight: 800; }
.catalog-hero { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) minmax(4.5rem, 27%); min-height: 5.85rem; isolation: isolate; overflow: hidden; border: 1px solid var(--store-line); border-radius: 1.1rem; background: var(--store-soft); color: var(--store-ink); }
.hero-copy { display: grid; align-content: center; gap: .32rem; min-width: 0; padding: .85rem .75rem; }
.hero-copy h1 { font-size: clamp(1.35rem, 5vw, 2.65rem); line-height: 1.4; font-weight: 900; overflow-wrap: anywhere; }
.hero-copy p { color: var(--store-muted); font-size: .82rem; line-height: 1.65; overflow-wrap: anywhere; }
.hero-art { position: relative; }
.hero-art img { position: absolute; inset: .32rem; width: calc(100% - .64rem); height: calc(100% - .64rem); border-radius: .8rem; object-fit: cover; }
@media (min-width: 768px) {
    .catalog-hero { min-height: 8.5rem; grid-template-columns: minmax(0, 1fr) minmax(11rem, 32%); }
    .hero-copy { padding: clamp(1rem, 3vw, 2rem); }
    .hero-copy p { font-size: .95rem; }
}
</style>
