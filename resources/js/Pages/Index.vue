<script setup>
import {computed, onMounted} from "vue";
import {Head, Link} from "@inertiajs/vue3";
import IndexLayout from "@/Pages/IndexLyout.vue";
import CourseCard from "@/Pages/Components/Home/CourseCard.vue";
import LandingCollections from "@/Pages/Components/Home/LandingCollections.vue";
import LandingProductCard from "@/Pages/Components/Home/LandingProductCard.vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import {useAuthStore} from "@/Pages/Components/Helper/authStore.js";
import {useProductFavorites} from "@/Pages/Components/Helper/useProductFavorites.js";

const props = defineProps({
    indexData: {type: Object, required: true},
});

const auth = useAuthStore();
if (!props.indexData.isAuth) auth.$reset();

onMounted(async () => {
    if (!auth.user?.is_admin && auth.isAuthenticated && auth.Time + 1200000 < Date.now()) {
        auth.logout();
        await axios.post(route('logout'));
    }
});

const categories = computed(() => (props.indexData.categories ?? []).filter(category => category.slug));
const brands = computed(() => (props.indexData.brands?.data ?? []).filter(brand => brand.slug));
const courses = computed(() => props.indexData.courses?.data ?? []);
const sections = computed(() => {
    const byId = new Map((props.indexData.slider?.data ?? []).map(item => [item.id, item]));
    for (const banner of props.indexData.banners?.data ?? []) {
        if (!byId.has(banner.id)) {
            byId.set(banner.id, {
                id: banner.id,
                slug: banner.slug,
                name: banner.title,
                image: banner.icon,
                thumbnail: banner.thumbnail,
                description: banner.text,
            });
        }
    }
    return [
        {id: 'offers', title: 'پیشنهادهای فروشگاه', products: props.indexData.offSaleProducts?.data ?? []},
        {id: 'collections', title: 'مجموعه‌های فروشگاه', collections: [...byId.values()]},
        {id: 'featured', title: 'محصولات منتخب', products: props.indexData.specialProducts?.data ?? []},
        {id: 'best-sellers', title: 'پرفروش‌ها', products: props.indexData.saleFullProducts?.data ?? []},
    ].filter(section => (section.products ?? section.collections).length);
});

const number = new Intl.NumberFormat('fa-IR');
const {favorites, changingFavorites, toggleFavorite} = useProductFavorites();
</script>

<template>
    <Head title="فروشگاه محصولات کشاورزی"/>
    <IndexLayout landing>
        <main class="landing" aria-labelledby="landing-title">
            <section class="hero">
                <div class="hero-copy">
                    <h1 id="landing-title">فروشگاه محصولات کشاورزی جوانه سبز</h1>
                    <p class="hero-description">بذر، کود و ابزار آبیاری برای باغچه، گلخانه و مزرعه.</p>
                    <div class="hero-actions">
                        <Link :href="route('products.showAll')" class="hero-primary">
                            مشاهده محصولات
                            <SvgComponent name="arrow-left" class="size-4"/>
                        </Link>
                        <a v-if="categories.length" href="#shop-categories" class="hero-secondary">مرور دسته‌ها</a>
                        <Link v-else :href="route('searchPage')" class="hero-secondary">جستجوی محصول</Link>
                        <Link v-if="courses.length" :href="route('courses.index')" class="hero-secondary">آموزش‌های کشاورزی</Link>
                    </div>
                </div>
                <div class="hero-visual">
                    <picture>
                        <source srcset="/images/farm.webp" type="image/webp">
                        <img src="/images/farm.jpg" width="822" height="422" alt="تراکتور در میان مزرعه در غروب"
                             fetchpriority="high">
                    </picture>
                </div>
            </section>

            <section v-if="categories.length" id="shop-categories" class="landing-section" aria-labelledby="categories-title">
                <div class="section-heading">
                    <h2 id="categories-title">بر اساس دسته خرید کنید</h2>
                </div>
                <ul class="category-grid">
                    <li v-for="category in categories" :key="category.id">
                        <Link :href="route('categories.products.show', {id: category.id, slug: category.slug})" class="category-card">
                            <img :src="category.thumbnail || category.icon || '/images/default/product.png'" alt="" width="68" height="68" loading="lazy">
                            <div class="min-w-0">
                                <h3>{{ category.name }}</h3>
                                <p>{{ number.format(category.productsQuantity) }} محصول</p>
                            </div>
                            <SvgComponent name="arrow-left" class="mr-auto size-4 shrink-0" aria-hidden="true"/>
                        </Link>
                    </li>
                </ul>
            </section>

            <section v-for="section in sections" :key="section.id" :id="section.id"
                     class="landing-section" :aria-labelledby="section.id + '-title'">
                <div class="section-heading">
                    <h2 :id="section.id + '-title'">{{ section.title }}</h2>
                    <Link v-if="section.products" :href="route('products.showAll')" class="section-link">
                        همه محصولات
                        <SvgComponent name="arrow-left" class="size-4" aria-hidden="true"/>
                    </Link>
                </div>
                <ul v-if="section.products" class="product-grid">
                    <li v-for="product in section.products" :key="product.id">
                        <LandingProductCard :product="product" :liked="favorites[product.id] ?? product.is_liked"
                                            :changing-favorite="changingFavorites[product.id]"
                                            @toggle-favorite="toggleFavorite(product)"/>
                    </li>
                </ul>
                <LandingCollections v-else :collections="section.collections"/>
            </section>

            <section v-if="courses.length" class="landing-section" aria-labelledby="latest-courses-title">
                <div class="section-heading">
                    <h2 id="latest-courses-title">تازه‌ترین آموزش‌ها</h2>
                    <Link :href="route('courses.index')" class="section-link">
                        همهٔ آموزش‌ها
                        <SvgComponent name="arrow-left" class="size-4" aria-hidden="true"/>
                    </Link>
                </div>
                <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <li v-for="course in courses" :key="course.id" class="min-w-0">
                        <CourseCard :course="course"/>
                    </li>
                </ul>
            </section>

            <section v-if="brands.length" class="landing-section" aria-labelledby="brands-title">
                <div class="section-heading"><h2 id="brands-title">برندهای منتخب</h2></div>
                <ul class="brand-grid">
                    <li v-for="brand in brands" :key="brand.id">
                        <Link :href="route('brands.products.show', {id: brand.id, slug: brand.slug})" class="brand-card">
                            <img :src="brand.thumbnail || brand.icon || '/images/default/logo.png'" alt="" width="48" height="48" loading="lazy">
                            <h3>{{ brand.name }}</h3>
                        </Link>
                    </li>
                </ul>
            </section>
        </main>
    </IndexLayout>
</template>

<style scoped>
.landing {
    width: 100%;
    --landing-ink: #172f25;
    --landing-muted: #526357;
    --landing-card: #fff;
    --landing-line: #e2e7db;
    --landing-accent: #1c6040;
    color: var(--landing-ink);
}

:global(.dark .landing) {
    --landing-ink: #edf4ec;
    --landing-muted: #b7c8b9;
    --landing-card: #202f27;
    --landing-line: #35493b;
    --landing-accent: #a4d8ac;
}

.hero {
    display: grid;
    grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.06fr);
    min-height: 24rem;
    overflow: hidden;
    border-radius: 2rem;
    background: #12392b;
    color: #f9f8ed;
}

.hero-copy {
    z-index: 1;
    align-self: center;
    padding: clamp(2rem, 4vw, 3rem) clamp(2rem, 5vw, 4.5rem);
}

.hero h1 { margin: .85rem 0 1rem; font-size: clamp(2.15rem, 4vw, 4.5rem); font-weight: 900; line-height: 1.18; }
.hero-description { color: #e0ead8; font-size: clamp(.95rem, 1.3vw, 1.125rem); line-height: 1.9; }
.hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: .75rem; margin-top: 1.5rem; }

.hero-primary, .hero-secondary {
    display: inline-flex;
    min-height: 2.875rem;
    align-items: center;
    justify-content: center;
    gap: .6rem;
    border-radius: .75rem;
    padding: .6rem .9rem;
    font-weight: 700;
    font-size: .875rem;
    transition: background-color .18s ease;
}

.hero-primary { background: #e4efae; color: #193628; }
.hero-primary:hover { background: #f3facf; }
.hero-secondary { border: 1px solid #a1bba4; color: #f9f8ed; }
.hero-secondary:hover { background: #285643; }

.hero-visual { position: relative; min-width: 0; }
.hero-visual img { position: absolute; width: 100%; height: 100%; object-fit: cover; object-position: 45% center; }
.hero-visual::after { position: absolute; inset: 0; background: linear-gradient(to left, #12392b, transparent 31%); content: ""; }

.landing-section { margin-top: clamp(2.5rem, 5vw, 4.5rem); scroll-margin-top: 5.25rem; }
#shop-categories { margin-top: clamp(1.75rem, 4vw, 3rem); }
.section-heading { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: .5rem 1rem; margin-bottom: 1rem; }
.section-heading h2 { font-size: clamp(1.45rem, 2.55vw, 2.15rem); font-weight: 900; line-height: 1.35; }
.section-link { display: inline-flex; min-height: 2.75rem; align-items: center; gap: .4rem; color: var(--landing-accent); font-size: .9rem; font-weight: 700; }
.section-link:hover { text-decoration: underline; }

.category-grid, .product-grid, .brand-grid { display: grid; gap: clamp(.7rem, 1.55vw, 1.2rem); }
.category-grid { grid-template-columns: repeat(auto-fit, minmax(min(100%, 15.5rem), 1fr)); }
.product-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.brand-grid { grid-template-columns: repeat(auto-fill, minmax(min(100%, 10rem), 1fr)); }

.category-card, .brand-card {
    display: flex;
    height: 100%;
    align-items: center;
    gap: .8rem;
    padding: .75rem;
    border: 1px solid var(--landing-line);
    border-radius: 1rem;
    background: var(--landing-card);
    transition: border-color .2s ease;
}

.category-card:hover, .brand-card:hover { border-color: var(--landing-accent); }
.category-card h3, .brand-card h3 { font-weight: 700; }
.category-card p { margin-top: .15rem; color: var(--landing-muted); font-size: .8rem; }
.category-card img { width: 3.75rem; height: 3.75rem; flex-shrink: 0; border-radius: .65rem; object-fit: cover; }
.brand-card img { width: 2.65rem; height: 2.65rem; flex-shrink: 0; border-radius: .5rem; object-fit: cover; }

.landing :focus-visible { outline: 2px solid #41835c; outline-offset: 3px; }
.hero :focus-visible { outline: 2px solid #dcec9e; outline-offset: -4px; }

@media (max-width: 767px) {
    .hero { grid-template-columns: minmax(0, 1fr); min-height: 0; border-radius: 1.5rem; }
    .hero-copy { padding: clamp(1.35rem, 5vw, 2.5rem); }
    .hero h1 { font-size: clamp(2.75rem, 7.5vw, 4.5rem); }
    .hero-visual { min-height: clamp(10rem, 48vw, 15rem); }
    .hero-visual::after { background: linear-gradient(#12392b, transparent 34%); }
    .product-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .brand-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (prefers-reduced-motion: reduce) {
    .landing * { transition: none; }
}
</style>
