<script setup>
import {Link} from "@inertiajs/vue3";
import SvgComponent from "@/Pages/Components/svg-component.vue";

defineProps({
    query: {type: String, required: true},
    results: {type: Array, required: true},
    searching: Boolean,
    failed: Boolean,
});
</script>

<template>
    <div class="search-panel">
        <p v-if="searching" class="search-message" role="status">در حال جست‌وجو…</p>
        <p v-else-if="failed" class="search-message" role="status">پیشنهادها بارگیری نشدند. می‌توانید نتایج جست‌وجو را باز کنید.</p>
        <p v-else-if="!results.length" class="search-message" role="status">محصولی پیدا نشد.</p>
        <ul v-else>
            <li v-for="product in results" :key="product.id">
                <Link :href="route('ProductShow', {id: product.id, slug: product.slug})" class="search-result">
                    <img :src="product.image || '/images/default/product.png'" width="40" height="40" alt="">
                    <span><strong>{{ product.name }}</strong><small v-if="product.value">{{ product.value }}</small></span>
                    <SvgComponent name="arrow-left" class="mr-auto size-4 shrink-0" aria-hidden="true"/>
                </Link>
            </li>
        </ul>
        <Link :href="route('searchPage', {q: query})" class="search-all">مشاهدهٔ نتایج جست‌وجو</Link>
    </div>
</template>

<style scoped>
.search-panel { position: absolute; inset-inline: 0; top: calc(100% + .4rem); z-index: 35; padding: .35rem; border: 1px solid var(--store-line); border-radius: .85rem; background: var(--store-card); color: var(--store-ink); box-shadow: 0 12px 30px #152b211a; }
.search-result { display: flex; align-items: center; gap: .65rem; padding: .45rem; border-radius: .55rem; }
.search-result:hover, .search-result:focus-visible { background: var(--store-soft); }
.search-result img { width: 2.5rem; height: 2.5rem; border-radius: .4rem; object-fit: cover; }
.search-result strong, .search-result small { display: block; }
.search-result strong { font-size: .9rem; }
.search-result small, .search-message { color: var(--store-muted); font-size: .8rem; }
.search-message, .search-all { display: block; padding: .65rem; }
.search-all { border-top: 1px solid var(--store-line); color: var(--store-accent); font-size: .85rem; font-weight: 700; }
</style>
