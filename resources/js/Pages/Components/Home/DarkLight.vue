<script setup>

import SvgComponent from "@/Pages/Components/svg-component.vue";
import {useDark, useMounted, useToggle} from "@vueuse/core";

const isDark = useDark();
const mounted = useMounted();
const toggleDark = useToggle(isDark);
</script>

<template>
    <button type="button" class="theme-toggle"
            :aria-label="mounted && isDark ? 'تغییر به حالت روشن' : 'تغییر به حالت تیره'"
            :aria-pressed="mounted && isDark" @click="toggleDark()">
        <SvgComponent :name="mounted && isDark ? 'sun' : 'moon2'" class="size-5" aria-hidden="true"/>
    </button>
</template>

<style scoped>
.theme-toggle { display: grid; width: 2.75rem; height: 2.75rem; place-items: center; border: 1px solid var(--store-line, #b6c1b6); border-radius: .75rem; background: var(--store-card, #ebf0ec); color: var(--store-ink, #193628); }
.theme-toggle:hover { border-color: var(--store-accent, #286147); background: var(--store-soft, #e1ece0); }
</style>
