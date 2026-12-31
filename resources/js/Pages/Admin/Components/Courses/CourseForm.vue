<script setup>
import {computed, onBeforeUnmount, ref} from 'vue';
import axios from 'axios';
import {router, Link} from '@inertiajs/vue3';
import {useToast} from 'vue-toastification';
import Layout from '@/Pages/Admin/Components/Layout.vue';
import ToastWarning from '@/Pages/Admin/Components/ToastWarning.vue';
import SvgComponent from '@/Pages/Components/svg-component.vue';
import TipTapInput from '@/Pages/Components/Form/TipTapInput.vue';
import {errorMessage} from '@/Pages/Components/Helper/requestError.js';

const props = defineProps({course: Object});
const editing = Boolean(props.course);
const initial = props.course ?? {title: '', subject: '', content: ''};
const avatarTypes = 'image/jpeg,image/png,image/webp,image/gif';
const form = ref({title: initial.title, subject: initial.subject, content: initial.content});
const avatarInput = ref(null);
const avatar = ref(null);
const avatarPreview = ref(null);
const avatarBusy = ref(false);
const avatarError = ref('');
const busy = ref(false);
const saveError = ref('');
const hasChanges = computed(() => Boolean(avatar.value)
    || form.value.title !== initial.title
    || form.value.subject !== initial.subject
    || form.value.content !== initial.content);

function setAvatar(file) {
    if (avatarPreview.value) URL.revokeObjectURL(avatarPreview.value);
    avatar.value = file;
    avatarPreview.value = file ? URL.createObjectURL(file) : null;
}

async function chooseAvatar(event) {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;

    avatarError.value = '';
    if (editing || !/\.hei[cf]$/i.test(file.name)) {
        setAvatar(file);
        return;
    }

    avatarBusy.value = true;
    try {
        const {default: heic2any} = await import('heic2any');
        const result = await heic2any({blob: file, toType: 'image/jpeg'});
        const image = Array.isArray(result) ? result[0] : result;
        if (avatarInput.value) {
            setAvatar(new File([image], file.name.replace(/\.hei[cf]$/i, '.jpg'), {type: 'image/jpeg'}));
        }
    } catch {
        avatarError.value = 'تبدیل تصویر انجام نشد. یک تصویر دیگر انتخاب کنید.';
    } finally {
        avatarBusy.value = false;
    }
}

onBeforeUnmount(() => {
    if (avatarPreview.value) URL.revokeObjectURL(avatarPreview.value);
});

function submit() {
    if (busy.value || avatarBusy.value) return;
    saveError.value = '';
    if (!editing && !avatar.value) {
        saveError.value = 'تصویر شاخص آموزش را انتخاب کنید.';
        return;
    }
    if (editing) return save();

    useToast().warning({
        component: ToastWarning,
        props: {message: 'آموزش جدید ثبت شود؟'},
        listeners: {set: save},
    }, {id: 'course-create-confirmation'});
}

async function save() {
    if (busy.value || avatarBusy.value || (!editing && !avatar.value)) return;
    busy.value = true;
    saveError.value = '';

    try {
        const data = new FormData();
        data.append('title', form.value.title);
        data.append('subject', form.value.subject);
        data.append('content', form.value.content);
        if (editing) {
            data.append('id', initial.id);
            data.append('_method', 'PUT');
        }
        if (avatar.value) data.append('avatar', avatar.value);

        await axios.post(route(editing ? 'admin.courses.update' : 'admin.courses.store'), data);
        useToast().success(editing ? 'تغییرات آموزش ذخیره شد.' : 'آموزش جدید ثبت شد.');
        router.get(route('admin.courses.index'));
    } catch (error) {
        saveError.value = errorMessage(error);
    } finally {
        busy.value = false;
    }
}
</script>

<template>
    <Layout>
        <main class="mx-auto max-w-7xl pb-8 text-slate-900 dark:text-slate-100" dir="rtl" aria-labelledby="course-form-title">
            <nav class="mb-3" aria-label="مسیر صفحه">
                <Link :href="route('admin.courses.index')" class="back-link">
                    <SvgComponent name="arrow-left" class="size-4 rotate-180" aria-hidden="true"/>
                    فهرست آموزش‌ها
                </Link>
            </nav>

            <header class="edit-heading">
                <span class="heading-icon" aria-hidden="true">
                    <SvgComponent :name="editing ? 'edit' : 'plus'" class="size-5 sm:size-6"/>
                </span>
                <div class="min-w-0">
                    <h1 id="course-form-title" class="text-xl font-extrabold sm:text-3xl">{{ editing ? 'ویرایش آموزش' : 'ساخت آموزش' }}</h1>
                    <p v-if="editing" class="mt-1 truncate text-sm text-teal-100" :title="initial.title">{{ initial.title }}</p>
                </div>
            </header>

            <form class="mt-4 space-y-4" :aria-busy="busy" @submit.prevent="submit">
                <div class="edit-grid">
                    <div class="min-w-0 space-y-4">
                        <section class="edit-panel" aria-labelledby="course-details-title">
                            <h2 id="course-details-title" class="panel-title">اطلاعات آموزش</h2>
                            <div class="mt-4 grid gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                                <label class="field">
                                    عنوان آموزش
                                    <input v-model="form.title" name="title" required maxlength="255"/>
                                </label>
                                <label class="field">
                                    موضوع
                                    <input v-model="form.subject" name="subject" required maxlength="255"/>
                                </label>
                            </div>
                        </section>

                        <section class="edit-panel editor-panel" aria-labelledby="course-content-title">
                            <h2 id="course-content-title" class="panel-title mb-4">متن آموزش</h2>
                            <TipTapInput v-model:content="form.content" label="متن آموزش"/>
                        </section>
                    </div>

                    <section class="edit-panel" aria-labelledby="course-avatar-title">
                        <h2 id="course-avatar-title" class="panel-title mb-4">تصویر شاخص</h2>
                        <div class="cover-preview">
                            <img v-if="avatarPreview || initial.avatar" :src="avatarPreview || initial.avatar" :alt="avatar ? 'پیش‌نمایش تصویر جدید' : 'تصویر فعلی آموزش'"/>
                            <div v-else class="absolute inset-0 grid place-content-center justify-items-center gap-2 px-2 text-center text-xs text-slate-600 dark:text-slate-300">
                                <SvgComponent name="picture" class="size-7 text-teal-700 dark:text-teal-300" aria-hidden="true"/>
                                تصویر شاخص را انتخاب کنید
                            </div>
                        </div>
                        <input ref="avatarInput" type="file" :accept="editing ? avatarTypes : avatarTypes + ',.heic,.heif'" hidden @change="chooseAvatar"/>
                        <button type="button" class="secondary-action mt-4 w-full" :disabled="avatarBusy || busy" aria-describedby="course-avatar-help" @click="avatarInput.click()">
                            <SvgComponent name="picture" class="size-4 shrink-0" aria-hidden="true"/>
                            {{ avatarBusy ? 'در حال آماده‌سازی تصویر…' : 'انتخاب تصویر' }}
                        </button>
                        <p id="course-avatar-help" class="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-300">
                            {{ editing ? 'JPEG، PNG، WebP یا GIF' : 'JPEG، PNG، WebP، GIF یا HEIC/HEIF' }} تا ۱۰ مگابایت
                        </p>
                        <p v-if="avatarError" class="mt-2 text-xs text-rose-700 dark:text-rose-300" role="alert">{{ avatarError }}</p>
                        <div v-if="avatar" class="mt-3 border-t border-slate-200 pt-3 dark:border-slate-700">
                            <p class="truncate text-start text-xs" dir="auto" :title="avatar.name">{{ avatar.name }}</p>
                            <button type="button" class="back-link mt-1" :disabled="avatarBusy || busy" @click="setAvatar(null)">
                                {{ editing ? 'بازگرداندن تصویر قبلی' : 'حذف تصویر انتخاب‌شده' }}
                            </button>
                        </div>
                    </section>
                </div>

                <footer class="save-bar">
                    <p v-if="saveError" class="mb-3 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800 dark:bg-rose-950 dark:text-rose-200" role="alert">
                        {{ saveError }}
                    </p>
                    <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                        <p v-if="hasChanges" class="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-300" role="status">
                            <span class="size-2 rounded-full bg-amber-500" aria-hidden="true"></span>
                            {{ editing ? 'تغییرات ذخیره نشده' : 'آموزش هنوز ثبت نشده' }}
                        </p>
                        <div class="ms-auto flex flex-wrap items-center gap-2">
                            <Link :href="route('admin.courses.index')" class="secondary-action">انصراف</Link>
                            <button type="submit" class="primary-action" :disabled="busy || avatarBusy">
                                <SvgComponent v-if="busy" name="spinner" class="size-4 animate-spin" aria-hidden="true"/>
                                <SvgComponent v-else name="check" class="size-4" aria-hidden="true"/>
                                {{ busy ? 'در حال ذخیره…' : (editing ? 'ذخیرهٔ تغییرات' : 'ثبت آموزش') }}
                            </button>
                        </div>
                    </div>
                </footer>
            </form>
        </main>
    </Layout>
</template>

<style scoped>
.edit-heading {
    @apply flex items-center gap-3 rounded-2xl px-4 py-5 text-white sm:gap-4 sm:px-7 sm:py-7;
    background: linear-gradient(115deg, #123341, #14544e);
}
.heading-icon {
    @apply grid size-10 shrink-0 place-items-center rounded-xl border border-white/20 bg-white/10 text-teal-50 sm:size-12;
}
.edit-grid {
    @apply grid min-w-0 items-start gap-4;
}
@media (min-width: 1100px) {
    .edit-grid {
        grid-template-columns: minmax(0, 1fr) minmax(15rem, 23%);
    }
}
.edit-panel, .save-bar {
    @apply min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5 dark:border-slate-700 dark:bg-slate-900;
}
.panel-title {
    @apply text-base font-extrabold;
}
.field {
    @apply grid min-w-0 gap-2 text-sm font-bold;
}
.field input {
    @apply w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-normal text-slate-900
        focus:border-teal-700 focus:ring-teal-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-teal-400;
}
.cover-preview {
    @apply relative aspect-[16/10] overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800;
}
.cover-preview img {
    @apply absolute inset-0 h-full w-full object-contain;
}
.save-bar {
    @apply sticky z-20 px-3 py-2.5 sm:px-4;
    bottom: max(.6rem, env(safe-area-inset-bottom));
}
.back-link, .primary-action, .secondary-action {
    @apply inline-flex min-h-10 items-center justify-center gap-2 rounded-lg text-xs font-bold transition-colors
        focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 sm:text-sm;
}
.back-link {
    @apply text-teal-800 hover:underline dark:text-teal-300;
}
.primary-action {
    @apply bg-teal-800 px-3 text-white hover:bg-teal-900 disabled:cursor-wait disabled:opacity-70 sm:px-5;
}
.secondary-action {
    @apply border border-slate-300 bg-white px-3 text-slate-700 hover:bg-slate-100
        disabled:cursor-wait disabled:opacity-70 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700;
}
.editor-panel :deep(.tiptap-container) {
    font-family: inherit;
    box-shadow: none;
}
.editor-panel :deep(.editor-content) {
    padding: clamp(.75rem, 2.5vw, 1.75rem);
    overflow-x: auto;
}
.editor-panel :deep(.toolbar) {
    padding: .5rem;
    gap: .4rem;
}
.editor-panel :deep(.button-group) {
    flex-wrap: wrap;
    max-width: 100%;
}
.editor-panel :deep(.separator) {
    display: none;
}
</style>
