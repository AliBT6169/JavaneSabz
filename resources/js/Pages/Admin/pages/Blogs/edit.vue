<script setup>
import Layout from "@/Pages/Admin/Components/Layout.vue";
import AdminInput from "@/Pages/Admin/Components/AdminInput.vue";
import AdminButton from "@/Pages/Admin/Components/Admin-Button.vue";
import {Link} from "@inertiajs/vue3";
import {ref} from "vue";
import ToastWarning from "@/Pages/Admin/Components/ToastWarning.vue";
import {useToast} from "vue-toastification";
import AdminStatusInput from "@/Pages/Admin/Components/AdminStatusInput.vue";
import CKEditorInput from "@/Pages/Components/Form/CKEditorInput.vue";
import {toFormData} from "axios";
import AdminPictureInput from "@/Pages/Admin/Components/AdminPictureInput.vue";
import LoadingComponent from "@/Pages/Components/Home/LoadingComponent.vue";

const props = defineProps({
    data: {
        type: Object,
        required: true
    }
});
const icon = ref(props.data.data.icon);
const form = ref({
    id: props.data.data.id,
    title: props.data.data.title,
    status: Number(props.data.data.status) === 1,
    description: props.data.data.description,
});

const preview = ref(null);
const loading = ref(false);

const sendData = async () => {
    const content = {
        component: ToastWarning,
        props: {
            message: 'آیا مطمعن به به روز رسانی این بلاگ هستید؟'
        },
        listeners: {
            set: async () => {
                loading.value = true;
                try {
                    const formData = toFormData({
                        ...form.value,
                        status: form.value.status ? '1' : '0',
                    }, new FormData());
                    const image = icon.value instanceof FormData ? icon.value.get('image') : icon.value;
                    formData.append('icon', image);
                    const res = await axios.post(route('admin.blogs.update'), formData);
                    useToast().success(res.data.message);
                    preview.value.innerHTML = res.data.data;
                } catch (err) {
                    useToast().error(err.response?.data?.message ?? 'ذخیره تغییرات وبلاگ انجام نشد.');
                } finally {
                    loading.value = false;
                }
            }
        }
    }
    const toast = useToast();
    toast.warning(content);

}
</script>

<template>
    <Layout>
        <LoadingComponent :loading="loading"/>
        <form @submit.prevent="sendData">
            <div
                class="space-y-6 py-4 ">
                <admin-input v-model="form.title" class="!w-60" name="موضوع"/>
                <AdminPictureInput v-model="icon"/>
                <AdminStatusInput name="وضعیت :" v-model="form.status"/>
                <CKEditorInput v-model="form.description"/>
                <div ref="preview"
                     class="w-full border-2 rounded-xl border-adminColor1 p-4 max-w-full overflow-hidden text-wrap">
                </div>
                <div class="space-y-2 md:space-y-0 md:flex md:gap-4 md:justify-end md:!w-[90%]">
                    <admin-button type="submit" text="ثبت"/>
                    <Link class="block" :href="route('admin.blogs.index')">
                        <admin-button type="cancel" text="لغو"/>
                    </Link>
                </div>
            </div>
        </form>
    </Layout>
</template>
