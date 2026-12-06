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

const props = defineProps({
    order: Object,
});
const form = ref({
    manual_payment_confirmed: false,
    payment_reference: '',
    id: props.order.data.id,
    status: props.order.data.payment_status ? props.order.data.status : -1,
    delivered: Boolean(props.order.data.delivered_at),
    coupon_amount: props.order.data.coupon_amount,
    delivery_methode: props.order.data.delivery_methode,
    address: props.order.data.address.address,
    city: props.order.data.address.city_id,
    postal_code: props.order.data.address.postal_code,
    user: props.order.data.user.id,
});
const total_amount = ref(0);
const VAT = ref(0);
const delivery_amount = ref(0);
const coupon_amount = ref(0);
const paying_amount = ref(0);
const loading = ref(false);
const products = ref(props.order.data.items);

let quoteSequence = 0;
const payAmountChanged = () => productSelection(null);
const productSelection = async (items) => {
    products.value = items === null ? products.value : items;
    if (props.order.data.financial_locked) {
        total_amount.value = props.order.data.total_amount;
        delivery_amount.value = props.order.data.delivery_amount;
        VAT.value = props.order.data.VAT;
        paying_amount.value = props.order.data.paying_amount;
        return;
    }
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
                await axios.post(route('admin.orders.update'), data.value, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                        'X-HTTP-Method-Override': 'PUT'
                    }
                }).then(res => {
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
productSelection(null);
</script>

<template>
    <Layout>
        <LoadingComponent :loading="loading"/>
        <p v-if="props.order.data.financial_locked" class="p-4">اطلاعات مالی و اقلام این سفارش ثبت شده‌اند؛ فقط وضعیت قابل تغییر است.</p>
        <label v-if="form.status === 2" class="p-4 block"><input v-model="form.delivered" type="checkbox"/> تحویل کالا به مشتری تأیید شده است</label>
        <form @submit.prevent="sendData">
            <div v-if="form.status >= 0 && !props.order.data.payment_status" class="p-4 space-y-3">
                <p>در صورت ثبت پرداخت دستی، شناسه رسید و تأیید دریافت واقعی وجه لازم است.</p>
                <input v-model="form.payment_reference" placeholder="شناسه رسید پرداخت" maxlength="100" class="text-black"/>
                <label class="block"><input type="checkbox" v-model="form.manual_payment_confirmed"/> دریافت وجه را بررسی و تأیید می‌کنم.</label>
            </div>
            <div
                class="space-y-6 py-4 *:w-full *:h-fit md:space-y-0 md:flex md:flex-wrap md:justify-center md:gap-5 *:md:w-[45%]">
                <admin-address v-model="form.city"
                               @update-value="productSelection(null)"/>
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
                        <option :selected="form.status===3" value="3">مرجوع شده</option>
                        <option :selected="form.status===4" value="4">لغو شده</option>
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
                    <AdminOrderItemsModal v-if="!props.order.data.financial_locked" :order_items="products" @dataSend="productSelection($event)"/>
                    <SelectOrderUserModal v-if="!props.order.data.financial_locked" v-model="form.user"/>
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
