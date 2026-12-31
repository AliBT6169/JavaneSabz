<script setup>
import CourseForm from '@/Pages/Admin/Components/Courses/CourseForm.vue';

defineProps({course: Object});
</script>

<template>
    <CourseForm :course="course.data"/>
</template>
