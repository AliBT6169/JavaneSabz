<script setup>
import {Link} from "@inertiajs/vue3";
import LandingProductCard from "@/Pages/Components/Home/LandingProductCard.vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import {useProductFavorites} from "@/Pages/Components/Helper/useProductFavorites.js";

const props = defineProps({
    url: {type: String, required: true},
    heading: {type: String, required: true},
    emptyTitle: {type: String, required: true},
    products: {type: Object, required: true},
    filter: {type: String, required: true},
    sort: {type: String, required: true},
});

function filterUrl(filter) {
    const target = new URL(props.url);
    if (filter !== 'all') target.searchParams.set('filter', filter);
    if (props.sort !== 'popular') target.searchParams.set('sort', props.sort);
    return target.href;
}

const filters = [
    {value: 'all', label: 'همه'},
    {value: 'discounted', label: 'تخفیف‌دار'},
    {value: 'available', label: 'موجود'},
    {value: 'featured', label: 'ویژه'},
];
const orders = [
    {value: 'popular', label: 'پرفروش‌ترین'},
    {value: 'newest', label: 'جدیدترین'},
    {value: 'price-asc', label: 'کمترین قیمت'},
    {value: 'price-desc', label: 'بیشترین قیمت'},
];

const {favorites, changingFavorites, toggleFavorite} = useProductFavorites();
const number = new Intl.NumberFormat('fa-IR');
</script>

<template>
    <section class="catalog-results" aria-labelledby="catalog-results-title">
        <div class="catalog-toolbar">
            <div class="catalog-result-title">
                <h2 id="catalog-results-title">{{ heading }}</h2>
                <p>{{ number.format(products.meta.total) }} نتیجه</p>
            </div>
            <form class="catalog-sort" method="get" :action="url">
                <input v-if="filter !== 'all'" type="hidden" name="filter" :value="filter">
                <label for="catalog-sort">مرتب‌سازی</label>
                <select id="catalog-sort" name="sort">
                    <option v-for="order in orders" :key="order.value" :value="order.value"
                            :selected="order.value === sort">{{ order.label }}</option>
                </select>
                <button type="submit">اعمال</button>
            </form>
        </div>

        <nav class="catalog-filters" aria-label="فیلتر محصولات">
            <Link v-for="option in filters" :key="option.value" :href="filterUrl(option.value)"
                  :aria-current="option.value === filter ? 'page' : undefined" preserve-scroll>
                {{ option.label }}
            </Link>
        </nav>

        <ul v-if="products.data.length" class="catalog-grid">
            <li v-for="product in products.data" :key="product.id" class="min-w-0">
                <LandingProductCard :product="product" :liked="favorites[product.id] ?? product.is_liked"
                                    :changing-favorite="changingFavorites[product.id]"
                                    @toggle-favorite="toggleFavorite(product)"/>
            </li>
        </ul>

        <div v-else class="catalog-empty">
            <SvgComponent name="products" class="size-8" aria-hidden="true"/>
            <template v-if="products.meta.total">
                <h3>در این صفحه محصولی نیست</h3>
                <Link :href="filterUrl(filter)">بازگشت به صفحهٔ اول</Link>
            </template>
            <template v-else-if="filter !== 'all'">
                <h3>محصولی با این فیلتر پیدا نشد</h3>
                <Link :href="filterUrl('all')" preserve-scroll>مشاهدهٔ همهٔ محصولات</Link>
            </template>
            <template v-else>
                <h3>{{ emptyTitle }}</h3>
                <slot name="empty-action">
                    <Link :href="route('products.showAll')">مرور فروشگاه</Link>
                </slot>
            </template>
        </div>

        <nav v-if="products.meta.last_page > 1" class="catalog-pagination" aria-label="صفحه‌بندی محصولات">
            <Link v-if="products.links.prev" :href="products.links.prev">
                <SvgComponent name="chev-right" class="size-4" aria-hidden="true"/> قبلی
            </Link>
            <span>صفحهٔ {{ number.format(products.meta.current_page) }} از {{ number.format(products.meta.last_page) }}</span>
            <Link v-if="products.links.next" :href="products.links.next">
                بعدی <SvgComponent name="chev-left" class="size-4" aria-hidden="true"/>
            </Link>
        </nav>
    </section>
</template>

<style scoped>
.catalog-results { min-width: 0; scroll-margin-top: 5rem; }
.catalog-toolbar { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: .75rem; }
.catalog-result-title h2 { font-size: clamp(1.25rem, 2.15vw, 1.85rem); font-weight: 900; }
.catalog-result-title p { margin-top: .15rem; color: var(--store-muted); font-size: .85rem; }
.catalog-sort { display: flex; min-width: 0; flex-wrap: wrap; align-items: center; gap: .55rem; font-size: .82rem; color: var(--store-muted); }
.catalog-sort select, .catalog-sort button { border: 1px solid var(--store-line); border-radius: .65rem; padding: .5rem .65rem; background: var(--store-card); color: var(--store-ink); font-size: .85rem; }
.catalog-sort select { min-height: 2.75rem; appearance: auto; background-image: none; }
.catalog-sort button { min-height: 2.75rem; color: var(--store-accent); font-weight: 700; }
.catalog-sort button:hover { border-color: var(--store-accent); }

.catalog-filters { display: flex; flex-wrap: wrap; gap: .45rem; margin-block: .9rem; }
.catalog-filters a { display: inline-flex; min-height: 2.65rem; align-items: center; border: 1px solid var(--store-line); border-radius: .65rem; padding-inline: .75rem; background: var(--store-card); color: var(--store-muted); font-size: .8rem; font-weight: 700; }
.catalog-filters a:hover, .catalog-filters a[aria-current="page"] { border-color: var(--store-accent); color: var(--store-accent); background: var(--store-soft); }
.catalog-grid { display: grid; grid-template-columns: repeat(var(--catalog-columns, 3), minmax(0, 1fr)); gap: clamp(.55rem, 1.65vw, 1.15rem); }
.catalog-empty { display: grid; justify-items: center; gap: .65rem; border: 1px dashed var(--store-line); border-radius: 1rem; padding: 2rem 1rem; background: var(--store-card); text-align: center; }
.catalog-empty h3 { font-weight: 800; }
.catalog-empty a, .catalog-pagination a { color: var(--store-accent); }
.catalog-empty a:hover, .catalog-pagination a:hover { text-decoration: underline; }
.catalog-pagination { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 1rem; margin-top: 1rem; }
.catalog-pagination a { display: inline-flex; min-height: 2.75rem; align-items: center; gap: .35rem; padding: .45rem .75rem; border: 1px solid var(--store-line); border-radius: .65rem; background: var(--store-card); }
.catalog-pagination span { color: var(--store-muted); font-size: .82rem; }

@media (max-width: 900px) { .catalog-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
</style>
