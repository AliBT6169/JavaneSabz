<script setup>
import axios from "axios";
import {onMounted, ref, watch} from "vue";
import {errorMessage} from "@/Pages/Components/Helper/requestError.js";

defineProps({provinces: {type: Array, required: true}});
const province = defineModel("province", {required: true});
const city = defineModel("city", {required: true});
const emit = defineEmits(["busy"]);
const cities = ref([]);
const error = ref("");
const loading = ref(false);
const attempt = ref(0);

onMounted(() => watch([province, attempt], async ([provinceId], previous, onCleanup) => {
    const controller = new AbortController();
    onCleanup(() => controller.abort());
    if (previous?.[0] != null && previous[0] !== provinceId) city.value = "";
    cities.value = [];
    error.value = "";
    loading.value = Boolean(provinceId);
    emit("busy", loading.value);
    if (!provinceId) return;

    try {
        const {data} = await axios.get(route("getCities", provinceId), {signal: controller.signal});
        cities.value = data;
    } catch (problem) {
        if (!controller.signal.aborted) error.value = errorMessage(problem);
    } finally {
        if (!controller.signal.aborted) {
            loading.value = false;
            emit("busy", Boolean(error.value));
        }
    }
}, {immediate: true}));
</script>

<template>
    <div class="checkout-pair">
        <label>استان
            <select v-model="province" required autocomplete="address-level1">
                <option disabled value="">انتخاب استان</option>
                <option v-for="item in provinces" :key="item.id" :value="item.id">{{ item.name }}</option>
            </select>
        </label>
        <label>شهر
            <select v-model="city" :disabled="!province || loading || Boolean(error)" required autocomplete="address-level2">
                <option disabled value="">{{ loading ? 'در حال بارگیری…' : 'انتخاب شهر' }}</option>
                <option v-for="item in cities" :key="item.id" :value="item.id">{{ item.name }}</option>
            </select>
        </label>
    </div>
    <div v-if="error" role="alert" class="checkout-error">
        {{ error }}
        <button type="button" class="checkout-text-link" @click="attempt++">تلاش دوباره</button>
    </div>
</template>
