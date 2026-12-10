<script setup>
import {Link} from "@inertiajs/vue3";
import LandingProductCard from "@/Pages/Components/Home/LandingProductCard.vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import {useAuthStore} from "@/Pages/Components/Helper/authStore.js";
import {useProductFavorites} from "@/Pages/Components/Helper/useProductFavorites.js";

const auth = useAuthStore();
const {changingFavorites, toggleFavorite} = useProductFavorites();
</script>

<template>
    <section v-if="!auth.WishList.length" class="checkout-card checkout-empty favorite-empty">
        <span class="state-icon"><SvgComponent name="like" class="size-6 fill-none" aria-hidden="true"/></span>
        <h2>هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید</h2>
        <Link :href="route('products.showAll')" class="checkout-btn checkout-primary">مشاهدهٔ محصولات</Link>
    </section>
    <ul v-else class="favorites-grid">
        <li v-for="{product} in auth.WishList" :key="product.id">
            <LandingProductCard :product="product" liked :changing-favorite="changingFavorites[product.id]"
                                @toggle-favorite="toggleFavorite({...product, is_liked: true})"/>
        </li>
    </ul>
</template>

<style scoped>
.favorites-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .55rem; }
.favorites-grid li { min-width: 0; }
@media (min-width: 700px) { .favorites-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 1100px) { .favorites-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
</style>
