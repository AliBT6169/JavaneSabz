<script setup>
import {computed} from "vue";
import {Link} from "@inertiajs/vue3";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import {useAuthStore} from "@/Pages/Components/Helper/authStore.js";

const props = defineProps({
    product: {type: Object, required: true},
    liked: Boolean,
    changingFavorite: Boolean,
});
defineEmits(['toggle-favorite']);

const auth = useAuthStore();
const cartBusy = computed(() => Boolean(auth.cartBusy[`add-${props.product.id}`]));
const available = computed(() => Number(props.product.quantity) > 0);
const imageAlt = computed(() => props.product.image ? [props.product.name, props.product.value].filter(Boolean).join('، ') : '');
const number = new Intl.NumberFormat('fa-IR');
</script>

<template>
    <article class="landing-product">
        <div class="product-media">
            <Link :href="route('ProductShow', {id: product.id, slug: product.slug})" tabindex="-1" aria-hidden="true">
                <img :src="product.thumbnail || product.image || '/images/default/product.png'" :alt="imageAlt" width="360" height="270" loading="lazy">
            </Link>
            <span v-if="product.off_sale > 0" class="discount">{{ number.format(product.off_sale) }}٪ تخفیف</span>
            <button type="button" class="favorite" :aria-pressed="liked"
                    :aria-label="liked ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'"
                    :disabled="changingFavorite" @click="$emit('toggle-favorite')">
                <SvgComponent name="like" class="size-5" aria-hidden="true"/>
            </button>
        </div>
        <div class="product-copy">
            <h3>
                <Link :href="route('ProductShow', {id: product.id, slug: product.slug})">{{ product.name }}</Link>
            </h3>
            <p v-if="product.value" class="variant">{{ product.value }}</p>
            <div class="product-bottom">
                <div>
                    <del v-if="available && product.off_sale > 0" class="old-price">{{ number.format(product.old_price) }}</del>
                    <p v-if="available && product.price != null" class="price">
                        {{ number.format(product.price) }} <span>تومان</span>
                    </p>
                    <p class="stock">{{ available ? number.format(product.quantity) + ' عدد موجود' : 'ناموجود' }}</p>
                </div>
                <button v-if="available" type="button" class="add-cart" :disabled="cartBusy"
                        :aria-label="'افزودن ' + product.name + ' به سبد خرید'"
                        title="افزودن به سبد خرید" @click="auth.addToCart(product.id)">
                    <SvgComponent :name="cartBusy ? 'spinner' : 'cart'" class="size-5" aria-hidden="true"/>
                </button>
            </div>
        </div>
    </article>
</template>

<style scoped>
.landing-product { display: flex; flex-direction: column; height: 100%; min-width: 0; overflow: hidden; border: 1px solid var(--landing-line, var(--store-line)); border-radius: 1.15rem; background: var(--landing-card, var(--store-card)); transition: border-color .2s ease; }
.landing-product:hover, .landing-product:focus-within { border-color: var(--landing-accent, var(--store-accent)); }
.product-media { position: relative; background: #e8eee1; }
.product-media img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
.discount { position: absolute; top: .65rem; right: .65rem; border-radius: .45rem; padding: .2rem .45rem; background: #f8e9dc; color: #983d23; font-size: .73rem; font-weight: 700; }
.favorite, .add-cart { display: grid; width: 2.75rem; height: 2.75rem; flex-shrink: 0; place-items: center; border-radius: .7rem; }
.favorite { position: absolute; top: .5rem; left: .5rem; background: #fff; color: #284736; fill: transparent; }
.favorite[aria-pressed="true"], .favorite:hover { color: #a72642; }
.favorite[aria-pressed="true"] { fill: #f8c3ce; }
.favorite:disabled, .add-cart:disabled { opacity: .6; cursor: wait; }
.product-copy { display: flex; flex: 1; flex-direction: column; gap: .3rem; padding: clamp(.65rem, 1.5vw, 1.1rem); }
.product-copy h3 { font-weight: 800; font-size: clamp(.9rem, 1.6vw, 1.08rem); line-height: 1.5; overflow-wrap: anywhere; }
.product-copy h3 a:hover { color: var(--landing-accent, var(--store-accent)); text-decoration: underline; }
.variant, .old-price, .stock { font-size: .78rem; color: var(--landing-muted, var(--store-muted)); }
.old-price { display: block; }
.product-bottom { display: flex; align-items: end; justify-content: space-between; gap: .3rem; margin-top: auto; padding-top: .5rem; }
.product-bottom > div { min-width: 0; }
.price { font-weight: 900; color: var(--landing-accent, var(--store-accent)); line-height: 1.35; overflow-wrap: anywhere; }
.price span { font-size: .72rem; font-weight: 500; }
.add-cart { background: #e8f0df; color: #205338; }
.add-cart:hover { background: #d3e6bf; }
@media (prefers-reduced-motion: reduce) { .landing-product { transition: none; } }
</style>
