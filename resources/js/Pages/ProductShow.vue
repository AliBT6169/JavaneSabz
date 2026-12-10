<script setup>
import axios from "axios";
import {Head, Link} from "@inertiajs/vue3";
import {computed, ref, watch} from "vue";
import {useIntersectionObserver} from "@vueuse/core";
import {useToast} from "vue-toastification";
import {Carousel, Slide} from "vue3-carousel";
import "vue3-carousel/carousel.css";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import IndexLayout from "@/Pages/IndexLyout.vue";
import LandingProductCard from "@/Pages/Components/Home/LandingProductCard.vue";
import Comments from "@/Pages/Components/Home/Comments.vue";
import {useAuthStore} from "@/Pages/Components/Helper/authStore.js";
import {useProductFavorites} from "@/Pages/Components/Helper/useProductFavorites.js";
import {errorMessage} from "@/Pages/Components/Helper/requestError.js";

const props = defineProps({
    productData: {type: Object, required: true},
    productSlug: {type: String, required: true},
    categorySlug: {type: String, required: true},
    variants: {type: Array, required: true},
});

const auth = useAuthStore();
const {favorites, changingFavorites, toggleFavorite} = useProductFavorites();
const number = new Intl.NumberFormat("fa-IR");
const ratingNumber = new Intl.NumberFormat("fa-IR", {maximumFractionDigits: 1});
const product = computed(() => props.productData.data);
const images = computed(() => {
    const gallery = product.value.images.filter(item => item.image).map(item => item.image);
    return gallery.length ? gallery : ["/images/default/product.png"];
});
const activeImage = ref(0);
const price = computed(() => product.value.sale_price ?? product.value.price);
const discounted = computed(() => price.value != null && Number(product.value.price) > Number(price.value));
const available = computed(() => Number(product.value.quantity) > 0);
const canBuy = computed(() => available.value && price.value != null);
const cartBusy = computed(() => Boolean(auth.cartBusy[`add-${product.value.id}`]));
const addedProduct = ref(null);
const justAdded = computed(() => auth.isAuthenticated && addedProduct.value === product.value.id);
const mainButton = ref(null);
const mainButtonVisible = ref(true);
useIntersectionObserver(mainButton, ([entry]) => {
    mainButtonVisible.value = entry.intersectionRatio >= 0.75;
}, {threshold: 0.75, rootMargin: "0px 0px -120px 0px"});

const related = computed(() => {
    const variantIds = new Set(props.variants.map(variant => variant.id));
    return product.value.sameProducts.filter(item => !variantIds.has(item.id));
});
const hasDetails = computed(() => Boolean(product.value.description || product.value.equipments.length));
const score = ref(product.value.rate);
const ratingBusy = ref(false);
const selectedScore = ref(null);
watch(() => props.productData, () => {
    activeImage.value = 0;
    score.value = product.value.rate;
    selectedScore.value = null;
    addedProduct.value = null;
});

const categoryUrl = computed(() => route("categories.products.show", {
    id: product.value.category.id,
    slug: props.categorySlug,
}));

async function addToCart() {
    const id = product.value.id;
    if (await auth.addToCart(id)) addedProduct.value = id;
}

async function rate(value) {
    if (ratingBusy.value) return;
    const id = product.value.id;
    ratingBusy.value = true;
    try {
        const {data} = await axios.post(route("product.rate.store"), {id, rate: value});
        if (id === product.value.id) {
            score.value = Number(data.rate);
            selectedScore.value = value;
        }
        useToast().success("امتیاز شما ثبت شد.");
    } catch (error) {
        useToast().error(errorMessage(error));
    } finally {
        ratingBusy.value = false;
    }
}
</script>

<template>
    <Head :title="product.name"/>
    <IndexLayout :purchase-dock="canBuy">
        <main class="product-page">
            <nav class="crumbs" aria-label="مسیر صفحه">
                <Link :href="route('index')">خانه</Link>
                <SvgComponent name="chev-left" class="size-3" aria-hidden="true"/>
                <Link :href="route('products.showAll')">محصولات</Link>
                <SvgComponent name="chev-left" class="size-3" aria-hidden="true"/>
                <Link :href="categoryUrl">{{ product.category.name }}</Link>
            </nav>

            <div class="product-hero">
                <section class="gallery" aria-label="تصاویر محصول">
                    <div class="gallery-cover">
                        <Carousel v-if="images.length > 1" v-model="activeImage" :items-to-show="1" dir="rtl"
                                  :wrap-around="false" :mouse-drag="true" :touch-drag="true" :transition="240">
                            <Slide v-for="(src, index) in images" :key="index">
                                <img class="main-image" :src="src" :alt="product.name + '، تصویر ' + number.format(index + 1)"
                                     width="640" height="560" :loading="index === 0 ? 'eager' : 'lazy'"
                                     :fetchpriority="index === 0 ? 'high' : undefined">
                            </Slide>
                        </Carousel>
                        <img v-else class="main-image" :src="images[0]" :alt="product.name"
                             width="640" height="560" fetchpriority="high">

                        <span v-if="discounted && canBuy && product.off_sale > 0" class="discount">
                            {{ number.format(product.off_sale) }}٪ تخفیف
                        </span>
                        <button class="favorite" type="button" :disabled="changingFavorites[product.id]"
                                :aria-pressed="favorites[product.id] ?? product.is_liked"
                                :aria-label="(favorites[product.id] ?? product.is_liked) ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'"
                                @click="toggleFavorite(product)">
                            <SvgComponent name="like" class="size-5" aria-hidden="true"/>
                        </button>
                    </div>
                    <div v-if="images.length > 1" class="thumbnail-list" role="group" aria-label="انتخاب تصویر">
                        <button v-for="(src, index) in images" :key="index" class="thumbnail" type="button"
                                :aria-label="'نمایش تصویر ' + number.format(index + 1)"
                                :aria-pressed="activeImage === index" @click="activeImage = index">
                            <img :src="src" alt="" width="58" height="58" loading="lazy">
                        </button>
                    </div>
                </section>

                <section class="purchase" aria-labelledby="product-name">
                    <div class="product-intro">
                        <p class="brand">{{ product.brand.name }}</p>
                        <h1 id="product-name">{{ product.name }}</h1>
                        <div class="product-meta">
                            <a class="review-link" href="#reviews">
                                <SvgComponent name="star" class="size-4" aria-hidden="true"/>
                                <span v-if="score > 0">{{ ratingNumber.format(score) }} از ۵</span>
                                <span v-else>ثبت امتیاز</span>
                                <span class="review-count">({{ number.format(product.comments.length) }} نظر)</span>
                            </a>
                            <a v-if="hasDetails" href="#details">مشخصات محصول</a>
                        </div>
                    </div>

                    <div class="purchase-details">
                        <div v-if="variants.length > 1" class="variants">
                            <h2>انتخاب اندازه یا بسته‌بندی</h2>
                            <div class="variant-options">
                                <Link v-for="(variant, index) in variants" :key="variant.id"
                                      :href="route('ProductShow', {id: variant.id, slug: productSlug})"
                                      :aria-current="variant.id === product.id ? 'page' : undefined">
                                    {{ variant.value || ('گزینهٔ ' + number.format(index + 1)) }}
                                    <small v-if="variant.quantity < 1">ناموجود</small>
                                </Link>
                            </div>
                        </div>
                        <p v-else-if="product.value" class="variant-single">{{ product.value }}</p>

                        <div class="purchase-box">
                            <div class="purchase-summary">
                                <span class="stock" :class="{'is-unavailable': !available}">
                                    <span aria-hidden="true"></span>{{ available ? 'موجود' : 'ناموجود' }}
                                </span>
                                <div v-if="canBuy" class="prices">
                                    <del v-if="discounted">{{ number.format(product.price) }} تومان</del>
                                    <strong>{{ number.format(price) }} <small>تومان</small></strong>
                                </div>
                                <span v-else-if="available" class="muted">قیمت در دسترس نیست</span>
                            </div>
                            <button v-if="canBuy" ref="mainButton" type="button" class="buy-button" :disabled="cartBusy"
                                    @click="addToCart">
                                <SvgComponent :name="cartBusy ? 'spinner' : 'cart'" class="size-5" aria-hidden="true"/>
                                {{ cartBusy ? 'در حال افزودن…' : 'افزودن به سبد خرید' }}
                            </button>
                            <Link v-else :href="categoryUrl" class="browse-button">مشاهدهٔ محصولات این دسته</Link>
                            <div role="status" aria-live="polite">
                                <div v-if="justAdded" class="cart-feedback">
                                    <span><SvgComponent name="check" class="size-4" aria-hidden="true"/> به سبد اضافه شد</span>
                                    <Link :href="route('cart.show')">مشاهدهٔ سبد خرید</Link>
                                </div>
                            </div>
                        </div>

                        <div class="policy-links">
                            <Link :href="route('terms-conditions') + '#orders-and-delivery'">
                                <SvgComponent name="orders" class="size-5" aria-hidden="true"/> شیوهٔ ارسال
                            </Link>
                            <Link :href="route('terms-conditions') + '#returns'">
                                <SvgComponent name="garantie" class="size-5" aria-hidden="true"/> شرایط مرجوعی
                            </Link>
                        </div>
                    </div>
                </section>
            </div>

            <section v-if="hasDetails" id="details" class="detail-section" aria-labelledby="details-title">
                <h2 id="details-title">دربارهٔ محصول</h2>
                <div v-if="product.description" class="description" v-html="product.description"></div>
                <template v-if="product.equipments.length">
                    <h3>تجهیزات مرتبط</h3>
                    <div class="equipment-list">
                        <details v-for="item in product.equipments" :key="item.id">
                            <summary>
                                <img v-if="item.icon" :src="item.icon" alt="" width="32" height="32" loading="lazy">
                                {{ item.name }}
                            </summary>
                            <p v-if="item.description">{{ item.description }}</p>
                        </details>
                    </div>
                </template>
            </section>

            <section id="reviews" class="detail-section" aria-labelledby="reviews-title">
                <div class="section-heading">
                    <h2 id="reviews-title">نظر و امتیاز کاربران</h2>
                    <span v-if="score > 0" class="review-link">
                        <SvgComponent name="star" class="size-4" aria-hidden="true"/>
                        {{ ratingNumber.format(score) }} از ۵
                    </span>
                </div>
                <div v-if="auth.isAuthenticated" class="rating-control">
                    <span id="rating-label">{{ selectedScore ? 'امتیاز شما ثبت شد' : 'به این محصول امتیاز بدهید' }}</span>
                    <div class="rating-stars" role="group" aria-labelledby="rating-label">
                        <button v-for="value in 5" :key="value" type="button"
                                :aria-label="number.format(value) + ' ستاره'"
                                :aria-pressed="selectedScore === value" :disabled="ratingBusy"
                                :class="{'selected-star': selectedScore >= value}" @click="rate(value)">★</button>
                    </div>
                </div>
                <Comments :key="product.id" :product_id="product.id" :comments="product.comments"/>
            </section>

            <section v-if="related.length" class="similar-products" aria-labelledby="similar-title">
                <div class="section-heading">
                    <h2 id="similar-title">محصولات پیشنهادی</h2>
                    <Link :href="categoryUrl">همهٔ این دسته <SvgComponent name="chev-left" class="size-3" aria-hidden="true"/></Link>
                </div>
                <ul class="related-list">
                    <li v-for="item in related" :key="item.id">
                        <LandingProductCard :product="item" :liked="favorites[item.id] ?? item.is_liked"
                                            :changing-favorite="changingFavorites[item.id]"
                                            @toggle-favorite="toggleFavorite(item)"/>
                    </li>
                </ul>
            </section>

            <div v-if="canBuy && !mainButtonVisible" class="purchase-dock">
                <div class="dock-price">
                    <span>قیمت</span>
                    <strong>{{ number.format(price) }} <small>تومان</small></strong>
                </div>
                <Link v-if="justAdded" :href="route('cart.show')" class="buy-button">
                    <SvgComponent name="check" class="size-5" aria-hidden="true"/> مشاهدهٔ سبد خرید
                </Link>
                <button v-else type="button" class="buy-button" :disabled="cartBusy" @click="addToCart">
                    <SvgComponent :name="cartBusy ? 'spinner' : 'cart'" class="size-5" aria-hidden="true"/>
                    {{ cartBusy ? 'در حال افزودن…' : 'افزودن به سبد' }}
                </button>
            </div>
        </main>
    </IndexLayout>
</template>

<style scoped>
.product-page {
    --product-green: #1c6040;
    --product-green-hover: #144a31;
    --product-gold: #9a5c14;
    width: 100%;
    min-width: 0;
    color: var(--store-ink);
}
:global(.dark .product-page) { --product-gold: #f0bf6b; }
.crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: .45rem; margin-block: .2rem .85rem; color: var(--store-muted); font-size: .79rem; }
.crumbs a, .product-meta a, .policy-links a, .section-heading a { min-height: 2rem; display: inline-flex; align-items: center; gap: .45rem; }
.crumbs a:hover, .product-meta a:hover, .policy-links a:hover, .section-heading a:hover { color: var(--store-accent); text-decoration: underline; text-underline-offset: .25em; }
.product-hero { display: grid; gap: .85rem; }
.gallery, .purchase { min-width: 0; border: 1px solid var(--store-line); border-radius: 1.15rem; background: var(--store-card); }
.gallery { overflow: hidden; align-self: start; }
.gallery-cover { position: relative; isolation: isolate; background: var(--store-soft); }
.main-image { display: block; width: 100%; height: auto; aspect-ratio: 1.22; object-fit: contain; }
.thumbnail-list { display: flex; gap: .55rem; padding: .65rem .8rem; overflow-x: auto; scrollbar-width: thin; }
.thumbnail { flex: 0 0 3.25rem; height: 3.25rem; padding: .13rem; border: 1px solid var(--store-line); border-radius: .6rem; }
.thumbnail[aria-pressed="true"] { border-color: var(--store-accent); box-shadow: inset 0 0 0 1px var(--store-accent); }
.thumbnail img { width: 100%; height: 100%; object-fit: contain; border-radius: .4rem; background: var(--store-soft); }
.favorite { position: absolute; inset-block-start: .65rem; inset-inline-end: .65rem; display: grid; width: 2.75rem; height: 2.75rem; place-items: center; border: 1px solid var(--store-line); border-radius: .8rem; background: var(--store-card); color: var(--store-ink); z-index: 1; }
.favorite svg { fill: none; }
.favorite[aria-pressed="true"] { color: #b13d58; }
.favorite[aria-pressed="true"] svg { fill: #f8c3ce; }
.discount { position: absolute; inset-block-start: .75rem; inset-inline-start: .75rem; border-radius: .5rem; padding: .35rem .55rem; background: #fae7dc; color: #913e26; font-size: .8rem; font-weight: 800; z-index: 1; }
.purchase { padding: clamp(1rem, 3vw, 2rem); }
.brand { color: var(--store-accent); font-size: .82rem; font-weight: 800; }
h1 { margin-block: .25rem .4rem; font-size: clamp(1.45rem, 3vw, 2.5rem); font-weight: 900; line-height: 1.5; overflow-wrap: anywhere; }
.product-meta { display: flex; align-items: center; flex-wrap: wrap; gap: .85rem; color: var(--store-muted); font-size: .83rem; }
.review-link { display: inline-flex; align-items: center; gap: .35rem; font-weight: 800; }
.review-link svg { fill: var(--product-gold); color: var(--product-gold); }
.review-count { font-weight: 500; }
.variants, .variant-single { margin-top: 1rem; }
.variants h2 { margin-bottom: .45rem; font-size: .88rem; font-weight: 800; }
.variant-single { color: var(--store-muted); font-size: .9rem; }
.variant-options { display: flex; flex-wrap: wrap; gap: .4rem; }
.variant-options a { display: inline-flex; flex-wrap: wrap; align-items: center; gap: .4rem; min-height: 2.75rem; padding: .4rem .7rem; border: 1px solid var(--store-line); border-radius: .65rem; font-size: .82rem; }
.variant-options a[aria-current="page"] { border-color: var(--store-accent); background: var(--store-soft); color: var(--store-accent); font-weight: 800; }
.variant-options small, .muted { color: var(--store-muted); }
.purchase-box { margin-top: 1.1rem; padding: .85rem; border: 1px solid var(--store-line); border-radius: .95rem; background: var(--store-soft); }
.purchase-summary { display: flex; align-items: center; justify-content: space-between; gap: .7rem; margin-bottom: .7rem; }
.stock { display: inline-flex; align-items: center; gap: .4rem; color: var(--store-accent); font-size: .83rem; font-weight: 800; white-space: nowrap; }
.stock span { display: block; width: .43rem; height: .43rem; border-radius: 50%; background: currentColor; }
.stock.is-unavailable { color: var(--store-muted); }
.prices { display: grid; justify-items: end; }
.prices del { color: var(--store-muted); font-size: .8rem; }
.prices strong { font-size: clamp(1.35rem, 3vw, 2rem); line-height: 1.2; color: var(--store-ink); }
.prices small, .dock-price small { font-size: .72em; font-weight: 700; }
.buy-button, .browse-button { display: flex; align-items: center; justify-content: center; gap: .5rem; width: 100%; min-height: 3rem; padding: .55rem .65rem; border-radius: .7rem; font-size: .93rem; font-weight: 800; text-align: center; }
.buy-button { background: var(--product-green); color: #fff; }
.buy-button:hover { background: var(--product-green-hover); }
.buy-button:disabled { cursor: wait; opacity: .8; }
.browse-button { border: 1px solid var(--store-accent); color: var(--store-accent); }
.cart-feedback, .cart-feedback span { display: flex; align-items: center; gap: .35rem; color: var(--store-accent); font-size: .8rem; }
.cart-feedback { justify-content: space-between; flex-wrap: wrap; padding-top: .45rem; }
.cart-feedback a { display: inline-flex; align-items: center; min-height: 2.75rem; text-decoration: underline; font-weight: 800; }
.policy-links { display: flex; flex-wrap: wrap; gap: .35rem 1rem; margin-top: .65rem; color: var(--store-muted); font-size: .82rem; }
.policy-links a { min-height: 2.75rem; }
.detail-section, .similar-products { margin-top: 1rem; padding: clamp(1rem, 2.5vw, 1.8rem); border: 1px solid var(--store-line); border-radius: 1.15rem; background: var(--store-card); scroll-margin-top: 5rem; }
.detail-section h2, .section-heading h2 { font-size: clamp(1.12rem, 2.2vw, 1.48rem); font-weight: 900; }
.detail-section h3 { margin-top: 1rem; font-weight: 800; }
.description {
    margin-top: .7rem;
    max-width: 100%;
    font-size: clamp(.94rem, 1.4vw, 1rem);
    line-height: 1.95;
    overflow-x: auto;
    overflow-wrap: anywhere;
}
.description :deep(:is(p, ul, ol, blockquote, pre, table)) { margin-block: 0 .9rem; }
.description :deep(:is(h1, h2, h3, h4, h5, h6)) {
    margin-block: 1.4em .45em;
    font-size: 1em;
    font-weight: 800;
    line-height: 1.5;
}
.description :deep(:is(h1, h2)) { font-size: clamp(1.16rem, 2vw, 1.45rem); }
.description :deep(h3) { font-size: 1.12em; }
.description :deep(:first-child) { margin-block-start: 0; }
.description :deep(:last-child) { margin-block-end: 0; }
.description :deep(:is(img, video)) { max-width: 100%; height: auto; border-radius: .6rem; }
.description :deep(:is(ul, ol)) { padding-inline-start: 1.4rem; list-style: revert; }
.description :deep(li + li) { margin-block-start: .25em; }
.description :deep(a) { color: var(--store-accent); text-decoration: underline; text-underline-offset: .2em; }
.description :deep(mark) { padding-inline: .2em; border-radius: .18em; background: #fef08a; color: #242214; }
.description :deep(blockquote) {
    padding: .65rem .85rem;
    border-inline-start: 3px solid var(--store-accent);
    border-radius: .55rem;
    background: var(--store-soft);
}
.description :deep(pre) { padding: .75rem; overflow-x: auto; border-radius: .55rem; background: var(--store-soft); }
.description :deep(hr) { margin-block: 1.3rem; border-color: var(--store-line); }
.description :deep(table) {
    width: 100%;
    border-collapse: collapse;
    font-size: .92em;
    line-height: 1.65;
}
.description :deep(caption) { padding-block: .4rem; color: var(--store-muted); font-weight: 700; }
.description :deep(:is(th, td)) {
    min-width: 6rem;
    padding: .6rem clamp(.55rem, 1.5vw, .9rem);
    border: 1px solid var(--store-line);
    text-align: start;
    vertical-align: top;
}
.description :deep(th) { background: var(--store-soft); color: var(--store-ink); font-weight: 800; }
.description :deep(tbody tr:nth-child(even) td) { background: color-mix(in srgb, var(--store-soft) 40%, var(--store-card)); }
.equipment-list { display: grid; gap: .45rem; margin-top: .55rem; }
.equipment-list details { padding-inline: .75rem; border: 1px solid var(--store-line); border-radius: .65rem; }
.equipment-list summary { min-height: 2.75rem; padding-block: .5rem; cursor: pointer; }
.equipment-list img { display: inline-block; margin-inline: .25rem; border-radius: .35rem; object-fit: contain; }
.equipment-list p { padding-bottom: .65rem; color: var(--store-muted); }
.section-heading { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .3rem .6rem; }
.section-heading a { color: var(--store-accent); font-size: .83rem; font-weight: 800; }
.rating-control { display: flex; align-items: center; flex-wrap: wrap; gap: .25rem .65rem; margin-block: .65rem; color: var(--store-muted); font-size: .85rem; }
.rating-stars { display: flex; }
.rating-stars button { width: 2.75rem; height: 2.75rem; color: var(--store-muted); font-size: 1.45rem; }
.rating-stars button:hover, .rating-stars .selected-star { color: var(--product-gold); }
.related-list { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(9.25rem, 44%); gap: .65rem; padding: .6rem .1rem; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: thin; }
.related-list li { scroll-snap-align: start; min-width: 0; }
.purchase-dock { position: fixed; inset-inline: .55rem; bottom: calc(4.35rem + env(safe-area-inset-bottom)); z-index: 24; display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: .5rem; padding: .45rem .6rem; border: 1px solid var(--store-line); border-radius: .9rem; background: var(--store-card); box-shadow: 0 3px 20px #13291e26; }
.dock-price { display: grid; gap: .1rem; white-space: nowrap; }
.dock-price span { color: var(--store-muted); font-size: .71rem; }
.dock-price strong { font-size: clamp(.85rem, 3.5vw, 1.15rem); }
.purchase-dock .buy-button { min-height: 2.75rem; padding-inline: .35rem; font-size: .8rem; }
@media (max-width: 767px) {
    .product-hero { grid-template-columns: minmax(0, 1fr); gap: .65rem; }
    .purchase { display: contents; }
    .product-intro { order: -1; padding-inline: .2rem; }
    .purchase-details { min-width: 0; padding: 1rem; border: 1px solid var(--store-line); border-radius: 1.15rem; background: var(--store-card); }
    .purchase-details > :first-child { margin-top: 0; }
}
@media (min-width: 768px) {
    .product-hero { grid-template-columns: minmax(0, 1fr) minmax(0, 1.03fr); gap: clamp(1rem, 3vw, 2rem); align-items: start; }
    .main-image { aspect-ratio: 1.08; }
    .purchase { align-self: stretch; }
    .purchase-dock { display: none; }
    .related-list { grid-auto-columns: calc((100% - 1.95rem) / 4); }
}
@media (prefers-reduced-motion: reduce) {
    .gallery :deep(.carousel__track) { transition-duration: 0ms !important; }
}
</style>
