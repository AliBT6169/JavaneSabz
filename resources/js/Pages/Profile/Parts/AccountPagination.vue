<script setup>
import {Link} from "@inertiajs/vue3";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import {count} from "@/Pages/Profile/accountFormat.js";

defineProps({page: {type: Object, required: true}});
</script>

<template>
    <nav v-if="page.last_page > 1" class="account-pager" aria-label="صفحه‌های فهرست">
        <Link v-if="page.prev_page_url" :href="page.prev_page_url" class="checkout-btn checkout-secondary" rel="prev">
            <SvgComponent name="chev-right" class="size-3" aria-hidden="true"/> قبلی
        </Link>
        <span class="checkout-muted">صفحهٔ {{ count(page.current_page) }} از {{ count(page.last_page) }}</span>
        <Link v-if="page.next_page_url" :href="page.next_page_url" class="checkout-btn checkout-secondary" rel="next">
            بعدی <SvgComponent name="chev-left" class="size-3" aria-hidden="true"/>
        </Link>
    </nav>
</template>

<style scoped>
.account-pager { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .5rem; }
</style>
