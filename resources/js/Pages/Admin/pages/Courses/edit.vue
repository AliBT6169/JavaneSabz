<script setup>
import {ref} from 'vue';
import axios from 'axios';
import {router, Link} from '@inertiajs/vue3';
import {useToast} from 'vue-toastification';
import Layout from '@/Pages/Admin/Components/Layout.vue';
import TipTapInput from '@/Pages/Components/Form/TipTapInput.vue';
import {errorMessage} from '@/Pages/Components/Helper/requestError.js';
const props = defineProps({course: Object});
const form = ref({...props.course.data});
const avatar = ref(null);
const busy = ref(false);
async function save() {
    if (busy.value) return;
    busy.value = true;
    const data = new FormData();
    ['id', 'title', 'subject', 'content'].forEach(key => data.append(key, form.value[key]));
    data.append('_method', 'PUT');
    if (avatar.value) data.append('avatar', avatar.value);
    try { await axios.post(route('admin.courses.update'), data); router.get(route('admin.courses.index')); }
    catch (error) { useToast().error(errorMessage(error)); }
    finally { busy.value = false; }
}
</script>
<template>
    <Layout>
        <form @submit.prevent="save" class="space-y-5 p-5">
            <label class="block">موضوع<input v-model="form.subject" required maxlength="255" class="block w-full text-black"/></label>
            <label class="block">عنوان<input v-model="form.title" required maxlength="255" class="block w-full text-black"/></label>
            <img :src="course.data.avatar" alt="تصویر آموزش" class="h-28"/>
            <label class="block">تغییر تصویر<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" @change="avatar = $event.target.files[0]"/></label>
            <TipTapInput v-model:content="form.content"/>
            <button type="submit" :disabled="busy" class="px-6 py-2 rounded bg-green-700 text-white">ذخیره</button>
            <Link :href="route('admin.courses.index')" class="px-5">بازگشت</Link>
        </form>
    </Layout>
</template>
