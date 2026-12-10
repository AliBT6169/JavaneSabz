<script setup>
import {computed} from "vue";
import {Head, Link, usePage} from "@inertiajs/vue3";
import IndexLayout from "@/Pages/IndexLyout.vue";
import CatalogPageIntro from "@/Pages/Components/Home/CatalogPageIntro.vue";
import CatalogCategoryLinks from "@/Pages/Components/Home/CatalogCategoryLinks.vue";
import CatalogProductList from "@/Pages/Components/Home/CatalogProductList.vue";

defineProps({
    data: {type: Object, required: true},
    filter: {type: String, required: true},
    sort: {type: String, required: true},
});

const page = usePage();
const categories = computed(() => page.props.site?.categories ?? []);
</script>

<template>
    <Head title="همهٔ محصولات"/>
    <IndexLayout>
        <main class="catalog-page" aria-labelledby="catalog-page-title">
            <CatalogPageIntro title="همهٔ محصولات" description="بذر، کود و ابزار کشاورزی" image="/images/tootfarangi.jpg"/>
            <CatalogCategoryLinks :categories="categories"/>
            <CatalogProductList id="catalog-products" :url="route('products.showAll')"
                                heading="فهرست محصولات" empty-title="فروشگاه فعلاً محصولی ندارد"
                                :products="data.All" :filter="filter" :sort="sort">
                <template #empty-action><Link :href="route('index')">بازگشت به صفحهٔ اصلی</Link></template>
            </CatalogProductList>
        </main>
    </IndexLayout>
</template>

<style scoped>
.catalog-page { display: grid; width: 100%; min-width: 0; gap: clamp(.85rem, 2.2vw, 1.5rem); }
</style>
