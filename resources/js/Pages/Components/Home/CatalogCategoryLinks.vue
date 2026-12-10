<script setup>
import {Link} from "@inertiajs/vue3";
import SvgComponent from "@/Pages/Components/svg-component.vue";

defineProps({
    categories: {type: Array, required: true},
});
</script>

<template>
    <nav v-if="categories.length" class="catalog-categories" aria-labelledby="catalog-category-title">
        <h2 id="catalog-category-title"><SvgComponent name="categories" class="size-4" aria-hidden="true"/> دسته‌بندی‌ها</h2>
        <ul>
            <li>
                <Link :href="route('products.showAll')" aria-current="page">همه</Link>
            </li>
            <li v-for="item in categories" :key="item.id">
                <Link :href="route('categories.products.show', {id: item.id, slug: item.slug})">
                    {{ item.name }}
                </Link>
            </li>
        </ul>
    </nav>
</template>

<style scoped>
.catalog-categories { min-width: 0; }
.catalog-categories h2 { display: flex; align-items: center; gap: .35rem; font-size: .89rem; font-weight: 900; }
.catalog-categories h2 svg { color: var(--store-accent); }
.catalog-categories ul { display: flex; gap: .35rem; min-width: 0; overflow-x: auto; padding: .35rem .18rem .45rem; scrollbar-width: thin; }
.catalog-categories li { flex: 0 0 auto; }
.catalog-categories a { display: inline-flex; align-items: center; min-height: 2.75rem; padding: .3rem .6rem; white-space: nowrap; border: 1px solid var(--store-line); border-radius: .63rem; color: var(--store-ink); background: var(--store-card); font-size: .81rem; font-weight: 700; }
.catalog-categories a:hover, .catalog-categories a[aria-current="page"] { color: var(--store-accent); border-color: var(--store-accent); background: var(--store-soft); }
@media (min-width: 768px) {
    .catalog-categories { display: flex; gap: .7rem; align-items: baseline; }
    .catalog-categories h2 { flex-shrink: 0; }
    .catalog-categories ul { flex-wrap: wrap; }
}
</style>
