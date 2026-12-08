<script setup>

import Product from "@/Pages/Components/Home/Product.vue";
import {onMounted, onUnmounted, ref} from "vue";
const props = defineProps(["products"]);
const dragging = ref(false);
const slider = ref();
const startX = ref();
const stopDragging = () => { dragging.value = false; };
onUnmounted(() => document.removeEventListener("mouseup", stopDragging));
onMounted(() => {
    document.addEventListener("mouseup", stopDragging);
    slider.value = document.querySelector("#product-slider");
});
const mousedowned = (e) => {
    dragging.value = true;
    startX.value = e.pageX;
}
const mousmoving = (e) => {
    if (dragging.value) {
        slider.value.style.cursor = "grab";
        slider.value.scrollLeft += (startX.value - e.pageX);
        startX.value = e.pageX;
    } else
        slider.value.style.cursor = "pointer";
}
const mouseupd = (e) => {
    dragging.value = false;
}
</script>

<template>
    <div id="product-slider" class="overflow-x-scroll w-full p-10 mx-auto select-none" @mousedown="mousedowned"
         @mousemove="mousmoving"
         @mouseup="mouseupd">
        <div class="text-nowrap w-fit gap-2 flex">
            <Product class="w-40" :product="item" v-for="item in products"/>
        </div>
    </div>

</template>
