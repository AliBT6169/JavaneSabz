<script setup>
import {Link} from '@inertiajs/vue3';
import IndexLayout from '@/Pages/IndexLyout.vue';
import CourseCard from '@/Pages/Components/Home/CourseCard.vue';

defineProps({courses: {type: Object, required: true}});
</script>

<template>
    <IndexLayout>
        <main class="mx-auto w-full max-w-6xl px-4 py-8 sm:py-12" aria-labelledby="courses-title">
            <h1 id="courses-title" class="mb-6 text-2xl font-extrabold sm:text-4xl">آموزش‌های کشاورزی</h1>
            <section aria-labelledby="course-list-title">
                <h2 id="course-list-title" class="sr-only">فهرست آموزش‌ها</h2>
                <ul v-if="courses.data.length" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <li v-for="course in courses.data" :key="course.id" class="min-w-0">
                        <CourseCard :course="course"/>
                    </li>
                </ul>
                <p v-else class="rounded-2xl border border-[var(--store-line)] bg-[var(--store-card)] p-5">
                    آموزشی برای نمایش وجود ندارد.
                </p>
            </section>
            <nav v-if="courses.links.prev || courses.links.next" aria-label="صفحه‌بندی آموزش‌ها" class="mt-8 flex flex-wrap justify-center gap-3">
                <Link v-if="courses.links.prev" :href="courses.links.prev" rel="prev" class="pagination-link">صفحهٔ قبل</Link>
                <Link v-if="courses.links.next" :href="courses.links.next" rel="next" class="pagination-link">صفحهٔ بعد</Link>
            </nav>
        </main>
    </IndexLayout>
</template>

<style scoped>
.pagination-link {
    @apply inline-flex min-h-11 items-center rounded-lg border px-4 text-sm font-bold hover:underline;
    border-color: var(--store-line);
    background: var(--store-card);
    color: var(--store-accent);
}
</style>
