<script setup>
import axios from "axios";
import {ref} from "vue";
import {errorMessage} from "@/Pages/Components/Helper/requestError.js";

const props = defineProps({
    address: {type: Object, default: null},
});
const emit = defineEmits(["saved", "cancel"]);

const postcode = ref(props.address?.postcode ?? "");
const error = ref("");
const saving = ref(false);
const postcodeDigits = "۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩";

async function save() {
    if (saving.value) return;
    saving.value = true;
    error.value = "";
    try {
        const {data} = await axios.patch(route("cart.address.update"), {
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
            <label>کد پستی ۱۰ رقمی
                <input v-model="postcode" type="text" required maxlength="10" inputmode="numeric" dir="ltr"
                       pattern="[0-9۰-۹٠-٩]{10}" autocomplete="postal-code">
            </label>
        </fieldset>
        <p v-if="error" role="alert" class="checkout-error">{{ error }}</p>
        <div class="flex flex-wrap gap-2">
            <button type="submit" class="checkout-btn checkout-primary" :disabled="saving">
                {{ saving ? 'در حال استعلام…' : 'استعلام و ذخیرهٔ نشانی' }}
            </button>
            <button type="button" class="checkout-btn checkout-secondary" :disabled="saving" @click="emit('cancel')">انصراف</button>
        </div>
    </form>
</template>
