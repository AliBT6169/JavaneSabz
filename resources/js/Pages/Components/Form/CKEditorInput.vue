<script setup>
import {defineAsyncComponent, onMounted, ref, shallowRef} from 'vue';
import {useToast} from 'vue-toastification';
import SvgComponent from '@/Pages/Components/svg-component.vue';

const props = defineProps({disabled: Boolean});
const editor = defineAsyncComponent(() => import('@mayasabha/ckeditor4-vue3').then(module => module.component));
const config = {language: 'fa', height: 400, title: 'متن وبلاگ'};
const mounted = ref(false);
const model = defineModel();
const instance = shallowRef(null);
const picker = ref(null);
const toast = useToast();
onMounted(() => { mounted.value = true; });

function insertImage(event) {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    if (!/^image\/(?:jpeg|png|gif|webp)$/i.test(file.type) || file.size > 2 * 1024 * 1024) {
        toast.error('تصویر JPG، PNG، GIF یا WebP تا ۲ مگابایت انتخاب کنید.');
        return;
    }

    const reader = new FileReader();
    reader.onload = () => {
        const activeEditor = instance.value;
        if (props.disabled || !activeEditor || activeEditor.status !== 'ready') return;
        const image = activeEditor.document.createElement('img');
        image.setAttributes({src: reader.result, alt: ''});
        activeEditor.focus();
        activeEditor.insertElement(image);
        model.value = activeEditor.getData();
    };
    reader.onerror = () => toast.error('خواندن فایل تصویر انجام نشد.');
    reader.readAsDataURL(file);
}
</script>

<template>
    <div class="space-y-2">
        <input ref="picker" type="file" accept="image/jpeg,image/png,image/gif,image/webp" hidden @change="insertImage">
        <button type="button" :disabled="disabled || !instance"
                class="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-50 sm:text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                @click="picker.click()">
            <SvgComponent name="picture" class="size-4 shrink-0" aria-hidden="true"/>
            افزودن عکس به متن
        </button>
        <component :is="editor" v-if="mounted" v-model="model" :config="config" :read-only="disabled" @ready="instance = $event"/>
    </div>
</template>
