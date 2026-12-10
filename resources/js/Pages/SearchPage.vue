<script setup>
import {computed, nextTick, ref, watch} from "vue";
import {Head, Link, router, usePage} from "@inertiajs/vue3";
import IndexLayout from "@/Pages/IndexLyout.vue";
import CatalogProductList from "@/Pages/Components/Home/CatalogProductList.vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";

const props = defineProps({
    query: {type: String, required: true},
    results: {type: Object, required: true},
    filter: {type: String, required: true},
    sort: {type: String, required: true},
});

const page = usePage();
const queryInput = ref(props.query);
const input = ref(null);
const resultRegion = ref(null);
const submitting = ref(false);
const searchUrl = computed(() => route("searchPage"));
const resultsUrl = computed(() => route("searchPage", {q: props.query}));
const categories = computed(() => (page.props.site?.categories ?? []).slice(0, 6));

watch(() => props.query, (query) => { queryInput.value = query; });

function editQuery() {
    input.value?.focus();
    input.value?.select();
}

function clearQuery() {
    queryInput.value = "";
    input.value?.focus();
}

function submitSearch() {
    const query = queryInput.value.trim();
    if (!query || submitting.value) return;

    queryInput.value = query;
    input.value?.blur();
    router.get(searchUrl.value, {q: query}, {
        preserveState: true,
        onStart: () => { submitting.value = true; },
        onFinish: () => { submitting.value = false; },
        onSuccess: async () => {
            await nextTick();
            resultRegion.value?.focus({preventScroll: true});
            resultRegion.value?.scrollIntoView({block: "start"});
        },
    });
}
</script>

<template>
    <Head title="جست‌وجوی محصولات"/>
    <IndexLayout hide-header-search>
        <main class="search-page" aria-labelledby="search-title">
            <section class="search-hero">
                <div class="search-hero-heading">
                    <span class="search-mark" aria-hidden="true"><SvgComponent name="search" class="size-6"/></span>
                    <h1 id="search-title">جست‌وجوی محصولات</h1>
                </div>
                <form class="search-form" role="search" method="get" :action="searchUrl" @submit.prevent="submitSearch">
                    <label class="sr-only" for="catalog-query">نام محصول یا اندازهٔ بسته</label>
                    <div class="search-field">
                        <input id="catalog-query" ref="input" v-model="queryInput" type="search" name="q" dir="auto"
                               maxlength="100" required enterkeyhint="search" autocomplete="off"
                               placeholder="نام محصول یا اندازهٔ بسته">
                        <button v-if="queryInput" class="search-clear" type="button" aria-label="پاک کردن عبارت" @click="clearQuery">
                            <SvgComponent name="close" class="size-4" aria-hidden="true"/>
                        </button>
                    </div>
                    <button class="search-submit-button" type="submit" :disabled="submitting">
                        <SvgComponent :name="submitting ? 'spinner' : 'search'" class="size-4" aria-hidden="true"/>
                        {{ submitting ? 'در حال جست‌وجو…' : 'جست‌وجو' }}
                    </button>
                </form>
            </section>

            <div v-if="query" ref="resultRegion" class="search-results-region" tabindex="-1"
                 aria-label="نتایج جست‌وجو" :aria-busy="submitting">
                <CatalogProductList id="search-results" :url="resultsUrl" :heading="'نتایج «' + query + '»'"
                                    empty-title="محصولی برای این عبارت پیدا نشد"
                                    :products="results" :filter="filter" :sort="sort" default-sort="newest">
                    <template #empty-action>
                        <button type="button" class="edit-query" @click="editQuery">تغییر عبارت جست‌وجو</button>
                    </template>
                </CatalogProductList>
            </div>

            <nav v-if="!query || !results.meta?.total" class="search-discovery" aria-labelledby="search-discovery-title">
                <div class="search-discovery-heading">
                    <h2 id="search-discovery-title">{{ categories.length ? 'مرور دسته‌ها' : 'مرور فروشگاه' }}</h2>
                    <Link :href="route('products.showAll')">
                        همهٔ محصولات <SvgComponent name="chev-left" class="size-3" aria-hidden="true"/>
                    </Link>
                </div>
                <ul v-if="categories.length">
                    <li v-for="category in categories" :key="category.id">
                        <Link :href="route('categories.products.show', {id: category.id, slug: category.slug})">{{ category.name }}</Link>
                    </li>
                </ul>
            </nav>
        </main>
    </IndexLayout>
</template>

<style scoped>
.search-page { display: grid; width: 100%; min-width: 0; gap: clamp(.85rem, 2.4vw, 1.6rem); }
.search-hero {
    display: grid;
    gap: clamp(.65rem, 2vw, 1.05rem);
    padding: clamp(.85rem, 4vw, 2.5rem);
    border-radius: 1.15rem;
    background: radial-gradient(ellipse at 2% 165%, #416c51, transparent 70%), #172f25;
    color: #fbfcf4;
}
.search-hero-heading { display: flex; align-items: center; gap: .55rem; }
.search-mark { display: grid; flex: 0 0 2.5rem; height: 2.5rem; place-items: center; border: 1px solid #cde2bb3d; border-radius: .7rem; background: #d7edaa19; color: #d9eab0; }
.search-hero h1 { font-size: clamp(1.35rem, 5.3vw, 2.75rem); line-height: 1.35; font-weight: 900; }
.search-form { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: .25rem; width: min(100%, 48rem); min-width: 0; padding: .2rem; border: 1px solid var(--store-line); border-radius: .75rem; background: var(--store-card); color: var(--store-ink); }
.search-field { display: flex; min-width: 0; align-items: center; }
.search-form input { width: 100%; min-width: 0; min-height: 2.75rem; padding: .35rem .5rem; border: 0; border-radius: .55rem; background: transparent; color: inherit; font-size: 1rem; text-overflow: ellipsis; }
.search-form input::placeholder { color: var(--store-muted); font-size: .83rem; }
.search-form input::-webkit-search-cancel-button { display: none; }
.search-form input:focus { box-shadow: none; }
.search-clear { display: grid; flex: 0 0 2.75rem; height: 2.75rem; place-items: center; border-radius: .55rem; color: var(--store-muted); }
.search-clear:hover { color: var(--store-accent); background: var(--store-soft); }
.search-submit-button { display: flex; min-height: 2.75rem; align-items: center; justify-content: center; gap: .3rem; padding: .35rem .55rem; border-radius: .55rem; background: #dceca4; color: #173c2c; font-size: .84rem; font-weight: 900; }
.search-submit-button:not(:disabled):hover { background: #cfe58b; }
.search-submit-button:disabled { opacity: .63; }
.search-hero :focus-visible { outline-color: #588642; outline-offset: -2px; }
.search-results-region { min-width: 0; scroll-margin-top: .65rem; }
.search-results-region:focus { outline: none; }
.search-results-region :deep(.catalog-result-heading h2) { min-width: 0; overflow-wrap: anywhere; }
.edit-query { display: inline-flex; min-height: 2.75rem; align-items: center; padding-inline: .7rem; border: 1px solid var(--store-line); border-radius: .65rem; color: var(--store-accent); background: var(--store-soft); font-size: .87rem; font-weight: 800; }
.search-discovery { min-width: 0; padding: .7rem .75rem; border: 1px solid var(--store-line); border-radius: .95rem; background: var(--store-card); }
.search-discovery-heading { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .25rem .55rem; }
.search-discovery-heading h2 { font-size: 1rem; font-weight: 900; }
.search-discovery-heading a { display: inline-flex; min-height: 2.75rem; align-items: center; gap: .35rem; color: var(--store-accent); font-size: .8rem; font-weight: 800; }
.search-discovery ul { display: flex; flex-wrap: wrap; gap: .4rem; }
.search-discovery li { min-width: 0; }
.search-discovery li a { display: inline-flex; min-height: 2.75rem; align-items: center; padding: .3rem .6rem; border: 1px solid var(--store-line); border-radius: .65rem; color: var(--store-ink); background: var(--store-soft); font-size: .81rem; font-weight: 700; overflow-wrap: anywhere; }
.search-discovery li a:hover { border-color: var(--store-accent); }
.search-discovery a:hover { text-decoration: underline; }
@media (max-width: 360px) {
    .search-submit-button svg { display: none; }
    .search-form input::placeholder { font-size: .75rem; }
}
@media (min-width: 768px) {
    .search-results-region { scroll-margin-top: 5rem; }
    .search-mark { flex-basis: 3rem; height: 3rem; }
    .search-discovery { padding: .8rem 1rem 1rem; }
}
</style>
