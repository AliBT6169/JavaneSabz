<script setup>
import {computed, onBeforeUnmount, ref} from 'vue';
import {Link} from '@inertiajs/vue3';
import axios from 'axios';
import {useToast} from 'vue-toastification';
import Layout from '@/Pages/Admin/Components/Layout.vue';
import ToastWarning from '@/Pages/Admin/Components/ToastWarning.vue';
import CKEditorInput from '@/Pages/Components/Form/CKEditorInput.vue';
import SvgComponent from '@/Pages/Components/svg-component.vue';
import {appendBlogDescription} from '@/Pages/Components/Helper/blogDescription.js';
import {errorMessage} from '@/Pages/Components/Helper/requestError.js';

const props = defineProps({blog: Object});
const editing = Boolean(props.blog);
const initial = {
    title: props.blog?.title ?? '',
    status: editing ? Number(props.blog.status) === 1 : true,
    description: props.blog?.description ?? '',
};
const form = ref({...initial});
const savedForm = ref(initial);
const savedCover = ref(props.blog?.icon ?? '');
const savedPreview = ref(null);
const coverInput = ref(null);
const cover = ref(null);
const savedFile = ref(null);
const coverPreview = ref('');
const coverBusy = ref(false);
const coverError = ref('');
const busy = ref(false);
const saveError = ref('');
const toast = useToast();
const confirmation = 'blog-form-confirmation';
const hasChanges = computed(() => cover.value !== savedFile.value
    || form.value.title !== savedForm.value.title
    || form.value.status !== savedForm.value.status
    || form.value.description !== savedForm.value.description);

function setCover(file) {
    if (coverPreview.value) URL.revokeObjectURL(coverPreview.value);
    cover.value = file;
    coverPreview.value = file ? URL.createObjectURL(file) : '';
    coverError.value = '';
}

async function chooseCover(event) {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;

    coverError.value = '';
    coverBusy.value = true;
    try {
        let selected = file;
        if (/\.hei[cf]$/i.test(file.name)) {
            const {default: heic2any} = await import('heic2any');
            const result = await heic2any({blob: file, toType: 'image/jpeg'});
            const image = Array.isArray(result) ? result[0] : result;
            selected = new File([image], file.name.replace(/\.hei[cf]$/i, '.jpg'), {type: 'image/jpeg'});
        }
        if (selected.size > 2 * 1024 * 1024) {
            coverError.value = 'حجم تصویر شاخص باید حداکثر ۲ مگابایت باشد.';
            return;
        }
        if (coverInput.value) setCover(selected);
    } catch {
        coverError.value = 'آماده‌سازی تصویر انجام نشد. تصویر دیگری انتخاب کنید.';
    } finally {
        coverBusy.value = false;
    }
}

onBeforeUnmount(() => {
    toast.dismiss(confirmation);
    if (coverPreview.value) URL.revokeObjectURL(coverPreview.value);
});

function submit() {
    if (busy.value || coverBusy.value) return;
    saveError.value = '';
    if (!cover.value && !savedCover.value) {
        saveError.value = 'تصویر شاخص وبلاگ را انتخاب کنید.';
        return;
    }
    toast.warning({
        component: ToastWarning,
        props: {message: editing ? 'تغییرات وبلاگ ذخیره شود؟' : 'وبلاگ جدید ثبت شود؟'},
        listeners: {set: save},
    }, {id: confirmation});
}

async function save() {
    if (busy.value || coverBusy.value || (!cover.value && !savedCover.value)) return;
    busy.value = true;
    saveError.value = '';
    const submitted = {...form.value};

    try {
        const data = new FormData();
        data.append('title', submitted.title);
        data.append('status', submitted.status ? '1' : '0');
        data.append('icon', cover.value ?? savedCover.value);
        if (editing) data.append('id', props.blog.id);
        await appendBlogDescription(data, submitted.description);

        const {data: result} = await axios.post(route(editing ? 'admin.blogs.update' : 'admin.blogs.store'), data);
        form.value.description = result.data;
        savedForm.value = {...submitted, description: result.data};
        savedPreview.value = result.data;
        if (editing && result.icon) {
            savedCover.value = result.icon;
            setCover(null);
        }
        savedFile.value = cover.value;
        toast.success(result.message);
    } catch (error) {
        saveError.value = axios.isAxiosError(error) ? errorMessage(error) : error.message;
    } finally {
        busy.value = false;
    }
}
</script>

<template>
    <Layout>
        <main class="mx-auto max-w-7xl pb-8 text-slate-900 dark:text-slate-100" dir="rtl" aria-labelledby="blog-form-title">
            <nav class="mb-3" aria-label="مسیر صفحه">
                <Link :href="route('admin.blogs.index')" class="back-link">
                    <SvgComponent name="arrow-left" class="size-4 rotate-180" aria-hidden="true"/>
                    فهرست وبلاگ‌ها
                </Link>
            </nav>

            <header class="edit-heading">
                <span class="heading-icon" aria-hidden="true">
                    <SvgComponent :name="editing ? 'edit' : 'plus'" class="size-5 sm:size-6"/>
                </span>
                <div class="min-w-0">
                    <h1 id="blog-form-title" class="text-xl font-extrabold sm:text-3xl">{{ editing ? 'ویرایش وبلاگ' : 'ساخت وبلاگ' }}</h1>
                    <p v-if="editing" class="mt-1 truncate text-sm text-teal-100" :title="savedForm.title">{{ savedForm.title }}</p>
                </div>
            </header>

            <form class="mt-4 space-y-4" :aria-busy="busy" @submit.prevent="submit">
                <div class="edit-grid">
                    <div class="min-w-0 space-y-4">
                        <section class="edit-panel" aria-labelledby="blog-details-title">
                            <h2 id="blog-details-title" class="panel-title mb-4">اطلاعات وبلاگ</h2>
                            <label class="field">
                                عنوان وبلاگ
                                <input v-model="form.title" name="title" required :minlength="editing ? 3 : 5" maxlength="255" :disabled="busy"/>
                            </label>
                        </section>

                        <section class="edit-panel" aria-labelledby="blog-content-title">
                            <h2 id="blog-content-title" class="panel-title mb-4">متن وبلاگ</h2>
                            <CKEditorInput v-model="form.description" :disabled="busy"/>
                        </section>

                        <details v-if="savedPreview !== null" class="edit-panel">
                            <summary class="cursor-pointer text-sm font-extrabold">پیش‌نمایش متن ذخیره‌شده</summary>
                            <div class="saved-preview mt-4 border-t border-slate-200 pt-4 leading-8 dark:border-slate-700" v-html="savedPreview"></div>
                        </details>
                    </div>

                    <div class="min-w-0 space-y-4">
                        <section class="edit-panel" aria-labelledby="blog-status-title">
                            <h2 id="blog-status-title" class="panel-title mb-4">وضعیت انتشار</h2>
                            <div class="grid grid-cols-2 gap-2" role="group" aria-labelledby="blog-status-title">
                                <label class="status-option">
                                    <input v-model="form.status" type="radio" name="status" :value="true" :disabled="busy"/>
                                    فعال
                                </label>
                                <label class="status-option">
                                    <input v-model="form.status" type="radio" name="status" :value="false" :disabled="busy"/>
                                    غیرفعال
                                </label>
                            </div>
                        </section>

                        <section class="edit-panel" aria-labelledby="blog-cover-title">
                            <h2 id="blog-cover-title" class="panel-title mb-4">تصویر شاخص</h2>
                            <div class="cover-preview">
                                <img v-if="coverPreview || savedCover" :src="coverPreview || savedCover" :alt="cover ? 'پیش‌نمایش تصویر جدید' : 'تصویر فعلی وبلاگ'"/>
                                <div v-else class="absolute inset-0 grid place-content-center justify-items-center gap-2 px-2 text-center text-xs text-slate-600 dark:text-slate-300">
                                    <SvgComponent name="picture" class="size-7 text-teal-700 dark:text-teal-300" aria-hidden="true"/>
                                    تصویر شاخص را انتخاب کنید
                                </div>
                            </div>
                            <input ref="coverInput" type="file" accept="image/*,.heic,.heif" hidden @change="chooseCover"/>
                            <button type="button" class="secondary-action mt-4 w-full" :disabled="busy || coverBusy" aria-describedby="blog-cover-help" @click="coverInput.click()">
                                <SvgComponent name="picture" class="size-4 shrink-0" aria-hidden="true"/>
                                {{ coverBusy ? 'در حال آماده‌سازی تصویر…' : 'انتخاب تصویر' }}
                            </button>
                            <p id="blog-cover-help" class="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-300">حداکثر ۲ مگابایت</p>
                            <p v-if="coverError" class="mt-2 text-xs text-rose-700 dark:text-rose-300" role="alert">{{ coverError }}</p>
                            <div v-if="cover" class="mt-3 border-t border-slate-200 pt-3 dark:border-slate-700">
                                <p class="truncate text-start text-xs" dir="auto" :title="cover.name">{{ cover.name }}</p>
                                <button type="button" class="back-link mt-1" :disabled="busy || coverBusy" @click="setCover(null)">
                                    {{ savedCover ? 'بازگرداندن تصویر قبلی' : 'حذف تصویر انتخاب‌شده' }}
                                </button>
                            </div>
                        </section>
                    </div>
                </div>

                <footer class="save-bar">
                    <p v-if="saveError" class="mb-3 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800 dark:bg-rose-950 dark:text-rose-200" role="alert">
                        {{ saveError }}
                    </p>
                    <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                        <p v-if="hasChanges" class="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-300" role="status">
                            <span class="size-2 rounded-full bg-amber-500" aria-hidden="true"></span>
                            تغییرات ذخیره نشده
                        </p>
                        <div class="ms-auto flex flex-wrap items-center gap-2">
                            <Link :href="route('admin.blogs.index')" class="secondary-action">بازگشت</Link>
                            <button type="submit" class="primary-action" :disabled="busy || coverBusy">
                                <SvgComponent v-if="busy" name="spinner" class="size-4 animate-spin" aria-hidden="true"/>
                                <SvgComponent v-else name="check" class="size-4" aria-hidden="true"/>
                                {{ busy ? 'در حال ذخیره…' : (editing ? 'ذخیرهٔ تغییرات' : 'ثبت وبلاگ') }}
                            </button>
                        </div>
                    </div>
                </footer>
            </form>
        </main>
    </Layout>
</template>

<style scoped src="../../../../../css/admin-editor-form.css"></style>

<style scoped>
.status-option {
    @apply flex min-h-11 cursor-pointer flex-wrap items-center gap-2 rounded-lg border border-slate-300 px-2 py-2 text-xs font-bold
        focus-within:ring-2 focus-within:ring-teal-600 dark:border-slate-600;
}
.status-option:has(input:checked) {
    @apply border-teal-600 bg-teal-50 text-teal-900 dark:bg-teal-950 dark:text-teal-100;
}
.status-option input {
    @apply size-4 shrink-0 text-teal-700 focus:ring-teal-700;
}
.saved-preview {
    overflow-x: auto;
    overflow-wrap: anywhere;
}
.saved-preview :deep(table) {
    border-collapse: collapse;
}
.saved-preview :deep(:is(th, td)) {
    @apply border border-slate-300 px-3 py-1 dark:border-slate-600;
}
.saved-preview :deep(ul) { list-style: disc inside; }
.saved-preview :deep(ol) { list-style: decimal inside; }
</style>
