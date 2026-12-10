<script setup>
import axios from "axios";
import {ref} from "vue";
import ProvinceCityFields from "@/Pages/Components/Form/ProvinceCityFields.vue";
import {errorMessage} from "@/Pages/Components/Helper/requestError.js";

const props = defineProps({
    address: {type: Object, default: null},
    provinces: {type: Array, required: true},
});
const emit = defineEmits(["saved", "cancel"]);

const province = ref(props.address?.province_id ?? "");
const city = ref(props.address?.city_id ?? "");
const address = ref(props.address?.address ?? "");
const postcode = ref(props.address?.postcode ?? "");
const error = ref("");
const cityBusy = ref(false);
const saving = ref(false);
const postcodeDigits = "۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩";

async function save() {
    if (saving.value || cityBusy.value) return;
    saving.value = true;
    error.value = "";
    try {
        const {data} = await axios.patch(route("cart.address.update"), {
            city_id: city.value,
            address: address.value.trim(),
            postcode: String(postcode.value).trim().replace(/[۰-۹٠-٩]/g, digit => String(postcodeDigits.indexOf(digit) % 10)),
        });
        emit("saved", data.data);
    } catch (problem) {
        error.value = errorMessage(problem);
    } finally {
        saving.value = false;
    }
}
</script>

<template>
    <form class="checkout-form" @submit.prevent="save">
        <fieldset :disabled="saving">
            <ProvinceCityFields v-model:province="province" v-model:city="city" :provinces="provinces" @busy="cityBusy = $event"/>
            <label>نشانی کامل
                <textarea v-model="address" rows="2" required maxlength="500" autocomplete="street-address"
                          placeholder="خیابان، کوچه، پلاک و واحد"></textarea>
            </label>
            <label>کد پستی ۱۰ رقمی
                <input v-model="postcode" type="text" required maxlength="10" inputmode="numeric" dir="ltr"
                       pattern="[0-9۰-۹٠-٩]{10}" autocomplete="postal-code">
            </label>
        </fieldset>
        <p v-if="error" role="alert" class="checkout-error">{{ error }}</p>
        <div class="flex flex-wrap gap-2">
            <button type="submit" class="checkout-btn checkout-primary" :disabled="saving || !city || cityBusy">
                {{ saving ? 'در حال ذخیره…' : 'ذخیرهٔ نشانی' }}
            </button>
            <button type="button" class="checkout-btn checkout-secondary" :disabled="saving" @click="emit('cancel')">انصراف</button>
        </div>
    </form>
</template>
