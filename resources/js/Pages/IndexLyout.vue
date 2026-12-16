<script setup>
import {computed, watchEffect} from "vue";
import {usePage} from "@inertiajs/vue3";
import Header from "@/Pages/Parts/Header.vue";
import Navigation from "@/Pages/Components/Home/navigation.vue";
import Footer from "@/Pages/Parts/Footer.vue";
import {useIndexStore} from "@/Pages/Components/Helper/indexData.js";

defineProps({landing: Boolean, purchaseDock: Boolean, hideHeaderSearch: Boolean, conversation: Boolean});
const page = usePage();
const settings = computed(() => page.props.site?.settings?.data ?? {});
const index = useIndexStore();
watchEffect(() => {
    if (page.props.site) index.setSetting(page.props.site);
});
</script>

<template>
    <div class="storefront-frame" :class="{'landing-frame': landing, 'with-purchase-dock': purchaseDock, 'conversation-frame': conversation}">
        <Header v-if="!conversation" :settings="settings" :hide-search="hideHeaderSearch"/>
        <Navigation v-if="!conversation"/>
        <slot/>
        <Footer v-if="!conversation" :settings="settings"/>
    </div>
</template>

<style scoped>
.storefront-frame {
    --store-ink: #172f25;
    --store-muted: #526357;
    --store-card: #fff;
    --store-line: #dce5d8;
    --store-accent: #1c6040;
    --store-soft: #eaf2e4;
    display: flex;
    width: min(100%, 83rem);
    flex-direction: column;
    align-items: center;
    gap: clamp(1rem, 3vw, 2rem);
    margin-inline: auto;
    padding: .75rem clamp(.8rem, 3vw, 2rem) 2rem;
    color: var(--store-ink);
}
.landing-frame { gap: 1rem; }
:global(.dark .storefront-frame) {
    --store-ink: #edf4ec;
    --store-muted: #b7c8b9;
    --store-card: #202f27;
    --store-line: #35493b;
    --store-accent: #a4d8ac;
    --store-soft: #2e4436;
}
:global(body:has(.storefront-frame)) { background-color: #f5f6ef; }
:global(body.dark:has(.storefront-frame)), :global(.dark body:has(.storefront-frame)) { background-color: #142019; }
.storefront-frame :focus-visible { outline: 2px solid var(--store-accent); outline-offset: 2px; }
@media (max-width: 767px) {
    .storefront-frame { padding-bottom: calc(4.75rem + env(safe-area-inset-bottom)); }
    .with-purchase-dock { padding-bottom: calc(9.25rem + env(safe-area-inset-bottom)); }
}
.storefront-frame.conversation-frame { width: 100%; padding: 0; }
</style>
