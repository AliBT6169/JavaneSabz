<script setup>
import axios from "axios";
import {onMounted, ref} from "vue";
import {useToast} from "vue-toastification";
import InputBT1 from "@/Pages/Components/Form/Input-BT1.vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import ToastWarning from "@/Pages/Admin/Components/ToastWarning.vue";
import {connectUsModalVisibility} from "@/Pages/Components/Helper/Helper.js";

const dialog = ref(null);
const form = ref({name: '', phone: '', text: ''});
const sending = ref(false);
let trigger;

onMounted(() => {
    trigger = document.activeElement;
    dialog.value?.focus();
});

function close() {
    connectUsModalVisibility.value = false;
    if (trigger?.getClientRects().length) trigger.focus();
}

function confirmSend() {
    const toast = useToast();
    toast.warning({
        component: ToastWarning,
        props: {message: 'پیام برای فروشگاه ارسال شود؟'},
        listeners: {
            set: async () => {
                if (sending.value) return;
                sending.value = true;
                try {
                    const {data} = await axios.post(route('textToAdmin'), form.value);
                    toast.success(data);
                    close();
                } catch (error) {
                    toast.error(error.response?.data?.message || 'ارسال پیام انجام نشد.');
                } finally {
                    sending.value = false;
                }
            },
        },
    });
}
</script>

<template>
    <div class="contact-overlay" @click.self="close" @keydown.esc.stop="close">
        <div ref="dialog" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="store-contact-title" class="contact-dialog">
            <div class="contact-heading">
                <h2 id="store-contact-title">ارسال پیام به فروشگاه</h2>
                <button type="button" aria-label="بستن" @click="close">
                    <SvgComponent name="close" class="size-5" aria-hidden="true"/>
                </button>
            </div>
            <form class="space-y-3" @submit.prevent="confirmSend">
                <InputBT1 v-model="form.name" label-text="نام و نام خانوادگی"/>
                <InputBT1 v-model="form.phone" label-text="شماره همراه"/>
                <InputBT1 v-model="form.text" label-text="پیام" :multi-line="true"/>
                <button type="submit" class="send-message" :disabled="sending">ارسال پیام</button>
            </form>
        </div>
    </div>
</template>

<style scoped>
.contact-overlay { position: fixed; inset: 0; z-index: 60; display: grid; place-items: center; padding: 1rem; background: #13271eb3; }
.contact-dialog { width: min(100%, 28rem); max-height: 85dvh; overflow: auto; padding: 1.25rem; border-radius: 1rem; background: var(--store-card); color: var(--store-ink); }
.contact-heading { display: flex; justify-content: space-between; align-items: center; gap: .5rem; margin-bottom: .8rem; }
.contact-heading h2 { font-weight: 900; font-size: 1.1rem; }
.contact-heading button, .send-message { min-height: 2.75rem; padding-inline: .65rem; border-radius: .65rem; }
.contact-heading button { background: var(--store-soft); }
.send-message { margin-top: .25rem; background: #1d5038; color: white; font-weight: 700; }
.send-message:disabled { opacity: .6; }
</style>
