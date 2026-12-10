<script setup>
import {computed, nextTick, ref, watch} from "vue";
import {Link} from "@inertiajs/vue3";
import {onClickOutside} from "@vueuse/core";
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
    defaultSort: {type: String, default: "popular"},
});

const filters = [
    {value: "all", label: "همهٔ محصولات"},
    {value: "available", label: "فقط موجود"},
    {value: "discounted", label: "تخفیف‌دار"},
    {value: "featured", label: "محصولات ویژه"},
];
const sorts = [
    {value: "popular", label: "پرفروش‌ترین"},
    {value: "newest", label: "جدیدترین"},
    {value: "price-asc", label: "کمترین قیمت"},
    {value: "price-desc", label: "بیشترین قیمت"},
];

const filterLabel = computed(() => filters.find(item => item.value === props.filter)?.label ?? filters[0].label);
const sortLabel = computed(() => sorts.find(item => item.value === props.sort)?.label ?? sorts[0].label);
const changed = computed(() => props.filter !== "all" || props.sort !== props.defaultSort);
const results = ref(null);
const controls = ref(null);
const filterMenu = ref(null);
const sortMenu = ref(null);

function selectionUrl(filter = props.filter, sort = props.sort) {
    const target = new URL(props.url);
    target.searchParams.delete("page");
    if (filter === "all") target.searchParams.delete("filter");
    else target.searchParams.set("filter", filter);
    if (sort === props.defaultSort) target.searchParams.delete("sort");
    else target.searchParams.set("sort", sort);
    return target.href;
}

function closeMenus() {
    if (filterMenu.value) filterMenu.value.open = false;
    if (sortMenu.value) sortMenu.value.open = false;
}

function closeOther(event, other) {
    if (event.currentTarget.open && other) other.open = false;
}

function closeKeyboard(event) {
    const open = event.currentTarget.querySelector("details[open]");
    if (open) {
        open.open = false;
        open.querySelector("summary")?.focus();
    }
}

async function showResults() {
    closeMenus();
    await nextTick();
    results.value?.focus({preventScroll: true});
    results.value?.scrollIntoView({block: "start"});
}

onClickOutside(controls, closeMenus);
watch([() => props.url, () => props.filter, () => props.sort, () => props.products.meta.current_page], closeMenus);

const {favorites, changingFavorites, toggleFavorite} = useProductFavorites();
const number = new Intl.NumberFormat("fa-IR");
</script>

<template>
    <section ref="results" class="catalog-results" aria-labelledby="catalog-results-title" tabindex="-1">
        <div class="catalog-result-heading">
            <h2 id="catalog-results-title">{{ heading }}</h2>
            <p role="status">{{ number.format(products.meta.total) }} نتیجه</p>
        </div>

        <div class="catalog-toolbar">
            <div ref="controls" class="catalog-controls" @keydown.esc.stop="closeKeyboard">
                <details ref="filterMenu" class="catalog-control" @toggle="closeOther($event, sortMenu)">
                    <summary>
                        <SvgComponent name="settings" class="control-icon size-5" aria-hidden="true"/>
                        <span><span class="control-label">فیلتر</span><strong>{{ filterLabel }}</strong></span>
                        <SvgComponent name="chev-left" class="control-arrow size-3" aria-hidden="true"/>
                    </summary>
                    <ul class="catalog-options" aria-label="گزینه‌های فیلتر">
                        <li v-for="option in filters" :key="option.value">
                            <Link :href="selectionUrl(option.value)" :aria-current="option.value === filter ? 'page' : undefined"
                                  preserve-state preserve-scroll @success="showResults">
                                {{ option.label }}
                                <SvgComponent v-if="option.value === filter" name="check" class="size-4" aria-hidden="true"/>
                            </Link>
                        </li>
                    </ul>
                </details>

                <details ref="sortMenu" class="catalog-control" @toggle="closeOther($event, filterMenu)">
                    <summary>
                        <SvgComponent name="list" class="control-icon size-5" aria-hidden="true"/>
                        <span><span class="control-label">مرتب‌سازی</span><strong>{{ sortLabel }}</strong></span>
                        <SvgComponent name="chev-left" class="control-arrow size-3" aria-hidden="true"/>
                    </summary>
                    <ul class="catalog-options" aria-label="گزینه‌های مرتب‌سازی">
                        <li v-for="option in sorts" :key="option.value">
                            <Link :href="selectionUrl(filter, option.value)" :aria-current="option.value === sort ? 'page' : undefined"
                                  preserve-state preserve-scroll @success="showResults">
                                {{ option.label }}
                                <SvgComponent v-if="option.value === sort" name="check" class="size-4" aria-hidden="true"/>
                            </Link>
                        </li>
                    </ul>
                </details>
            </div>

            <Link v-if="changed" class="catalog-reset" :href="selectionUrl('all', defaultSort)" preserve-state preserve-scroll
                  title="بازنشانی فیلتر و مرتب‌سازی" aria-label="بازنشانی فیلتر و مرتب‌سازی" @success="showResults">
                <SvgComponent name="close" class="size-4" aria-hidden="true"/>
                <span>بازنشانی</span>
            </Link>
        </div>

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
                <Link :href="selectionUrl()" preserve-state preserve-scroll @success="showResults">بازگشت به صفحهٔ اول</Link>
            </template>
            <template v-else-if="filter !== 'all'">
                <h3>محصولی با این فیلتر پیدا نشد</h3>
                <Link :href="selectionUrl('all')" preserve-state preserve-scroll @success="showResults">برداشتن فیلتر</Link>
            </template>
            <template v-else>
                <h3>{{ emptyTitle }}</h3>
                <slot name="empty-action">
                    <Link :href="route('products.showAll')">مرور فروشگاه</Link>
                </slot>
            </template>
        </div>

        <nav v-if="products.meta.last_page > 1" class="catalog-pagination" aria-label="صفحه‌بندی محصولات">
            <Link v-if="products.links.prev" :href="products.links.prev" rel="prev"
                  preserve-state preserve-scroll @success="showResults">
                <SvgComponent name="chev-right" class="size-4" aria-hidden="true"/> قبلی
            </Link>
            <span>صفحهٔ {{ number.format(products.meta.current_page) }} از {{ number.format(products.meta.last_page) }}</span>
            <Link v-if="products.links.next" :href="products.links.next" rel="next"
                  preserve-state preserve-scroll @success="showResults">
                بعدی <SvgComponent name="chev-left" class="size-4" aria-hidden="true"/>
            </Link>
        </nav>
    </section>
</template>

<style scoped>
.catalog-results { min-width: 0; scroll-margin-top: .6rem; }
.catalog-results:focus { outline: none; }
.catalog-result-heading { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: .35rem; margin-bottom: .45rem; }
.catalog-result-heading h2 { font-size: clamp(1.12rem, 2.15vw, 1.65rem); font-weight: 900; }
.catalog-result-heading p { color: var(--store-muted); font-size: .79rem; white-space: nowrap; }
.catalog-toolbar { position: sticky; z-index: 12; top: .25rem; display: flex; align-items: center; gap: .35rem; padding: .3rem; margin-bottom: .7rem; border: 1px solid var(--store-line); border-radius: .85rem; background: var(--store-card); box-shadow: 0 3px 12px #16342612; }
.catalog-controls { display: grid; flex: 1; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .35rem; min-width: 0; }
.catalog-control { min-width: 0; }
.catalog-control summary { display: flex; align-items: center; gap: .35rem; min-height: 2.75rem; min-width: 0; padding: .25rem .4rem; border: 1px solid var(--store-line); border-radius: .63rem; background: var(--store-card); color: var(--store-ink); cursor: pointer; list-style: none; }
.catalog-control summary::-webkit-details-marker { display: none; }
.catalog-control summary > span { display: grid; gap: .05rem; min-width: 0; }
.catalog-control strong { font-size: clamp(.72rem, 2.75vw, .87rem); line-height: 1.45; }
.control-label { color: var(--store-muted); font-size: .67rem; line-height: 1.25; }
.control-icon { color: var(--store-accent); flex-shrink: 0; }
.control-arrow { margin-inline-start: auto; flex-shrink: 0; color: var(--store-accent); transform: rotate(-90deg); }
.catalog-control[open] summary, .catalog-control summary:hover { background: var(--store-soft); border-color: var(--store-accent); }
.catalog-control[open] .control-arrow { transform: rotate(90deg); }
.catalog-options { position: absolute; z-index: 1; inset-inline: .3rem; top: calc(100% + .26rem); display: grid; gap: .2rem; max-height: min(60dvh, 18rem); overflow-y: auto; padding: .35rem; border: 1px solid var(--store-line); border-radius: .85rem; background: var(--store-card); box-shadow: 0 12px 30px #152b2122; }
.catalog-control:not([open]) .catalog-options { display: none; }
.catalog-options a { display: flex; justify-content: space-between; align-items: center; min-height: 2.75rem; padding: .35rem .65rem; border-radius: .6rem; color: var(--store-ink); font-size: .87rem; }
.catalog-options a:hover, .catalog-options a[aria-current="page"] { color: var(--store-accent); background: var(--store-soft); }
.catalog-options a[aria-current="page"] { font-weight: 800; }
.catalog-reset { display: inline-flex; flex: 0 0 2.75rem; min-height: 2.75rem; justify-content: center; align-items: center; gap: .35rem; border: 1px solid var(--store-line); border-radius: .63rem; color: var(--store-accent); font-size: .82rem; font-weight: 800; }
.catalog-reset:hover { background: var(--store-soft); }
.catalog-reset span { display: none; }
.catalog-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(.5rem, 1.7vw, 1rem); }
.catalog-empty { display: grid; justify-items: center; gap: .55rem; border: 1px solid var(--store-line); border-radius: .95rem; padding: clamp(1.4rem, 4vw, 2.5rem) 1rem; background: var(--store-card); text-align: center; }
.catalog-empty h3 { font-weight: 800; }
.catalog-empty svg, .catalog-empty a, .catalog-pagination a { color: var(--store-accent); }
.catalog-empty :deep(a) { min-height: 2.75rem; display: inline-flex; align-items: center; font-weight: 800; }
.catalog-empty a:hover, .catalog-pagination a:hover { text-decoration: underline; }
.catalog-pagination { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .5rem; margin-top: 1rem; }
.catalog-pagination a { display: inline-flex; min-height: 2.75rem; align-items: center; gap: .3rem; padding: .4rem .65rem; border: 1px solid var(--store-line); border-radius: .65rem; background: var(--store-card); }
.catalog-pagination span { color: var(--store-muted); font-size: .8rem; }
@media (max-width: 358px) {
    .catalog-toolbar .control-icon { display: none; }
}
@media (min-width: 600px) {
    .catalog-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 768px) {
    .catalog-results { scroll-margin-top: 5rem; }
    .catalog-toolbar { position: relative; top: auto; justify-content: space-between; padding: .4rem; margin-bottom: .85rem; }
    .catalog-controls { flex: 0 1 32rem; }
    .catalog-control { position: relative; }
    .catalog-control summary { gap: .55rem; padding-inline: .6rem; }
    .catalog-options { inset-inline: 0; }
    .catalog-reset { flex-basis: auto; padding-inline: .65rem; }
    .catalog-reset span { display: inline; }
}
@media (min-width: 960px) {
    .catalog-grid { grid-template-columns: repeat(var(--catalog-columns, 4), minmax(0, 1fr)); }
}
</style>
