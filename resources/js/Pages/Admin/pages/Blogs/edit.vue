<script setup>
import BlogForm from '@/Pages/Admin/Components/Blogs/BlogForm.vue';

defineProps({data: {type: Object, required: true}});
</script>

<template>
    <BlogForm :blog="data.data"/>
</template>
