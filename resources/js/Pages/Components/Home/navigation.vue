<script setup>
import {computed, onBeforeUnmount, ref, watch} from "vue";
import {Link, usePage} from "@inertiajs/vue3";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import ConnectModal from "@/Pages/Components/Home/connect-modal.vue";
import {connectUsModalVisibility, modalSet} from "@/Pages/Components/Helper/Helper.js";

const page = usePage();
const desktop = ref(null);
const mobile = ref(null);

const defaults = [
    {title: 'خانه', icon: 'home', link: 'index'},
    {title: 'محصولات', icon: 'products', link: 'products.showAll'},
    {title: 'دسته‌بندی‌ها', icon: 'indexCategories', link: ''},
    {title: 'وبلاگ', icon: 'blog', link: 'blogs'},
    {title: 'درباره ما', icon: 'about', link: 'about-us'},
    {title: 'تماس با ما', icon: 'tell', link: ''},
];

const categories = computed(() => page.props.site?.categories ?? []);
const entries = computed(() => {
    const configured = page.props.site?.NavSetting?.data;
    const items = configured?.length ? configured : defaults;
    const assistant = {title: 'دستیار خرید', icon: 'comment', link: 'sales-assistant.show'};
    return [...items, ...(page.props.salesAssistantEnabled && !items.some(item => item.link === assistant.link) ? [assistant] : [])].map(item => {
        const isCategory = ['categories', 'indexCategories'].includes(item.icon) || /^دسته[\s‌]*بندی/.test(item.title);
        const isContact = !item.link && (item.icon === 'tell' || item.title === 'تماس با ما');
        const href = item.link && route().has(item.link) ? route(item.link) : null;
        const collections = Array.isArray(item.items) ? item.items : item.items?.data ?? [];
        return {...item, isCategory, isContact, href, collections};
    }).filter(item => item.href || item.isCategory || item.isContact || item.collections.length);
});
const mobileLinks = computed(() => entries.value.filter(item => !['index', 'products.showAll'].includes(item.link)
    && (!page.props.salesAssistantEnabled || item.link !== 'sales-assistant.show')));
const pathname = computed(() => new URL(page.url, 'http://localhost').pathname);
const catalogUrl = () => route('products.showAll');
const categoryLink = (item) => route('categories.products.show', {id: item.id, slug: item.slug});
const collectionLink = (item) => route('attributes.show', {id: item.id, slug: item.slug});
const active = (href) => new URL(href).pathname === pathname.value;

function closeMenu(event) {
    const open = event.currentTarget.querySelector('details[open]');
    if (open) {
        open.open = false;
        open.querySelector('summary')?.focus();
    }
}

function closeMenus() {
    for (const nav of [desktop.value, mobile.value]) {
        nav?.querySelectorAll('details[open]').forEach(item => { item.open = false; });
    }
}

function openContact(event) {
    const summary = event.currentTarget.closest('details')?.querySelector('summary');
    closeMenus();
    summary?.focus();
    connectUsModalVisibility.value = true;
}

watch(() => page.url, () => {
    closeMenus();
    connectUsModalVisibility.value = false;
});
onBeforeUnmount(() => { connectUsModalVisibility.value = false; });
</script>

<template>
    <nav ref="desktop" class="store-nav desktop-nav" aria-label="ناوبری فروشگاه" @keydown.esc="closeMenu">
        <ul class="desktop-links">
            <li v-for="(item, index) in entries" :key="index" class="desktop-entry">
                <Link v-if="item.href" :href="item.href" class="nav-link" :aria-current="active(item.href) ? 'page' : undefined">
                    <SvgComponent v-if="item.icon" :name="item.icon" class="size-[1.15rem]" aria-hidden="true"/>
                    {{ item.title }}
                </Link>
                <button v-else-if="item.isContact" type="button" class="nav-link" @click="openContact">
                    <SvgComponent name="tell" class="size-[1.15rem]" aria-hidden="true"/>
                    {{ item.title }}
                </button>
                <details v-if="item.isCategory || item.collections.length" name="store-desktop-menu">
                    <summary class="nav-link" :class="{'nav-toggle': item.href}"
                             :aria-label="item.href ? 'باز کردن مجموعه‌های ' + item.title : undefined">
                        <template v-if="!item.href">
                            <SvgComponent v-if="item.icon" :name="item.icon" class="size-[1.15rem]" aria-hidden="true"/>
                            {{ item.title }}
                        </template>
                        <SvgComponent name="chev-left" class="size-3 -rotate-90" aria-hidden="true"/>
                    </summary>
                    <ul class="nav-panel desktop-panel">
                        <li v-for="category in item.isCategory ? categories : []" :key="'category-' + category.id">
                            <Link :href="categoryLink(category)" class="panel-link" @click="closeMenus">{{ category.name }}</Link>
                        </li>
                        <li v-for="collection in item.collections" :key="'collection-' + collection.id">
                            <Link :href="collectionLink(collection)" class="panel-link" @click="closeMenus">{{ collection.name }}</Link>
                        </li>
                        <li v-if="item.isCategory && !categories.length">
                            <Link :href="catalogUrl()" class="panel-link" @click="closeMenus">مشاهدهٔ محصولات</Link>
                        </li>
                    </ul>
                </details>
            </li>
        </ul>
    </nav>

    <nav ref="mobile" class="store-nav mobile-nav" :class="{'with-assistant': page.props.salesAssistantEnabled}"
         aria-label="ناوبری موبایل فروشگاه" @keydown.esc="closeMenu">
        <Link :href="route('index')" class="mobile-item" :aria-current="active(route('index')) ? 'page' : undefined">
            <SvgComponent name="home" class="size-5" aria-hidden="true"/> خانه
        </Link>
        <Link :href="catalogUrl()" class="mobile-item" :aria-current="active(catalogUrl()) ? 'page' : undefined">
            <SvgComponent name="products" class="size-5" aria-hidden="true"/> محصولات
        </Link>
        <Link v-if="page.props.salesAssistantEnabled" :href="route('sales-assistant.show')"
              class="mobile-item mobile-assistant" @click="closeMenus">
            <SvgComponent name="comment" class="size-5" aria-hidden="true"/> دستیار خرید
        </Link>
        <Link :href="route('cart.show')" class="mobile-item" :aria-current="active(route('cart.show')) ? 'page' : undefined" @click="closeMenus">
            <SvgComponent name="cart" class="size-5" aria-hidden="true"/> سبد خرید
        </Link>
        <details class="mobile-more">
            <summary class="mobile-item">
                <SvgComponent name="admin-menu" class="size-5" aria-hidden="true"/> بیشتر
            </summary>
            <div class="nav-panel mobile-panel">
                <ul class="mobile-links">
                    <li v-for="(item, index) in mobileLinks" :key="index">
                        <button v-if="item.isContact" type="button" class="panel-link" @click="openContact">{{ item.title }}</button>
                        <Link v-else-if="item.href" :href="item.href" class="panel-link" @click="closeMenus">{{ item.title }}</Link>
                        <details v-else-if="item.isCategory">
                            <summary class="panel-link">
                                {{ item.title }}
                                <SvgComponent name="chev-left" class="size-3 -rotate-90" aria-hidden="true"/>
                            </summary>
                            <ul class="pr-3">
                                <li v-for="category in categories" :key="category.id">
                                    <Link :href="categoryLink(category)" class="panel-link" @click="closeMenus">{{ category.name }}</Link>
                                </li>
                                <li v-if="!categories.length">
                                    <Link :href="catalogUrl()" class="panel-link" @click="closeMenus">مشاهدهٔ محصولات</Link>
                                </li>
                            </ul>
                        </details>
                    </li>
                    <li>
                        <button type="button" class="panel-link" @click="closeMenus(); modalSet('Favorite')">
                            <SvgComponent name="like" class="size-4 fill-none" aria-hidden="true"/> علاقه‌مندی‌ها
                        </button>
                    </li>
                </ul>
                <template v-for="(item, index) in entries" :key="index">
                    <details v-if="item.collections.length" class="mobile-collections">
                        <summary class="panel-link">مجموعه‌های {{ item.title }}
                            <SvgComponent name="chev-left" class="size-3 -rotate-90" aria-hidden="true"/>
                        </summary>
                        <ul class="pr-3">
                            <li v-for="collection in item.collections" :key="collection.id">
                                <Link :href="collectionLink(collection)" class="panel-link" @click="closeMenus">{{ collection.name }}</Link>
                            </li>
                        </ul>
                    </details>
                </template>
            </div>
        </details>
    </nav>
    <ConnectModal v-if="connectUsModalVisibility"/>
</template>

<style scoped>
.store-nav { width: 100%; color: var(--store-ink); }
.desktop-nav { position: sticky; top: .5rem; z-index: 20; padding: .35rem; border: 1px solid var(--store-line); border-radius: .95rem; background: var(--store-card); box-shadow: 0 5px 16px #1633260a; }
.desktop-links { display: flex; flex-wrap: wrap; align-items: center; gap: .25rem; }
.desktop-entry { position: relative; display: flex; }
.nav-link, .panel-link { display: flex; min-height: 2.75rem; align-items: center; gap: .5rem; padding: .35rem .7rem; border-radius: .65rem; font-size: .85rem; font-weight: 700; }
.nav-link:hover, .nav-link[aria-current="page"], .nav-link:focus-visible, .panel-link:hover, .panel-link:focus-visible { background: var(--store-soft); color: var(--store-accent); }
.nav-toggle { padding-inline: .35rem; }
summary { list-style: none; cursor: pointer; }
summary::-webkit-details-marker { display: none; }
.nav-panel { padding: .4rem; border: 1px solid var(--store-line); border-radius: .85rem; background: var(--store-card); box-shadow: 0 12px 30px #152b2122; }
.desktop-panel { position: absolute; inset-inline-start: 0; top: calc(100% + .4rem); min-width: 13rem; max-height: 18rem; overflow: auto; }
.panel-link { width: 100%; }
.mobile-nav { display: none; }

@media (max-width: 767px) {
    .desktop-nav { display: none; }
    .mobile-nav { position: fixed; inset-inline: .55rem; bottom: max(.45rem, env(safe-area-inset-bottom)); z-index: 25; display: grid; width: auto; grid-template-columns: repeat(4, minmax(0, 1fr)); padding: .25rem; border: 1px solid var(--store-line); border-radius: .95rem; background: var(--store-card); box-shadow: 0 4px 24px #13291e26; }
    .mobile-nav.with-assistant { grid-template-columns: repeat(5, minmax(0, 1fr)); }
    .mobile-item { display: flex; min-height: 3rem; width: 100%; flex-direction: column; align-items: center; justify-content: center; gap: .2rem; border-radius: .65rem; color: var(--store-muted); font-weight: 700; font-size: .72rem; white-space: nowrap; }
    .mobile-item:hover, .mobile-item[aria-current="page"], .mobile-more[open] > summary, .mobile-item.mobile-assistant { background: var(--store-soft); color: var(--store-accent); }
    .mobile-panel { position: absolute; inset-inline: 0; bottom: calc(100% + .45rem); max-height: min(65dvh, 23rem); overflow-y: auto; }
    .mobile-collections { border-top: 1px solid var(--store-line); }
}
</style>
