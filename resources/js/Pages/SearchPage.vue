<script setup>
import {Head, Link} from "@inertiajs/vue3";
import IndexLayout from "@/Pages/IndexLyout.vue";
import Product from "@/Pages/Components/Home/Product.vue";

defineProps({
    query: {type: String, required: true},
    results: {type: Object, required: true},
});
</script>

<template>
    <Head title="جست‌وجوی محصولات"/>
    <IndexLayout>
        <main class="w-full space-y-5" aria-labelledby="search-title">
            <h1 id="search-title" class="text-2xl font-black md:text-3xl">جست‌وجوی محصولات</h1>
            <template v-if="query">
                <p class="text-sm">نتایج برای «{{ query }}»</p>
                <div v-if="results.data.length" class="grid justify-items-center gap-3 [grid-template-columns:repeat(auto-fit,minmax(min(100%,11rem),1fr))]">
                    <Product v-for="item in results.data" :key="item.id" :product="item"/>
                </div>
                <p v-else>محصولی پیدا نشد. عنوان یا نوع بسته را دوباره جست‌وجو کنید.</p>
            </template>
            <p v-else>نام محصول یا نوع بسته را در کادر جست‌وجو وارد کنید.</p>
            <Link :href="route('products.showAll')" class="inline-flex min-h-11 items-center rounded-xl bg-defaultColor px-4 font-bold text-white">
                همهٔ محصولات
            </Link>
        </main>
    </IndexLayout>
</template>
