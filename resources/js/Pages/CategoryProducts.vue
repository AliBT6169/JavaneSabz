<script setup>
import {computed} from "vue";
import {Head, Link, usePage} from "@inertiajs/vue3";
import IndexLayout from "@/Pages/IndexLyout.vue";
import LandingProductCard from "@/Pages/Components/Home/LandingProductCard.vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import {useProductFavorites} from "@/Pages/Components/Helper/useProductFavorites.js";

const props = defineProps({
    category: {type: Object, required: true},
    products: {type: Object, required: true},
    filter: {type: String, required: true},
    sort: {type: String, required: true},
});

const page = usePage();
const categories = computed(() => page.props.site?.categories ?? []);
const categoryUrl = (category) => route('categories.products.show', {id: category.id, slug: category.slug});
const filterUrl = (filter) => route('categories.products.show', {
    id: props.category.id,
    slug: props.category.slug,
    ...(filter === 'all' ? {} : {filter}),
    ...(props.sort === 'popular' ? {} : {sort: props.sort}),
});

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
    <Head :title="category.name">
        <meta v-if="category.description" head-key="description" name="description" :content="category.description">
    </Head>

    <IndexLayout>
        <main class="category-page" aria-labelledby="category-title">
            <nav class="category-breadcrumb" aria-label="مسیر صفحه">
                <ol>
                    <li><Link :href="route('index')">خانه</Link></li>
                    <li>
                        <SvgComponent name="chev-left" class="size-3" aria-hidden="true"/>
                        <Link :href="route('products.showAll')">محصولات</Link>
                    </li>
                    <li>
                        <SvgComponent name="chev-left" class="size-3" aria-hidden="true"/>
                        <span aria-current="page">{{ category.name }}</span>
                    </li>
                </ol>
            </nav>

            <header class="category-hero">
                <div class="category-hero-copy">
                    <h1 id="category-title">{{ category.name }}</h1>
                    <p v-if="category.description">{{ category.description }}</p>
                </div>
                <div class="category-hero-image">
                    <img :src="category.icon || '/images/farm.jpg'" alt="" width="580" height="250" fetchpriority="high">
                </div>
            </header>

            <div class="category-layout" :class="{'no-category-nav': !categories.length}">
                <aside v-if="categories.length" class="category-sidebar">
                    <nav aria-labelledby="category-navigation-title">
                        <h2 id="category-navigation-title">دسته‌های فروشگاه</h2>
                        <ul>
                            <li v-for="item in categories" :key="item.id">
                                <Link :href="categoryUrl(item)" :aria-current="item.id === category.id ? 'page' : undefined">
                                    {{ item.name }}
                                    <SvgComponent name="chev-left" class="size-3 shrink-0" aria-hidden="true"/>
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </aside>

                <section id="category-results" class="category-results" aria-labelledby="category-results-title">
                    <div class="category-toolbar">
                        <div class="category-result-title">
                            <h2 id="category-results-title">محصولات این دسته</h2>
                            <p>{{ number.format(products.meta.total) }} نتیجه</p>
                        </div>
                        <form class="category-sort" method="get" :action="categoryUrl(category)">
                            <input v-if="filter !== 'all'" type="hidden" name="filter" :value="filter">
                            <label for="category-sort">مرتب‌سازی</label>
                            <select id="category-sort" name="sort">
                                <option v-for="order in orders" :key="order.value" :value="order.value"
                                        :selected="order.value === sort">{{ order.label }}</option>
                            </select>
                            <button type="submit">اعمال</button>
                        </form>
                    </div>

                    <nav class="category-filters" aria-label="فیلتر محصولات">
                        <Link v-for="option in filters" :key="option.value" :href="filterUrl(option.value)"
                              :aria-current="option.value === filter ? 'page' : undefined" preserve-scroll>
                            {{ option.label }}
                        </Link>
                    </nav>

                    <ul v-if="products.data.length" class="category-grid">
                        <li v-for="product in products.data" :key="product.id" class="min-w-0">
                            <LandingProductCard :product="product" :liked="favorites[product.id] ?? product.is_liked"
                                                :changing-favorite="changingFavorites[product.id]"
                                                @toggle-favorite="toggleFavorite(product)"/>
                        </li>
                    </ul>

                    <div v-else class="category-empty">
                        <SvgComponent name="products" class="size-8" aria-hidden="true"/>
                        <template v-if="products.meta.total">
                            <h3>در این صفحه محصولی نیست</h3>
                            <Link :href="filterUrl(filter)">بازگشت به صفحهٔ اول</Link>
                        </template>
                        <template v-else-if="filter !== 'all'">
                            <h3>محصولی با این فیلتر پیدا نشد</h3>
                            <Link :href="filterUrl('all')" preserve-scroll>مشاهدهٔ همهٔ محصولات دسته</Link>
                        </template>
                        <template v-else>
                            <h3>این دسته فعلاً محصولی ندارد</h3>
                            <Link :href="route('products.showAll')">مرور فروشگاه</Link>
                        </template>
                    </div>

                    <nav v-if="products.meta.last_page > 1" class="category-pagination" aria-label="صفحه‌بندی محصولات">
                        <Link v-if="products.links.prev" :href="products.links.prev">
                            <SvgComponent name="chev-right" class="size-4" aria-hidden="true"/> قبلی
                        </Link>
                        <span>صفحهٔ {{ number.format(products.meta.current_page) }} از {{ number.format(products.meta.last_page) }}</span>
                        <Link v-if="products.links.next" :href="products.links.next">
                            بعدی <SvgComponent name="chev-left" class="size-4" aria-hidden="true"/>
                        </Link>
                    </nav>
                </section>
            </div>
        </main>
    </IndexLayout>
</template>

<style scoped>
.category-page { width: 100%; }
.category-breadcrumb ol, .category-breadcrumb li { display: flex; flex-wrap: wrap; align-items: center; gap: .4rem; }
.category-breadcrumb { margin-bottom: .85rem; color: var(--store-muted); font-size: .82rem; }
.category-breadcrumb [aria-current] { color: var(--store-ink); font-weight: 700; }
.category-breadcrumb a:hover { color: var(--store-accent); text-decoration: underline; }

.category-hero { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, .8fr); min-height: 13.5rem; overflow: hidden; border-radius: 1.45rem; background: #12392b; color: #fbfcf4; }
.category-hero-copy { align-self: center; padding: clamp(1.3rem, 4vw, 3.2rem); }
.category-hero-copy h1 { font-size: clamp(1.8rem, 4vw, 3.65rem); font-weight: 900; line-height: 1.2; }
.category-hero-copy p { margin-top: .6rem; color: #e0ead8; line-height: 1.9; }
.category-hero-image { position: relative; }
.category-hero-image img { position: absolute; width: 100%; height: 100%; object-fit: cover; }
.category-hero-image::after { position: absolute; inset: 0; background: linear-gradient(to left, #12392b, transparent 47%); content: ""; }

.category-layout { display: grid; grid-template-columns: minmax(11.5rem, .24fr) minmax(0, 1fr); align-items: start; gap: clamp(1rem, 2.8vw, 2.25rem); margin-top: clamp(1.2rem, 3vw, 2.2rem); }
.category-layout.no-category-nav { grid-template-columns: minmax(0, 1fr); }
.category-sidebar { position: sticky; top: 5rem; min-width: 0; max-height: calc(100dvh - 6rem); overflow: auto; padding: .8rem; border: 1px solid var(--store-line); border-radius: 1rem; background: var(--store-card); }
.category-sidebar h2 { padding: .4rem .55rem .65rem; font-weight: 900; }
.category-sidebar ul { display: grid; gap: .25rem; }
.category-sidebar a { display: flex; min-height: 2.65rem; align-items: center; justify-content: space-between; gap: .55rem; padding: .35rem .55rem; border-radius: .6rem; font-size: .9rem; }
.category-sidebar a:hover, .category-sidebar a[aria-current="page"] { color: var(--store-accent); background: var(--store-soft); }
.category-sidebar a[aria-current="page"] { font-weight: 800; }

.category-results { min-width: 0; scroll-margin-top: 5rem; }
.category-toolbar { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: .75rem; }
.category-result-title h2 { font-size: clamp(1.25rem, 2.15vw, 1.85rem); font-weight: 900; }
.category-result-title p { margin-top: .15rem; color: var(--store-muted); font-size: .85rem; }
.category-sort { display: flex; min-width: 0; flex-wrap: wrap; align-items: center; gap: .55rem; font-size: .82rem; color: var(--store-muted); }
.category-sort select, .category-sort button { border: 1px solid var(--store-line); border-radius: .65rem; padding: .5rem .65rem; background: var(--store-card); color: var(--store-ink); font-size: .85rem; }
.category-sort select { min-height: 2.75rem; appearance: auto; background-image: none; }
.category-sort button { min-height: 2.75rem; color: var(--store-accent); font-weight: 700; }
.category-sort button:hover { border-color: var(--store-accent); }

.category-filters { display: flex; flex-wrap: wrap; gap: .45rem; margin-block: .9rem; }
.category-filters a { display: inline-flex; min-height: 2.65rem; align-items: center; border: 1px solid var(--store-line); border-radius: .65rem; padding-inline: .75rem; background: var(--store-card); color: var(--store-muted); font-size: .8rem; font-weight: 700; }
.category-filters a:hover, .category-filters a[aria-current="page"] { border-color: var(--store-accent); color: var(--store-accent); background: var(--store-soft); }
.category-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(.55rem, 1.65vw, 1.15rem); }
.category-empty { display: grid; justify-items: center; gap: .65rem; border: 1px dashed var(--store-line); border-radius: 1rem; padding: 2rem 1rem; background: var(--store-card); text-align: center; }
.category-empty h3 { font-weight: 800; }
.category-empty a, .category-pagination a { color: var(--store-accent); }
.category-empty a:hover, .category-pagination a:hover { text-decoration: underline; }
.category-pagination { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 1rem; margin-top: 1rem; }
.category-pagination a { display: inline-flex; min-height: 2.75rem; align-items: center; gap: .35rem; padding: .45rem .75rem; border: 1px solid var(--store-line); border-radius: .65rem; background: var(--store-card); }
.category-pagination span { color: var(--store-muted); font-size: .82rem; }

@media (max-width: 900px) { .category-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 767px) {
    .category-layout { grid-template-columns: minmax(0, 1fr); }
    .category-sidebar { position: static; max-height: none; overflow: visible; padding: 0; border: 0; background: none; }
    .category-sidebar h2 { padding-inline: 0; font-size: .95rem; }
    .category-sidebar ul { display: flex; gap: .4rem; overflow-x: auto; padding: .25rem .25rem .5rem; }
    .category-sidebar a { white-space: nowrap; border: 1px solid var(--store-line); background: var(--store-card); font-size: .8rem; }
    .category-sidebar a[aria-current="page"] { border-color: var(--store-accent); }
    .category-hero { grid-template-columns: minmax(0, 1fr) minmax(0, .55fr); min-height: 10rem; border-radius: 1.1rem; }
    .category-hero-copy p { font-size: .86rem; }
}
</style>
