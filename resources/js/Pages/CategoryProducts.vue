<script setup>
import {computed, ref} from "vue";
import {Head, Link, usePage} from "@inertiajs/vue3";
import {onClickOutside} from "@vueuse/core";
import IndexLayout from "@/Pages/IndexLyout.vue";
import CatalogProductList from "@/Pages/Components/Home/CatalogProductList.vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";

const props = defineProps({
    category: {type: Object, required: true},
    products: {type: Object, required: true},
    filter: {type: String, required: true},
    sort: {type: String, required: true},
});

const page = usePage();
const categories = computed(() => page.props.site?.categories ?? []);
const categoryUrl = category => route("categories.products.show", {id: category.id, slug: category.slug});
const categoryPicker = ref(null);

function closePicker() {
    if (categoryPicker.value) categoryPicker.value.open = false;
}

function dismissPicker() {
    if (!categoryPicker.value?.open) return;
    closePicker();
    categoryPicker.value.querySelector("summary")?.focus();
}

onClickOutside(categoryPicker, closePicker);
</script>

<template>
    <Head :title="category.name">
        <meta v-if="category.description" head-key="description" name="description" :content="category.description">
    </Head>

    <IndexLayout>
        <main class="category-page" aria-labelledby="category-title">
            <div class="category-context">
                <nav aria-label="مسیر صفحه" class="category-breadcrumb">
                    <Link :href="route('index')">خانه</Link>
                    <SvgComponent name="chev-left" class="size-3" aria-hidden="true"/>
                    <Link :href="route('products.showAll')">محصولات</Link>
                </nav>

                <details v-if="categories.length" ref="categoryPicker" class="category-picker"
                         @keydown.esc.stop="dismissPicker">
                    <summary>
                        <SvgComponent name="categories" class="size-4" aria-hidden="true"/>
                        دسته‌بندی‌ها
                        <SvgComponent name="chev-left" class="size-3 picker-arrow" aria-hidden="true"/>
                    </summary>
                    <nav aria-label="انتخاب دسته‌بندی">
                        <Link :href="route('products.showAll')" @click="closePicker">همهٔ محصولات</Link>
                        <Link v-for="item in categories" :key="item.id" :href="categoryUrl(item)"
                              :aria-current="item.id === category.id ? 'page' : undefined" @click="closePicker">
                            {{ item.name }}
                            <SvgComponent v-if="item.id === category.id" name="check" class="size-4" aria-hidden="true"/>
                        </Link>
                    </nav>
                </details>
            </div>

            <header class="category-hero">
                <img :src="category.icon || '/images/farm.jpg'" class="category-photo" alt=""
                     width="1200" height="420" fetchpriority="high">
                <div class="category-hero-copy">
                    <h1 id="category-title">{{ category.name }}</h1>
                    <p v-if="category.description">{{ category.description }}</p>
                </div>
            </header>

            <CatalogProductList id="category-results" :url="categoryUrl(category)" heading="محصولات این دسته"
                                empty-title="این دسته فعلاً محصولی ندارد"
                                :products="products" :filter="filter" :sort="sort"/>
        </main>
    </IndexLayout>
</template>

<style scoped>
.category-page {
    display: grid;
    width: 100%;
    min-width: 0;
    gap: clamp(.85rem, 2.2vw, 1.5rem);
    color: var(--store-ink);
}
.category-context { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .35rem .65rem; }
.category-breadcrumb { display: flex; flex-wrap: wrap; align-items: center; gap: .45rem; color: var(--store-muted); font-size: .79rem; }
.category-breadcrumb a { display: inline-flex; min-height: 2.75rem; align-items: center; }
.category-breadcrumb a:hover { color: var(--store-accent); text-decoration: underline; text-underline-offset: .2em; }

.category-picker { position: relative; z-index: 18; margin-inline-start: auto; }
.category-picker summary { display: flex; align-items: center; gap: .42rem; min-height: 2.75rem; padding-inline: .62rem; border: 1px solid var(--store-line); border-radius: .65rem; background: var(--store-card); color: var(--store-accent); cursor: pointer; font-size: .8rem; font-weight: 800; list-style: none; }
.category-picker summary::-webkit-details-marker { display: none; }
.category-picker summary:hover, .category-picker[open] summary { border-color: var(--store-accent); background: var(--store-soft); }
.picker-arrow { transform: rotate(-90deg); }
.category-picker[open] .picker-arrow { transform: rotate(90deg); }
.category-picker nav { position: absolute; inset-inline-end: 0; top: calc(100% + .35rem); display: grid; gap: .15rem; width: min(17rem, 87vw); max-height: min(58dvh, 23rem); overflow: auto; padding: .32rem; border: 1px solid var(--store-line); border-radius: .75rem; background: var(--store-card); box-shadow: 0 12px 30px #152b2122; }
.category-picker:not([open]) nav { display: none; }
.category-picker nav a { display: flex; min-height: 2.75rem; align-items: center; justify-content: space-between; gap: .5rem; border-radius: .5rem; padding: .4rem .6rem; font-size: .86rem; }
.category-picker nav a:hover, .category-picker nav a[aria-current="page"] { color: var(--store-accent); background: var(--store-soft); font-weight: 700; }

.category-hero {
    position: relative;
    isolation: isolate;
    display: grid;
    align-items: center;
    min-height: 7rem;
    overflow: hidden;
    border-radius: 1.05rem;
    background: #142b22;
    color: #fbfcf4;
}
.category-photo { position: absolute; z-index: -2; inset-block: 0; inset-inline-end: 0; width: 62%; height: 100%; object-fit: cover; object-position: center; }
.category-hero::after { position: absolute; z-index: -1; inset: 0; content: ""; background: linear-gradient(to left, #142b22 30%, #142b22f5 48%, #142b229e 72%, #142b2240); }
.category-hero-copy { display: grid; gap: .4rem; width: min(79%, 44rem); min-width: 0; padding: .85rem .92rem; }
.category-hero h1 { font-size: clamp(1.45rem, 5.8vw, 3.2rem); font-weight: 900; line-height: 1.25; overflow-wrap: anywhere; }
.category-hero p { color: #e4ecdf; font-size: .81rem; line-height: 1.75; overflow-wrap: anywhere; }

@media (min-width: 768px) {
    .category-hero { min-height: clamp(10.5rem, 17vw, 14rem); border-radius: 1.35rem; }
    .category-photo { width: 57%; }
    .category-hero::after { background: linear-gradient(to left, #142b22 34%, #142b22eb 47%, #142b2250 72%, #142b2210); }
    .category-hero-copy { width: min(59%, 44rem); padding: clamp(1.25rem, 3.5vw, 2.65rem); }
    .category-hero p { font-size: .96rem; }
    .category-page :deep(.catalog-toolbar) { width: fit-content; min-width: min(100%, 28rem); max-width: 100%; padding: 0; border: 0; background: transparent; box-shadow: none; }
    .category-page :deep(.catalog-controls) { flex: 1 1 28rem; }
}
</style>
