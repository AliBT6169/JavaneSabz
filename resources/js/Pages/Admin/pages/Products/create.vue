<script setup>

import AdminButton from "@/Pages/Admin/Components/Admin-Button.vue";
import {Link} from "@inertiajs/vue3";
import AdminInput from "@/Pages/Admin/Components/AdminInput.vue";
import Layout from "@/Pages/Admin/Components/Layout.vue";
import {onMounted, ref} from "vue";
import ToastWarning from "@/Pages/Admin/Components/ToastWarning.vue";
import axios, {toFormData} from "axios";
import {useToast} from "vue-toastification";
import AdminDataList from "@/Pages/Admin/Components/AdminDataList.vue";
import ProductVariationModal from "@/Pages/Admin/pages/Products/ProductVariationModal.vue";
import ProductAssistant from "@/Pages/Admin/pages/Products/ProductAssistant.vue";
import TipTapInput from "@/Pages/Components/Form/TipTapInput.vue";
import SvgIcon from "@/Pages/Components/svg-component.vue";

import LoadingComponent from "@/Pages/Components/Home/LoadingComponent.vue";
import Multiselect from "vue-multiselect";

const VariationsData = ref([]);
const productImage = ref('');
const equipments = ref([]);
const loading = ref(false);
const equipmentSelected = ref([]);
const assistantOpen = ref(false);

onMounted(async () => {
    await axios.get(route('admin.equipments.getAll')).then(res => {
        console.log(res.data.equipments);
        equipments.value = res.data.equipments;
    }).catch(err => {
        console.log(err);
    });
})
const form = ref({
    name: '',
    brand: '',
    category: '',
    description: '',
    is_active: 1,
});

const fileToSend = ref('');
const onFileChange = async (event) => {
    loading.value = true;
    const file = await checkIfItsHEIC(event.target.files[0]);
    productImage.value = file;
    fileToSend.value = file;
    if (file) {
        const reader = new FileReader();
        reader.onloadend = (e) => {
            productImage.value = e.target.result;
        };
        reader.readAsDataURL(file);

    } else {
        productImage.value = '';
    }
    loading.value = false;
}

const checkIfItsHEIC = async (file) => {
    if (!file) return file;
    const converted = ref(file);
    if (file.name.toLowerCase().endsWith('.heic') || file.name.toLowerCase().endsWith('.heif')) {
        const {default: heic2any} = await import('heic2any');
        converted.value = await heic2any({
            blob: file,
            toType: "image/jpeg",
        });
    }
    return new File([converted.value], file.name.replace(/\.[^/.]+$/, ".jpg"), {
        type: "image/jpeg",
    });
}
const saveChanges = async () => {
    const content = {
        component: ToastWarning,
        props: {
            message: 'آیا مطمعن به ساخت این محصول هستید؟'
        },
        listeners: {
            set: async () => {
                loading.value = true;
                const formData = new FormData();
                toFormData(form.value, formData);
                if (document.querySelector('#image').files[0] != null)
                    formData.append('image', fileToSend.value);
                for (let i = 0; i < equipmentSelected.value.length; i++) {
                    formData.append('equipments[' + i + ']', equipmentSelected.value[i].id);
                }
                VariationsData.value.map((item, index) => {
                    if (item.data !== undefined) {
                        formData.append('variation[' + index + '][size]', item.data.size);
                        formData.append('variation[' + index + '][weight]', item.data.weight);
                        formData.append('variation[' + index + '][price]', item.data.price);
                        formData.append('variation[' + index + '][quantity]', item.data.quantity);
                        formData.append('variation[' + index + '][off_sale]', item.data.off_sale);
                        formData.append('variation[' + index + '][is_active]', item.data.is_active);
                        formData.append('variation[' + index + '][is_special]', item.data.is_special === true ? 1 : 0);
                        let counter = 0;
                        item.images.forEach((imageItem) => {
                            formData.append('variation[' + index + '][image][' + counter + ']', imageItem)
                            counter++;
                        });
                    }
                });
                await axios.post(route('admin.products.store'), formData).then((res) => {
                    loading.value = false;
                    toast.success('عملیات موفقیت آمیز بود')
                }).catch((err) => {
                    loading.value = false;
                    toast.error(err.response.data.message)
                })
            }
        }
    }
    let toast = useToast();
    toast.warning(content)
}
const VariationDataChanged = (index, value) => {
    VariationsData.value[index] = value;
}
</script>


<template>
    <Layout>
        <LoadingComponent :loading="loading"/>
        <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
            <div class="product-create-modes" role="group" aria-label="روش افزودن محصول">
                <button type="button" :aria-pressed="!assistantOpen" @click="assistantOpen = false">افزودن دستی</button>
                <button type="button" :aria-pressed="assistantOpen" @click="assistantOpen = true">
                    <SvgIcon name="magic" aria-hidden="true"/> دستیار افزودن محصول
                </button>
            </div>
            <Link :href="route('admin.products.index')" class="product-create-back">
                <SvgIcon name="chev-right" aria-hidden="true"/> فهرست محصولات
            </Link>
        </div>
        <ProductAssistant v-show="assistantOpen"/>
        <form v-show="!assistantOpen" @submit.prevent="saveChanges" class="pb-20">
            <label for="image"
                   class="mb-4 cursor-pointer w-60 m-auto flex justify-center items-center duration-300 hover:scale-95 overflow-hidden">
                <input type="file" id="image"
                       accept="
    .jpg,.jpeg,.png,.gif,.webp,.svg,.bmp,.tif,.tiff,
    .ico,.heic,.heif,.avif,.jfif,.pjpeg,.pjp,
    .raw,.arw,.cr2,.cr3,.nef,.orf,.raf,.rw2,.sr2,.dng"
                       class="invisible absolute" @change="onFileChange">
                <img :src="productImage === ''?'/images/default/product.png':productImage"
                     class="size-40 rounded-full border-4 border-adminColor2
             dark:border-adminColor3"
                     alt="">
            </label>
            <div
                class="space-y-6 *:space-y-6 *:md:space-y-0 *:md:flex *:md:justify-between *:md:items-center *:md:gap-6">
                <div class="">
                    <AdminInput name="نام محصول" v-model="form.name"/>
                    <div class="w-full">
                        <div class="text-sm px-3">وضعیت :</div>
                        <div class="flex items-center gap-4 p-3 bg-adminColor1 rounded-lg border-adminColor2 border-2 placeholder-adminColor2 focus:ring-adminColor2
                focus:border-adminColor2 dark:bg-gray-600 dark:placeholder-adminColor4">
                            <label for="active">فعال</label>
                            <input checked @change="form.is_active=1" type="radio" id="active"
                                   name="is_active"
                                   class="text-adminColor2 cursor-pointer  focus:ring-0 dark:text-adminColor3">
                            <label for="de_active">غیر فعال</label>
                            <input @change="form.is_active=0" type="radio" id="de_active"
                                   name="is_active"
                                   class="text-adminColor2 cursor-pointer focus:ring-0 dark:text-adminColor3">
                        </div>
                    </div>
                </div>
                <!--                brand & Categories section-->
                <div class="">
                    <!--                    Categories-->
                    <AdminDataList @selected="form.category=$event" key="brand" label="دسته بندی"
                                   :route="route('admin.categories.show')"/>
                    <!--                    brands-->
                    <AdminDataList @selected="form.brand=$event" key="category" label="برند"
                                   :route="route('admin.brands.show')"/>
                </div>
                <div class="">
                    <Multiselect
                        deselect-label="برای حذف کلیک کنید"
                        select-label="برای انتخاب کلیک کنید"
                        :options="equipments"
                        v-model="equipmentSelected"
                        :multiple="true"
                        placeholder="جزئیات محصول را انتخاب کنید"
                        track-by="id"
                        label="name"/>
                    <div class="w-full"></div>
                </div>
                <div class="!block !space-y-0">
                    <div class="pr-3">توضیحات :</div>
                    <TipTapInput v-model:content="form.description" label="توضیحات محصول" :media-upload="false"/>
                </div>
                <div class="flex !justify-center flex-wrap gap-5 !space-y-0">
                    <product-variation-modal v-for="(item, index) in VariationsData" variation_data=""
                                             @delete="VariationsData.splice(index,1)"
                                             @dataSend="VariationDataChanged(index,$event)" :component_index="index"/>
                    <div class="py-10 px-12 rounded-xl cursor-pointer bg-black/30 text-5xl"
                         @click="()=>VariationsData.push([])">+
                    </div>
                </div>
                <div class="*:text-center md:!justify-end *:my-2">
                    <admin-button text="ثبت" type="submit"/>
                    <Link :href="route('admin.products.index')">
                        <admin-button text="لغو" type="cancel"/>
                    </Link>
                </div>
            </div>
        </form>
    </Layout>
</template>
<style scoped>
.product-create-modes {
    @apply flex flex-wrap gap-1 rounded-xl border border-slate-300/80 bg-white/70 p-1 dark:border-slate-700 dark:bg-slate-900/50;
}

.product-create-modes button, .product-create-back {
    @apply inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:text-slate-100 dark:hover:bg-slate-700 sm:px-3.5 sm:text-sm;
}

.product-create-modes button[aria-pressed="true"] {
    @apply bg-[#dceee0] text-[#173c2c] dark:bg-[#315344] dark:text-[#effaf0];
}

.product-create-modes :deep(svg), .product-create-back :deep(svg) {
    @apply size-3.5 fill-current;
}

:deep(.multiselect__option) {
    @apply bg-adminColor2/50;
}

:deep(.multiselect__element) {
    @apply bg-adminColor1;
}
</style>
<style src="vue-multiselect/dist/vue-multiselect.min.css"></style>
