<script setup>
import {defineAsyncComponent, onMounted, ref} from 'vue';

const editor = defineAsyncComponent(() => import('@mayasabha/ckeditor4-vue3').then(module => module.component));
const mounted = ref(false);
const model = defineModel();
onMounted(() => { mounted.value = true; });
</script>

<template>
    <component :is="editor" v-if="mounted" v-model="model" :config="{language: 'fa'}"/>
</template>
