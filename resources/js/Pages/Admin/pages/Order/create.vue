<script setup>
import Layout from "@/Pages/Admin/Components/Layout.vue";
import AdminInput from "@/Pages/Admin/Components/AdminInput.vue";
import AdminButton from "@/Pages/Admin/Components/Admin-Button.vue";
import {Link} from "@inertiajs/vue3";
import {ref} from "vue";
import ToastWarning from "@/Pages/Admin/Components/ToastWarning.vue";
import {useToast} from "vue-toastification";
import AdminOrderItemsModal from "@/Pages/Admin/Components/AdminOrderItemsModal.vue";
import AdminAddress from "@/Pages/Admin/Components/Admin-Address.vue";
import SelectOrderUserModal from "@/Pages/Admin/pages/Order/SelectOrderUserModal.vue";

import AdminCheckBoxInput from "@/Pages/Admin/Components/adminCheckBoxInput.vue";
import LoadingComponent from "@/Pages/Components/Home/LoadingComponent.vue";

const form = ref({
    manual_payment_confirmed: false,
    payment_reference: '',
    status: -1,
    coupon_amount: 0,
    address: null,
    delivery_methode: 'pishtaz',
    city: 126,
    postal_code: null,
    user: null,
});
const total_amount = ref(0);
const loading = ref(false);
const VAT = ref(0);
const delivery_amount = ref(0);
const coupon_amount = ref(0);
const paying_amount = ref(0);
const products = ref([]);

let quoteSequence = 0;
const payAmountChanged = () => productSelection(null);
const productSelection = async (items) => {
    products.value = items === null ? products.value : items;
    const sequence = ++quoteSequence;
    if (!products.value.length) {
        total_amount.value = delivery_amount.value = VAT.value = paying_amount.value = 0;
        return;
    }
    try {
        const {data} = await axios.post(route('admin.orders.quote'), {
            city: form.value.city, coupon_amount: Math.trunc(Number(form.value.coupon_amount) || 0),
            items: products.value.map(item => ({id: item.id, order_quantity: Number(item.order_quantity)})),
        });
        if (sequence !== quoteSequence) return;
        total_amount.value = data.total_amount;
        delivery_amount.value = data.delivery_amount;
        VAT.value = data.VAT;
        paying_amount.value = data.paying_amount;
    } catch (error) { useToast().error(error.response?.data?.message || 'محاسبه مبلغ انجام نشد.'); }
};
const sendData = async () => {
    const content = {
        component: ToastWarning,
        props: {
            message: 'آیا مطمعن به ذخیره این سفارش هستید؟'
        },
        listeners: {
            set: async () => {
                loading.value = true;
                const filteredProducts = ref(products.value.map(({
                                                                     images,
                                                                     name,
                                                                     value,
                                                                     weight,
                                                                     price,
                                                                     quantity,
                                                                     sale_price,
                                                                     order_item_id,
                                                                     delivery_amount,
                                                                     off_sale,
                                                                     ...rest
                                                                 }) => rest));
                const data = ref(form.value);
                data.value.items = filteredProducts.value;
                await axios.post(route('admin.orders.store'), data.value).then(res => {
                    loading.value = false;
                    useToast().success(res.data);
                }).catch(err => {
                    loading.value = false;
                    useToast().error(err.response.data.message)
                });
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
            <div v-if="form.status >= 0" class="p-4 space-y-3">
                <p>در صورت ثبت پرداخت دستی، شناسه رسید و تأیید دریافت واقعی وجه لازم است.</p>
                <input v-model="form.payment_reference" placeholder="شناسه رسید پرداخت" maxlength="100" class="text-black"/>
                <label class="block"><input type="checkbox" v-model="form.manual_payment_confirmed"/> دریافت وجه را بررسی و تأیید می‌کنم.</label>
            </div>
            <div
                class="space-y-6 py-4 *:w-full *:h-fit md:space-y-0 md:flex md:flex-wrap md:items-center md:justify-center md:gap-5 *:md:w-[45%]">
                <admin-address v-model="form.city" @update:modelValue="productSelection(null)"/>
                <admin-input v-model="form.address" name="آدرس"/>
                <admin-input v-model="form.postal_code" name="کد پستی"/>
                <admin-check-box-input v-model="form.delivery_methode"/>
                <admin-input @input="payAmountChanged" type="number" v-model="form.coupon_amount"
                             name="تخفیف"/>
                <div class="border-2 pr-2 rounded-xl border-adminColor3 h-fit items-center flex justify-between w-full">
                    <div class="">وضعیت:</div>
                    <select @change="form.status = Number($event.target.value)"
                            class="adminOrderEditItems w-60 text-center cursor-pointer bg-adminColor2 dark:bg-adminColor4"
                            name="" id="">
                        <option :selected="form.status===-1" value="-1">در انتظار
                            پرداخت
                        </option>
                        <option :selected="form.status===0" value="0">در انتظار تایید</option>
                        <option :selected="form.status===1" value="1">در انتظار آماده سازی</option>
                        <option :selected="form.status===2" value="2">ارسال شده</option>
                    </select>
                </div>
                <div class="adminOrderEditItems">
                    <div class="">هزینه ارسال:</div>
                    <div class="">{{ delivery_amount.toLocaleString('fa-IR') }}</div>
                </div>
                <div class="adminOrderEditItems">
                    <div class="">مالیات:</div>
                    <div class="">{{ VAT.toLocaleString('fa-IR') }}</div>
                </div>
                <div class="adminOrderEditItems">
                    <div class="">جمع کل:</div>
                    <div class="">{{ total_amount.toLocaleString('fa-IR') }}</div>
                </div>
                <div class="adminOrderEditItems">
                    <div class="">مبلغ پرداختی:</div>
                    <div class="">{{ paying_amount.toLocaleString('fa-IR') }}</div>
                </div>
                <div
                    class="space-y-6 py-4 !h-fit *:w-full md:space-y-0 md:flex md:flex-wrap md:justify-center md:gap-5 *:md:w-[45%]">
                    <AdminOrderItemsModal @dataSend="productSelection($event)"/>
                    <SelectOrderUserModal v-model="form.user"/>
                </div>
                <div class="space-y-2 md:space-y-0 md:flex md:gap-4 md:justify-end md:!w-[90%]">
                    <admin-button type="submit" text="ثبت"/>
                    <Link class="block" :href="route('admin.orders.index')">
                        <admin-button type="cancel" text="لغو"/>
                    </Link>
                </div>
            </div>
        </form>
    </Layout>
</template>
