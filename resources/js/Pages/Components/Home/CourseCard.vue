<script setup>
import {Link} from '@inertiajs/vue3';
import SvgComponent from '@/Pages/Components/svg-component.vue';

defineProps({course: {type: Object, required: true}});
</script>

<template>
    <Link :href="route('courses.show', {id: course.id})"
          class="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--store-line)] bg-[var(--store-card)] transition-colors hover:border-[var(--store-accent)]">
        <img :src="course.avatar" alt="" width="480" height="270" loading="lazy"
             class="aspect-video w-full bg-[var(--store-soft)] object-cover">
        <div class="flex flex-1 items-end justify-between gap-3 p-4">
            <div class="min-w-0">
                <p class="break-words text-xs font-bold text-[var(--store-accent)]">{{ course.subject }}</p>
                <h3 class="mt-1 break-words text-base font-extrabold leading-relaxed">{{ course.title }}</h3>
            </div>
            <SvgComponent name="arrow-left" class="mb-1 size-4 shrink-0 text-[var(--store-accent)]" aria-hidden="true"/>
        </div>
    </Link>
</template>
