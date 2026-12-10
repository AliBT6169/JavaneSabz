<script setup>
import axios from "axios";
import {Link, usePage} from "@inertiajs/vue3";
import {computed, nextTick, onBeforeUnmount, ref, watch} from "vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import DarkLight from "@/Pages/Components/Home/DarkLight.vue";
import {useAuthStore} from "@/Pages/Components/Helper/authStore.js";
import {Modal, ModalComponent, modalSet} from "@/Pages/Components/Helper/Helper.js";
import SearchResultBox from "@/Pages/Components/searchResultBox.vue";

defineProps({settings: {type: Object, required: true}, hideSearch: Boolean});

const page = usePage();
const auth = useAuthStore();
const query = ref(page.props.query ?? '');
const showSuggestions = ref(false);
const results = ref([]);
const searching = ref(false);
const searchFailed = ref(false);
const dialog = ref(null);
let trigger;

const number = new Intl.NumberFormat('fa-IR');
const accountLabel = computed(() => auth.isAuthenticated ? 'حساب من' : 'ورود و ثبت‌نام');
const cartQuantity = computed(() => auth.Products.reduce((total, item) => total + Number(item.quantity || 0), 0));

function closeDialog() {
    Modal.value = false;
    ModalComponent.value = null;
}

watch(Modal, async (open) => {
    if (open) {
        trigger = document.activeElement;
        await nextTick();
        dialog.value?.focus();
    } else {
        trigger?.focus();
        trigger = null;
    }
});

watch(() => page.url, () => {
    query.value = page.props.query ?? '';
    showSuggestions.value = false;
    if (Modal.value) closeDialog();
});
onBeforeUnmount(closeDialog);

watch([query, showSuggestions], ([input, open], _, onCleanup) => {
    results.value = [];
    searching.value = false;
    searchFailed.value = false;
    const search = input.trim();
    if (!open || !search) return;

    searching.value = true;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
        try {
            const {data} = await axios.get(route('ProductSearch', {q: search}), {signal: controller.signal});
            results.value = data.slice(0, 4);
        } catch {
            if (!controller.signal.aborted) searchFailed.value = true;
        } finally {
            if (!controller.signal.aborted) searching.value = false;
        }
    }, 200);
    onCleanup(() => {
        clearTimeout(timer);
        controller.abort();
    });
});
</script>

<template>
    <header class="store-header" :class="{'without-search': hideSearch}">
        <Link :href="route('index')" class="store-brand" aria-label="خانهٔ جوانه سبز">
            <img :src="settings.icon || '/images/default/logo.png'" width="56" height="56" alt="">
            <span>
                <strong>جوانه سبز</strong>
                <small>فروشگاه محصولات کشاورزی</small>
            </span>
        </Link>

        <form v-if="!hideSearch" class="store-search" role="search" method="get" :action="route('searchPage')"
              @focusout="(event) => { if (!event.currentTarget.contains(event.relatedTarget)) showSuggestions = false; }"
              @keydown.esc.stop="showSuggestions = false">
            <input v-model="query" name="q" type="search" maxlength="100" autocomplete="off"
                   aria-label="جستجوی محصولات" placeholder="نام محصول یا نوع بسته را جست‌وجو کنید"
                   @focus="showSuggestions = true" @input="showSuggestions = true">
            <button type="submit" class="search-submit" aria-label="جستجو">
                <SvgComponent name="search" class="size-5" aria-hidden="true"/>
            </button>
            <SearchResultBox v-if="showSuggestions && query.trim()" :query="query.trim()"
                             :results="results" :searching="searching" :failed="searchFailed"/>
        </form>

        <div class="store-actions">
            <Link :href="route(auth.isAuthenticated ? 'dashboard' : 'login')" class="store-action" :aria-label="accountLabel" :title="accountLabel">
                <SvgComponent name="person" class="size-5" aria-hidden="true"/>
                <span class="action-label">{{ accountLabel }}</span>
            </Link>
            <Link v-if="auth.user?.is_admin" :href="route('admin.AdminDashboard')" class="store-action" aria-label="پنل مدیریت" title="پنل مدیریت">
                <SvgComponent name="admin" class="size-5" aria-hidden="true"/>
            </Link>
            <button type="button" class="store-action desktop-action" aria-label="علاقه‌مندی‌ها" title="علاقه‌مندی‌ها" @click="modalSet('Favorite')">
                <SvgComponent name="like" class="size-5 fill-none" aria-hidden="true"/>
            </button>
            <DarkLight/>
            <Link :href="route('cart.show')" class="store-action cart-action desktop-action" aria-label="سبد خرید">
                <SvgComponent name="cart" class="size-5" aria-hidden="true"/>
                <span class="action-label">سبد خرید</span>
                <span v-if="cartQuantity" class="cart-count">{{ number.format(cartQuantity) }}</span>
            </Link>
        </div>

        <div v-if="Modal" class="store-overlay" @click.self="closeDialog" @keydown.esc.stop="closeDialog">
            <div ref="dialog" tabindex="-1" role="dialog" aria-modal="true" aria-label="حساب و خرید" class="store-dialog">
                <button type="button" class="store-action mb-3" aria-label="بستن" @click="closeDialog">
                    <SvgComponent name="close" class="size-5" aria-hidden="true"/>
                </button>
                <component :is="ModalComponent"/>
            </div>
        </div>
    </header>
</template>

<style scoped>
.store-header { display: grid; width: 100%; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: clamp(.85rem, 2vw, 2rem); padding-block: .2rem; }
.store-header.without-search { grid-template-columns: minmax(0, 1fr) auto; }
.store-brand { display: inline-flex; min-width: 0; align-items: center; gap: .6rem; color: var(--store-ink); }
.store-brand img { width: 3.5rem; height: 3.5rem; object-fit: contain; }
.store-brand strong, .store-brand small { display: block; }
.store-brand strong { font-size: 1.3rem; font-weight: 900; line-height: 1.25; }
.store-brand small { margin-top: .2rem; color: var(--store-muted); font-size: .73rem; white-space: nowrap; }

.store-search { position: relative; min-width: 0; }
.store-search input { width: 100%; min-height: 3rem; padding: .6rem .9rem .6rem 3.2rem; border: 1px solid var(--store-line); border-radius: .85rem; background: var(--store-card); color: var(--store-ink); font-size: .9rem; }
.store-search input::placeholder { color: var(--store-muted); }
.store-search input:focus { border-color: var(--store-accent); outline: 2px solid var(--store-accent); outline-offset: 1px; }
.search-submit { position: absolute; inset-block-start: .3rem; inset-inline-end: .3rem; display: grid; width: 2.4rem; height: 2.4rem; place-items: center; border-radius: .6rem; color: var(--store-accent); }
.search-submit:hover { background: var(--store-soft); }
.store-actions { display: flex; align-items: center; gap: .4rem; }
.store-action { display: inline-flex; min-width: 2.75rem; min-height: 2.75rem; align-items: center; justify-content: center; gap: .4rem; padding-inline: .6rem; border: 1px solid var(--store-line); border-radius: .75rem; color: var(--store-ink); background: var(--store-card); font-size: .8rem; font-weight: 700; white-space: nowrap; }
.store-action:hover { border-color: var(--store-accent); color: var(--store-accent); }
.cart-action { border-color: #1d5038; background: #1d5038; color: white; }
.cart-action:hover { border-color: #286147; background: #286147; color: white; }
.cart-count { min-width: 1.25rem; padding-inline: .25rem; border-radius: 999px; background: #e4efae; color: #193628; text-align: center; }
.store-overlay { position: fixed; inset: 0; z-index: 60; display: grid; place-items: center; padding: 1rem; background: #13271eb3; }
.store-dialog { width: min(100%, 55rem); max-height: 85dvh; overflow: auto; padding: clamp(.85rem, 2.5vw, 2rem); border-radius: 1.2rem; background: var(--store-card); color: var(--store-ink); }

@media (max-width: 960px) { .action-label { display: none; } }
@media (max-width: 767px) {
    .store-header { grid-template-columns: minmax(0, 1fr) auto; gap: .6rem; }
    .store-search { grid-column: 1 / -1; grid-row: 2; }
    .store-brand img { width: 2.8rem; height: 2.8rem; }
    .store-brand strong { font-size: 1.1rem; }
    .store-brand small { font-size: .68rem; }
    .desktop-action { display: none; }
}
</style>
