<script setup>
import {computed} from "vue";
import {Head, Link} from "@inertiajs/vue3";
import IndexLayout from "@/Pages/IndexLyout.vue";
import CatalogProductList from "@/Pages/Components/Home/CatalogProductList.vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";

const props = defineProps({
    collection: {type: Object, required: true},
    products: {type: Object, required: true},
    filter: {type: String, required: true},
    sort: {type: String, required: true},
    categories: {type: Array, required: true},
    brands: {type: Object, required: true},
});

const collectionUrl = computed(() => route("attributes.show", {
    id: props.collection.id,
    slug: props.collection.slug,
}));
const related = computed(() => [
    {id: "collection-categories", title: "دسته‌های این مجموعه", routeName: "categories.products.show", icon: "categories", items: props.categories},
    {id: "collection-brands", title: "برندهای این مجموعه", routeName: "brands.products.show", icon: "brands", items: props.brands.data},
].filter(group => group.items.length));
</script>

<template>
    <Head :title="collection.name">
        <meta v-if="collection.description" head-key="description" name="description" :content="collection.description">
    </Head>

    <IndexLayout>
        <main class="collection-page" aria-labelledby="collection-title">
            <nav class="collection-breadcrumb" aria-label="مسیر صفحه">
                <Link :href="route('index')">خانه</Link>
                <SvgComponent name="chev-left" class="size-3" aria-hidden="true"/>
                <Link :href="route('products.showAll')">محصولات</Link>
                <SvgComponent name="chev-left" class="size-3" aria-hidden="true"/>
                <span aria-current="page">{{ collection.name }}</span>
            </nav>

            <header class="collection-hero">
                <div class="collection-image">
                    <img :src="collection.icon || '/images/farm.jpg'" alt="" width="840" height="300" fetchpriority="high">
                </div>
                <div class="collection-intro">
                    <h1 id="collection-title">{{ collection.name }}</h1>
                    <p v-if="collection.description">{{ collection.description }}</p>
                </div>
            </header>

            <CatalogProductList id="collection-products" :url="collectionUrl" heading="محصولات این مجموعه"
                                empty-title="این مجموعه فعلاً محصولی ندارد"
                                :products="products" :filter="filter" :sort="sort">
                <template #empty-action>
                    <a v-if="related.length" href="#collection-related">مرور دسته‌ها و برندهای مرتبط</a>
                    <Link v-else :href="route('products.showAll')">مشاهدهٔ محصولات فروشگاه</Link>
                </template>
            </CatalogProductList>

            <div v-if="related.length" id="collection-related" class="collection-related">
                <section v-for="group in related" :key="group.id" :aria-labelledby="group.id" class="related-section">
                    <h2 :id="group.id">{{ group.title }}</h2>
                    <ul>
                        <li v-for="item in group.items" :key="item.id">
                            <Link :href="route(group.routeName, {id: item.id, slug: item.slug})" class="related-link">
                                <span class="related-image">
                                    <img v-if="item.icon" :src="item.icon" alt="" width="48" height="48" loading="lazy">
                                    <SvgComponent v-else :name="group.icon" class="size-5" aria-hidden="true"/>
                                </span>
                                <strong>{{ item.name }}</strong>
                                <SvgComponent name="chev-left" class="size-4" aria-hidden="true"/>
                            </Link>
                        </li>
                    </ul>
                </section>
            </div>
        </main>
    </IndexLayout>
</template>

<style scoped>
.collection-page { display: grid; width: 100%; min-width: 0; gap: clamp(.85rem, 2.2vw, 1.65rem); }
.collection-breadcrumb { display: flex; flex-wrap: wrap; align-items: center; gap: .35rem; margin-bottom: -.3rem; color: var(--store-muted); font-size: .79rem; }
.collection-breadcrumb a { display: inline-flex; min-height: 2.75rem; align-items: center; }
.collection-breadcrumb a:hover { color: var(--store-accent); text-decoration: underline; }
.collection-breadcrumb [aria-current] { color: var(--store-ink); font-weight: 700; overflow-wrap: anywhere; }
.collection-hero {
    display: grid;
    min-width: 0;
    gap: .2rem;
    padding: .35rem;
    overflow: hidden;
    border-radius: 1.2rem;
    background: radial-gradient(ellipse at 94% 115%, #315741, transparent 62%), #172f25;
    color: #fbfcf4;
}
.collection-image { position: relative; min-width: 0; aspect-ratio: 2.85; overflow: hidden; border-radius: .9rem; background: #294536; }
.collection-image img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 8%; transform: scale(1.05); }
.collection-intro { display: grid; align-content: center; gap: .45rem; min-width: 0; padding: .7rem .75rem .85rem; }
.collection-intro h1 { font-size: clamp(1.55rem, 6vw, 3.35rem); font-weight: 900; line-height: 1.23; overflow-wrap: anywhere; }
.collection-intro p { width: min(100%, 34rem); color: #e2eddf; font-size: .85rem; line-height: 1.75; overflow-wrap: anywhere; }
.collection-related { display: grid; grid-template-columns: minmax(0, 1fr); gap: .75rem; padding-top: .9rem; border-top: 1px solid var(--store-line); scroll-margin-top: 5rem; }
.related-section { min-width: 0; padding: .8rem; border: 1px solid var(--store-line); border-radius: .95rem; background: var(--store-card); }
.related-section h2 { font-size: 1rem; font-weight: 900; }
.related-section ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr)); gap: .4rem; margin-top: .5rem; }
.related-link { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; min-height: 3.15rem; gap: .5rem; padding: .35rem .5rem; border: 1px solid var(--store-line); border-radius: .67rem; font-size: .84rem; }
.related-link:hover { border-color: var(--store-accent); color: var(--store-accent); background: var(--store-soft); }
.related-link strong { overflow-wrap: anywhere; }
.related-image { display: grid; width: 2.4rem; height: 2.4rem; place-items: center; overflow: hidden; border-radius: .45rem; background: var(--store-soft); color: var(--store-accent); }
.related-image img { width: 100%; height: 100%; object-fit: cover; }
@media (min-width: 730px) {
    .collection-hero { grid-template-columns: minmax(0, 1fr) minmax(0, 1.18fr); gap: .8rem; padding: .55rem; }
    .collection-image { grid-column: 2; grid-row: 1; align-self: stretch; min-height: 11rem; width: 100%; border-radius: .85rem 1.6rem .85rem .85rem; }
    .collection-intro { grid-column: 1; grid-row: 1; padding: clamp(1rem, 2.8vw, 2.15rem); }
    .collection-intro p { font-size: .95rem; }
    .collection-related { grid-template-columns: repeat(auto-fit, minmax(min(100%, 21rem), 1fr)); }
}
</style>
