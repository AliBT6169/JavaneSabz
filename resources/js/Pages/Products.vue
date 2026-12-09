<script setup>
import {computed} from "vue";
import {Head, Link, usePage} from "@inertiajs/vue3";
import IndexLayout from "@/Pages/IndexLyout.vue";
import CatalogProductList from "@/Pages/Components/Home/CatalogProductList.vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";

const props = defineProps({
    data: {type: Object, required: true},
    filter: {type: String, required: true},
    sort: {type: String, required: true},
});

const page = usePage();
const categories = computed(() => page.props.site?.categories ?? []);
const catalogUrl = () => route('products.showAll');
const shortcuts = computed(() => [
    {label: 'تخفیف‌ها', icon: 'card', filter: 'discounted', products: props.data.havOffSale.data},
    {label: 'محصولات ویژه', icon: 'star', filter: 'featured', products: props.data.specials.data},
].filter(item => item.products.length && item.filter !== props.filter));

function shortcutUrl(filter) {
    return route('products.showAll', {
        filter,
        ...(props.sort === 'popular' ? {} : {sort: props.sort}),
    }) + '#catalog-products';
}
</script>

<template>
    <Head title="همهٔ محصولات"/>
    <IndexLayout>
        <main class="shop-page" aria-labelledby="shop-title">
            <nav class="shop-breadcrumb" aria-label="مسیر صفحه">
                <ol>
                    <li><Link :href="route('index')">خانه</Link></li>
                    <li>
                        <SvgComponent name="chev-left" class="size-3" aria-hidden="true"/>
                        <span aria-current="page">همهٔ محصولات</span>
                    </li>
                </ol>
            </nav>

            <header class="shop-hero">
                <div class="shop-hero-content">
                    <h1 id="shop-title">همهٔ محصولات</h1>
                    <p>بذر، کود و ابزار کشاورزی</p>
                    <nav v-if="shortcuts.length" class="shop-shortcuts" aria-label="میان‌بر محصولات">
                        <Link v-for="item in shortcuts" :key="item.filter" :href="shortcutUrl(item.filter)">
                            <SvgComponent :name="item.icon" class="size-4" aria-hidden="true"/>
                            {{ item.label }}
                        </Link>
                    </nav>
                </div>
                <div class="shop-hero-art">
                    <img src="/images/tootfarangi.jpg" width="600" height="523" alt="" fetchpriority="high">
                </div>
            </header>

            <nav v-if="categories.length" class="shop-categories" aria-labelledby="shop-categories-title">
                <h2 id="shop-categories-title">خرید بر اساس دسته</h2>
                <ul>
                    <li v-for="category in categories" :key="category.id">
                        <Link :href="route('categories.products.show', {id: category.id, slug: category.slug})">
                            {{ category.name }}
                            <SvgComponent name="chev-left" class="size-3 shrink-0" aria-hidden="true"/>
                        </Link>
                    </li>
                </ul>
            </nav>

            <CatalogProductList id="catalog-products" class="shop-catalog" :url="catalogUrl()"
                                heading="فهرست محصولات" empty-title="فروشگاه فعلاً محصولی ندارد"
                                :products="data.All" :filter="filter" :sort="sort">
                <template #empty-action><Link :href="route('index')">بازگشت به صفحهٔ اصلی</Link></template>
            </CatalogProductList>
        </main>
    </IndexLayout>
</template>

<style scoped>
.shop-page { width: 100%; }
.shop-breadcrumb { margin-bottom: .85rem; color: var(--store-muted); font-size: .82rem; }
.shop-breadcrumb ol, .shop-breadcrumb li { display: flex; flex-wrap: wrap; align-items: center; gap: .45rem; }
.shop-breadcrumb [aria-current] { color: var(--store-ink); font-weight: 800; }
.shop-breadcrumb a:hover { color: var(--store-accent); text-decoration: underline; }

.shop-hero {
    position: relative;
    isolation: isolate;
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr);
    min-height: clamp(12rem, 19vw, 16rem);
    overflow: hidden;
    border-radius: 1.4rem;
    background: radial-gradient(ellipse at 87% 90%, #2b4934, transparent 64%), #132e24;
    color: #fbfcf4;
}
.shop-hero-content { z-index: 1; align-self: center; padding: clamp(1.2rem, 3.8vw, 2.8rem); }
.shop-hero h1 { font-size: clamp(2rem, 4.65vw, 4rem); font-weight: 900; line-height: 1.18; }
.shop-hero p { margin-top: .5rem; color: #e2edda; font-size: clamp(.85rem, 1.5vw, 1rem); }
.shop-hero-art { position: relative; min-width: 0; }
.shop-hero-art img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 64% 57%; }
.shop-hero-art::after { position: absolute; inset: 0; background: linear-gradient(to left, #132e24 0%, #132e2440 23%, transparent 58%); content: ""; }
.shop-shortcuts { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: 1rem; }
.shop-shortcuts a { display: inline-flex; min-height: 2.65rem; align-items: center; gap: .4rem; border: 1px solid #d6e5ad; border-radius: .65rem; padding-inline: .65rem; color: #e8f1c0; font-size: .82rem; font-weight: 800; }
.shop-shortcuts a:hover { background: #e4efae; color: #183c2d; }
.shop-hero a:focus-visible { outline-color: #e4efae; }

.shop-categories { display: flex; min-width: 0; flex-wrap: wrap; align-items: center; gap: .45rem 1rem; padding: .8rem 1rem; margin-top: .8rem; border: 1px solid var(--store-line); border-radius: 1rem; background: var(--store-card); }
.shop-categories h2 { font-size: .93rem; font-weight: 900; }
.shop-categories ul { display: flex; min-width: 0; flex: 1 1 20rem; flex-wrap: wrap; gap: .45rem; }
.shop-categories a { display: flex; min-height: 2.4rem; align-items: center; gap: .35rem; padding: .2rem .65rem; border-radius: .6rem; color: var(--store-accent); background: var(--store-soft); font-size: .8rem; font-weight: 700; }
.shop-categories a:hover { text-decoration: underline; }
.shop-catalog { --catalog-columns: 4; margin-top: clamp(1.4rem, 3.8vw, 2.5rem); }

@media (max-width: 767px) {
    .shop-hero { grid-template-columns: minmax(0, 1.65fr) minmax(0, .65fr); min-height: 12.5rem; border-radius: 1.1rem; }
    .shop-hero-content { padding: .95rem .95rem .95rem .15rem; }
    .shop-hero h1 { font-size: clamp(1.65rem, 7vw, 2.4rem); }
    .shop-hero-art img { object-position: 79% center; }
    .shop-hero-art::after { background: linear-gradient(to left, #132e24, transparent 72%); }
    .shop-shortcuts a { padding-inline: .45rem; font-size: .76rem; }
    .shop-categories { display: block; padding: .6rem .65rem .35rem; }
    .shop-categories ul { flex-wrap: nowrap; overflow-x: auto; padding: .25rem .16rem .4rem; }
    .shop-categories a { white-space: nowrap; }
}
</style>
