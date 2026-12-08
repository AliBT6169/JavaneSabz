<script setup>
import {onMounted, onUnmounted, ref} from "vue";
import {Link} from "@inertiajs/vue3";

const props = defineProps(["brandsData"]);
const dragging = ref(false);
const slider = ref();
const startX = ref();
const stopDragging = () => { dragging.value = false; };
onUnmounted(() => document.removeEventListener("mouseup", stopDragging));
onMounted(() => {
    document.addEventListener("mouseup", stopDragging);
    slider.value = document.querySelector("#brands");
});
const mousedowned = (e) => {
    dragging.value = true;
    startX.value = e.pageX;
}
const mousmoving = (e) => {
    if (dragging.value) {
        slider.value.style.cursor = "grab";
        slider.value.scrollLeft += (startX.value - e.pageX) / 2;
        startX.value = e.pageX;
    } else
        slider.value.style.cursor = "pointer";
}
const mouseupd = (e) => {
    dragging.value = false;
}
</script>

<template>
    <div id="brands" class="mx-auto overflow-x-scroll" @mousedown="mousedowned" @mousemove="mousmoving"
         @mouseup="mouseupd">
        <div class="flex w-fit text-xs gap-4 mt-4 py-5">
            <Link :href="route('brands.products.show',{id:item.id,slug:item.slug})" class="brand-list" v-for="item in brandsData">
                <img :src="item.icon" alt="" class="brands-image"
                     @dragstart.prevent>
            </Link>
        </div>
    </div>
</template>
