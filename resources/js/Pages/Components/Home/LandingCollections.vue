<script setup>
import {ref} from "vue";
import {Link} from "@inertiajs/vue3";
import SvgComponent from "@/Pages/Components/svg-component.vue";

const props = defineProps({
    collections: {type: Array, required: true},
});

const track = ref(null);
const active = ref(0);
const number = new Intl.NumberFormat('fa-IR');

function syncSlide(event) {
    const {scrollLeft, clientWidth} = event.currentTarget;
    if (clientWidth) {
        active.value = Math.min(props.collections.length - 1, Math.round(Math.abs(scrollLeft) / clientWidth));
    }
}

function move(step) {
    const count = props.collections.length;
    const target = (active.value + step + count) % count;
    track.value?.scrollTo({left: -target * track.value.clientWidth});
}
</script>

<template>
    <div class="collections-carousel">
        <ul ref="track" class="collection-track" aria-label="اسلایدهای مجموعه‌های فروشگاه" @scroll.passive="syncSlide">
            <li v-for="collection in collections" :key="collection.id">
                <Link :href="route('attributes.show', {id: collection.id, slug: collection.slug})" class="collection-card">
                    <img :src="collection.thumbnail || collection.image || '/images/farm.jpg'" alt="" width="820" height="360" loading="lazy">
                    <div class="collection-copy">
                        <h3>{{ collection.name }}</h3>
                        <p v-if="collection.description">{{ collection.description }}</p>
                        <span class="collection-link">
                            مشاهده مجموعه
                            <SvgComponent name="arrow-left" class="size-4" aria-hidden="true"/>
                        </span>
                    </div>
                </Link>
            </li>
        </ul>
        <div v-if="collections.length > 1" class="collection-controls">
            <button type="button" aria-label="اسلاید قبلی" @click="move(-1)">
                <SvgComponent name="chev-right" class="size-5" aria-hidden="true"/>
            </button>
            <p aria-live="polite">{{ number.format(active + 1) }} از {{ number.format(collections.length) }}</p>
            <button type="button" aria-label="اسلاید بعدی" @click="move(1)">
                <SvgComponent name="chev-left" class="size-5" aria-hidden="true"/>
            </button>
        </div>
    </div>
</template>

<style scoped>
.collections-carousel { min-width: 0; }
.collection-track {
    display: grid;
    grid-auto-columns: 100%;
    grid-auto-flow: column;
    direction: rtl;
    overflow-x: auto;
    border-radius: 1.15rem;
    scroll-behavior: smooth;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
}
.collection-track > li { min-width: 0; scroll-snap-align: start; }
.collection-card { position: relative; isolation: isolate; display: grid; min-height: clamp(14rem, 27vw, 20rem); height: 100%; align-items: end; overflow: hidden; background: #12392b; color: white; }
.collection-card img { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; object-fit: cover; }
.collection-card::before { position: absolute; inset: 0; z-index: -1; background: linear-gradient(0deg, #10271e 0%, #10271ec4 38%, transparent 90%); content: ""; }
.collection-card:focus-visible { outline: 2px solid #dcec9e; outline-offset: -4px; }
.collection-copy { padding: clamp(1.15rem, 4vw, 2.5rem); }
.collection-copy h3 { font-weight: 900; font-size: clamp(1.25rem, 2.7vw, 2.05rem); }
.collection-copy p { margin-top: .35rem; color: #eef4e9; font-size: .9rem; line-height: 1.75; }
.collection-link { display: inline-flex; align-items: center; gap: .4rem; margin-top: .75rem; color: #dceca4; font-weight: 700; font-size: .875rem; }
.collection-card:hover .collection-link { text-decoration: underline; }
.collection-controls { display: flex; align-items: center; justify-content: center; gap: .75rem; margin-top: .75rem; }
.collection-controls p { min-width: 3.75rem; text-align: center; font-size: .85rem; color: var(--landing-muted); }
.collection-controls button { display: grid; width: 2.75rem; height: 2.75rem; place-items: center; border: 1px solid var(--landing-line); border-radius: .75rem; color: var(--landing-accent); background: var(--landing-card); }
.collection-controls button:hover { border-color: var(--landing-accent); }
@media (prefers-reduced-motion: reduce) { .collection-track { scroll-behavior: auto; } }
</style>
