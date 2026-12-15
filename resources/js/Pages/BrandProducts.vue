<script setup>
import {computed} from "vue";
import {Link} from "@inertiajs/vue3";
import IndexLayout from "@/Pages/IndexLyout.vue";
import CatalogProductList from "@/Pages/Components/Home/CatalogProductList.vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";

const props = defineProps({
    brand: {type: Object, required: true},
    counts: {type: Object, required: true},
    otherBrands: {type: Object, required: true},
    products: {type: Object, required: true},
    filter: {type: String, required: true},
    sort: {type: String, required: true},
});

const currentBrand = computed(() => props.brand.data);
const brandUrl = (brand) => route('brands.products.show', {id: brand.id, slug: brand.slug});
const catalogUrl = computed(() => brandUrl(currentBrand.value));
const number = new Intl.NumberFormat('fa-IR');
</script>

<template>
    <IndexLayout>
        <main class="brand-page" aria-labelledby="brand-title">
            <nav class="brand-breadcrumb" aria-label="مسیر صفحه">
                <ol>
                    <li><Link :href="route('index')">خانه</Link></li>
                    <li>
                        <SvgComponent name="chev-left" class="size-3" aria-hidden="true"/>
                        <Link :href="route('products.showAll')">محصولات</Link>
                    </li>
                    <li>
                        <SvgComponent name="chev-left" class="size-3" aria-hidden="true"/>
                        <span aria-current="page">{{ currentBrand.name }}</span>
                    </li>
                </ol>
            </nav>

            <header class="brand-showcase">
                <div class="brand-showcase-copy">
                    <div class="brand-identity">
                        <div class="brand-mark">
                            <img v-if="currentBrand.icon" :src="currentBrand.icon" alt="" width="68" height="68">
                            <SvgComponent v-else name="brands" class="size-8" aria-hidden="true"/>
                        </div>
                        <p>ویترین برند</p>
                    </div>
                    <h1 id="brand-title">{{ currentBrand.name }}</h1>
                    <a class="brand-primary" href="#brand-products">
                        مشاهدهٔ محصولات
                        <SvgComponent name="chev-left" class="size-4 -rotate-90" aria-hidden="true"/>
                    </a>
                </div>
                <div class="brand-cover">
                    <picture>
                        <source srcset="/images/farmer-tractor-farm.webp" type="image/webp">
                        <img src="/images/farmer-tractor-farm.jpg" alt="" width="1920" height="1371" fetchpriority="high">
                    </picture>
                </div>
            </header>

            <dl class="brand-metrics" aria-label="آمار محصولات برند">
                <div>
                    <dt><SvgComponent name="products" class="metric-icon size-5" aria-hidden="true"/> محصولات برند</dt>
                    <dd>{{ number.format(counts.products) }}</dd>
                </div>
                <div>
                    <dt><SvgComponent name="tick" class="metric-icon size-5" aria-hidden="true"/> تنوع موجود</dt>
                    <dd>{{ number.format(counts.available) }}</dd>
                </div>
                <div>
                    <dt><SvgComponent name="card" class="metric-icon size-5" aria-hidden="true"/> تنوع تخفیف‌دار</dt>
                    <dd>{{ number.format(counts.discounted) }}</dd>
                </div>
            </dl>

            <CatalogProductList id="brand-products" class="brand-catalog" :url="catalogUrl"
                                :heading="'محصولات ' + currentBrand.name"
                                empty-title="این برند فعلاً محصولی ندارد" :products="products"
                                :filter="filter" :sort="sort"/>

            <section v-if="otherBrands.data.length" class="brand-discovery" aria-labelledby="other-brands-title">
                <h2 id="other-brands-title">برندهای دیگر</h2>
                <ul>
                    <li v-for="item in otherBrands.data" :key="item.id">
                        <Link :href="brandUrl(item)" class="brand-link">
                            <span class="brand-link-icon">
                                <img v-if="item.icon" :src="item.icon" alt="" width="48" height="48" loading="lazy">
                                <SvgComponent v-else name="brands" class="size-6" aria-hidden="true"/>
                            </span>
                            <span>{{ item.name }}</span>
                            <SvgComponent name="arrow-left" class="mr-auto size-4 shrink-0" aria-hidden="true"/>
                        </Link>
                    </li>
                </ul>
            </section>
        </main>
    </IndexLayout>
</template>

<style scoped>
.brand-page { width: 100%; }
.brand-breadcrumb { margin-bottom: .85rem; color: var(--store-muted); font-size: .82rem; }
.brand-breadcrumb ol, .brand-breadcrumb li { display: flex; flex-wrap: wrap; align-items: center; gap: .45rem; }
.brand-breadcrumb [aria-current] { color: var(--store-ink); font-weight: 800; }
.brand-breadcrumb a:hover { color: var(--store-accent); text-decoration: underline; }

.brand-showcase {
    display: grid;
    grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr);
    min-height: clamp(18rem, 28vw, 23rem);
    padding: .6rem;
    overflow: hidden;
    border-radius: 1.6rem;
    background: radial-gradient(ellipse at 87% 90%, #224735, transparent 53%), #102c23;
    color: #fcfcf1;
}
.brand-showcase-copy { padding: clamp(1.25rem, 4vw, 3.6rem); align-self: center; }
.brand-identity { display: flex; align-items: center; gap: .65rem; color: #d7e9ae; font-size: .85rem; font-weight: 800; }
.brand-mark { display: grid; width: clamp(2.65rem, 4.7vw, 3.75rem); height: clamp(2.65rem, 4.7vw, 3.75rem); place-items: center; overflow: hidden; border: 1px solid #ecf0d7b3; border-radius: .7rem; background: #ecf0d7; color: #183c2d; }
.brand-mark img { width: 100%; height: 100%; object-fit: contain; }
.brand-showcase h1 { margin-block: .7rem 1.1rem; font-size: clamp(2.6rem, 6vw, 5.2rem); font-weight: 900; line-height: 1.14; overflow-wrap: anywhere; }
.brand-primary { display: inline-flex; min-height: 2.85rem; align-items: center; gap: .65rem; padding-inline: .85rem; border-radius: .7rem; color: #183c2d; background: #e4efae; font-size: .88rem; font-weight: 900; }
.brand-primary:hover { background: #f2f7ce; }
.brand-showcase :focus-visible { outline-color: #e4efae; }

.brand-cover { position: relative; isolation: isolate; min-width: 0; overflow: hidden; border-radius: 1rem 2.5rem 1rem 1rem; }
.brand-cover img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 52% 54%; }
.brand-cover::after { position: absolute; inset: 0; background: linear-gradient(155deg, #102c2380 0%, transparent 52%, #183a211a 100%); content: ""; }

.brand-metrics { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin-block: .75rem clamp(2rem, 4vw, 3.4rem); border: 1px solid var(--store-line); border-radius: 1rem; background: var(--store-card); }
.brand-metrics div { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .5rem; min-width: 0; padding: clamp(.85rem, 2.5vw, 1.5rem); }
.brand-metrics div + div { border-inline-start: 1px solid var(--store-line); }
.brand-metrics dt { display: flex; min-width: 0; align-items: center; gap: .5rem; color: var(--store-muted); font-size: clamp(.72rem, 1.4vw, .95rem); font-weight: 700; }
.metric-icon { flex-shrink: 0; color: var(--store-accent); }
.brand-metrics dd { color: var(--store-ink); font-size: clamp(1.45rem, 2.8vw, 2.45rem); font-weight: 900; line-height: 1; }

.brand-catalog { --catalog-columns: 4; }
.brand-discovery { margin-top: clamp(2rem, 4vw, 3.5rem); padding-top: 1.3rem; border-top: 1px solid var(--store-line); }
.brand-discovery h2 { margin-bottom: .85rem; font-size: clamp(1.25rem, 2.2vw, 1.7rem); font-weight: 900; }
.brand-discovery ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 12rem), 1fr)); gap: .75rem; }
.brand-link { display: flex; min-height: 3.75rem; align-items: center; gap: .7rem; padding: .65rem; border: 1px solid var(--store-line); border-radius: .85rem; background: var(--store-card); font-weight: 800; }
.brand-link:hover { border-color: var(--store-accent); color: var(--store-accent); }
.brand-link-icon { display: grid; width: 2.65rem; height: 2.65rem; flex-shrink: 0; place-items: center; overflow: hidden; border-radius: .5rem; background: var(--store-soft); }
.brand-link-icon img { width: 100%; height: 100%; object-fit: contain; }

@media (max-width: 767px) {
    .brand-showcase { grid-template-columns: minmax(0, 1fr); min-height: 0; border-radius: 1.25rem; }
    .brand-showcase-copy { padding: .9rem .9rem 1.15rem; }
    .brand-showcase h1 { font-size: clamp(2.25rem, 9vw, 3.75rem); }
    .brand-cover { min-height: clamp(8.5rem, 39vw, 15rem); border-radius: .8rem 1.5rem .8rem .8rem; }
    .brand-cover img { object-position: center 47%; }
    .brand-metrics div { flex-direction: column-reverse; align-items: start; padding: .65rem .5rem; }
    .metric-icon { display: none; }
    .brand-discovery ul { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
