<script setup>
import IndexLyout from "@/Pages/IndexLyout.vue";
defineProps({
    blog: Object,
});
</script>

<template>
    <IndexLyout>
        <main class="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8" aria-labelledby="article-title">
            <!-- Header Section with Overlay Image -->
            <div class="relative w-full h-[400px] rounded-3xl overflow-hidden shadow-2xl mb-10 group">
                <img
                    :src="blog.data.icon"
                    class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    :alt="blog.data.title"
                >
                <div class="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent"></div>
                <div class="absolute bottom-0 left-0 right-0 p-8 text-center sm:text-right">
                    <h1 id="article-title" class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white drop-shadow-md leading-tight mb-4">
                        {{ blog.data.title }}
                    </h1>
                    <div class="flex flex-wrap justify-center sm:justify-end items-center gap-4 text-gray-300 text-sm font-medium">
                        <div class="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                            </svg>
                            <span>{{ blog.data.created_at }}</span>
                        </div>
                        <div class="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span>{{ blog.data.views }} بازدید</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Content Section -->
            <article class="bg-white dark:bg-gray-800 p-4 sm:p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700">
                <div class="article-content" v-html="blog.data.description"></div>
            </article>

            <!-- Footer / Share Section (Optional Placeholder) -->
            <div class="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 flex justify-center text-gray-500">
                <p class="text-sm">پایان مقاله</p>
            </div>
        </main>
    </IndexLyout>
</template>

<style scoped>
.article-content {
    overflow-x: auto;
    overflow-wrap: anywhere;
    line-height: 1.9;
}
.article-content :deep(:is(p, ul, ol, blockquote, pre, table, hr) + *) {
    margin-block-start: 1em;
}
.article-content :deep(:is(h1, h2, h3, h4, h5, h6)) {
    font-weight: 800;
    line-height: 1.5;
    margin-block-end: .45em;
}
.article-content :deep(:is(h1, h2)) { font-size: clamp(1.25rem, 3vw, 1.65rem); }
.article-content :deep(h3) { font-size: 1.15em; }
.article-content :deep(:is(ul, ol)) { padding-inline-start: 1.5em; }
.article-content :deep(ul) { list-style: disc; }
.article-content :deep(ol) { list-style: decimal; }
.article-content :deep(a) { color: var(--store-accent); text-decoration: underline; }
.article-content :deep(:is(blockquote, pre)) {
    background: var(--store-soft);
    border-radius: .5rem;
    padding: .65rem .85rem;
}
.article-content :deep(blockquote) { border-inline-start: 3px solid var(--store-accent); }
.article-content :deep(pre) { overflow-x: auto; }
.article-content :deep(hr) { border-color: var(--store-line); }
.article-content :deep(img) {
    height: auto;
    border-radius: 1rem;
    margin-inline: auto;
    box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
}
.article-content :deep(table) {
    width: 100%;
    border-collapse: collapse;
    font-size: .95em;
    line-height: 1.65;
}
.article-content :deep(caption) {
    padding-block: .4rem;
    color: var(--store-muted);
    font-weight: 700;
}
.article-content :deep(:is(th, td)) {
    min-width: 6rem;
    padding: .55rem .75rem;
    border: 1px solid var(--store-line);
    text-align: start;
    vertical-align: top;
}
.article-content :deep(th) {
    background-color: var(--store-soft);
    font-weight: 700;
}
</style>
