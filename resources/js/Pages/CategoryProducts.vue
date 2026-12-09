<script setup>
import {computed} from "vue";
import {Head, Link, usePage} from "@inertiajs/vue3";
import IndexLayout from "@/Pages/IndexLyout.vue";
import CatalogProductList from "@/Pages/Components/Home/CatalogProductList.vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";

defineProps({
    category: {type: Object, required: true},
    products: {type: Object, required: true},
    filter: {type: String, required: true},
    sort: {type: String, required: true},
});

const page = usePage();
const categories = computed(() => page.props.site?.categories ?? []);
const categoryUrl = (category) => route('categories.products.show', {id: category.id, slug: category.slug});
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

                <CatalogProductList id="category-results" :url="categoryUrl(category)" heading="محصولات این دسته"
                                    empty-title="این دسته فعلاً محصولی ندارد" :products="products"
                                    :filter="filter" :sort="sort"/>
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
