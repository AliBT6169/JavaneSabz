<script setup>
import {Link} from "@inertiajs/vue3";
import IndexLyout from "@/Pages/IndexLyout.vue";
import BlogItem from "@/Pages/Components/Home/BlogItem.vue";

defineProps({
    blogs: {
        type: Object,
        required: true,
    },
});
</script>

<template>
    <IndexLyout>
        <main class="mx-auto max-w-6xl px-4 py-8" aria-labelledby="blog-title">
            <h1 id="blog-title" class="mb-6 text-3xl font-bold">وبلاگ کشاورزی جوانه سبز</h1>
            <div v-if="blogs.data.length" class="space-y-5 md:flex md:space-y-0 md:flex-wrap md:gap-5 md:justify-center md:items-center">
                <BlogItem v-for="item in blogs.data" :key="item.id" :blog="item"/>
            </div>
            <p v-else>در این صفحه مقاله‌ای برای نمایش وجود ندارد.</p>
            <nav v-if="blogs.links.prev || blogs.links.next" class="mt-8 flex justify-center gap-6" aria-label="صفحه‌بندی مقاله‌ها">
                <Link v-if="blogs.links.prev" :href="blogs.links.prev" rel="prev">صفحهٔ قبل</Link>
                <Link v-if="blogs.links.next" :href="blogs.links.next" rel="next">صفحهٔ بعد</Link>
            </nav>
        </main>
    </IndexLyout>
</template>
