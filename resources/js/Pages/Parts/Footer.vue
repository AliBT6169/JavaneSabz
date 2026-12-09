<script setup>
import {computed} from "vue";
import {Link, usePage} from "@inertiajs/vue3";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import {connectUsModalVisibility} from "@/Pages/Components/Helper/Helper.js";

const props = defineProps({settings: {type: Object, required: true}});
const page = usePage();
const socials = computed(() => [
    {icon: 'instagram', name: 'اینستاگرام', domain: 'https://www.instagram.com/', handle: props.settings.instagram?.trim().replace(/^@/, '')},
    {icon: 'telegram', name: 'تلگرام', domain: 'https://t.me/', handle: props.settings.telegram?.trim().replace(/^@/, '')},
    {icon: 'whatsapp', name: 'واتساپ', domain: 'https://wa.me/', handle: props.settings.whatsapp?.replace(/\D/g, '')},
].filter(item => item.handle));

const shopLinks = [
    {route: 'products.showAll', label: 'همهٔ محصولات'},
    {route: 'searchPage', label: 'جست‌وجوی محصولات'},
    {route: 'about-us', label: 'دربارهٔ جوانه سبز'},
    {route: 'blogs', label: 'وبلاگ'},
];

const trust = computed(() => page.props.site?.host?.endsWith('.com')
    ? {id: 684132, code: 'Wt5jPY4YRGXtd0eqqvH07xKke2ZQkncZ'}
    : {id: 686725, code: '1stzOUDUUtzTIfIzsaXxeSKkT18cPmlb'});
const trustUrl = computed(() => 'https://trustseal.enamad.ir/?id=' + trust.value.id + '&Code=' + trust.value.code);
const trustLogo = computed(() => 'https://trustseal.enamad.ir/logo.aspx?id=' + trust.value.id + '&Code=' + trust.value.code);
</script>

<template>
    <footer class="store-footer">
        <div class="footer-grid">
            <section class="footer-intro">
                <Link :href="route('index')" class="footer-brand">
                    <img :src="settings.icon || '/images/default/logo.png'" width="54" height="54" alt="" loading="lazy">
                    <strong>جوانه سبز</strong>
                </Link>
                <p v-if="settings.about">{{ settings.about }}</p>
                <div v-if="socials.length" class="footer-socials" aria-label="شبکه‌های اجتماعی">
                    <a v-for="social in socials" :key="social.icon" :href="social.domain + encodeURIComponent(social.handle)"
                       :aria-label="social.name" :title="social.name">
                        <SvgComponent :name="social.icon" class="size-5" aria-hidden="true"/>
                    </a>
                </div>
            </section>

            <nav aria-label="دسترسی‌های فوتر">
                <h2 class="footer-title">فروشگاه</h2>
                <ul class="footer-links">
                    <li v-for="item in shopLinks" :key="item.route"><Link :href="route(item.route)">{{ item.label }}</Link></li>
                </ul>
            </nav>

            <section>
                <h2 class="footer-title">تماس با ما</h2>
                <ul class="footer-links">
                    <li v-if="settings.phone">
                        <a :href="'tel:' + settings.phone">
                            <SvgComponent name="tell" class="size-4 shrink-0" aria-hidden="true"/>
                            <bdi dir="ltr">{{ settings.phone }}</bdi>
                        </a>
                    </li>
                    <li v-if="settings.email">
                        <a :href="'mailto:' + settings.email">
                            <SvgComponent name="mail" class="size-4 shrink-0" aria-hidden="true"/>
                            <bdi dir="ltr">{{ settings.email }}</bdi>
                        </a>
                    </li>
                    <li v-if="settings.address">
                        <a :href="'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(settings.address)"
                           target="_blank" rel="noopener noreferrer">
                            <SvgComponent name="location" class="size-4 shrink-0" aria-hidden="true"/>
                            {{ settings.address }}
                        </a>
                    </li>
                    <li>
                        <button type="button" class="footer-message" @click="connectUsModalVisibility = true">ارسال پیام</button>
                    </li>
                </ul>
            </section>

            <section class="footer-trust">
                <h2 class="footer-title">نماد اعتماد</h2>
                <a :href="trustUrl" referrerpolicy="origin" target="_blank" rel="noopener" aria-label="استعلام نماد اعتماد جوانه سبز">
                    <img :src="trustLogo" :code="trust.code" width="72" height="72" alt="نماد اعتماد الکترونیکی"
                         loading="lazy" referrerpolicy="origin">
                </a>
            </section>
        </div>

        <div class="footer-bottom">
            <span>فروشگاه محصولات کشاورزی جوانه سبز</span>
            <nav aria-label="شرایط خرید و حریم خصوصی">
                <Link :href="route('terms-conditions')">شرایط و خدمات</Link>
                <Link :href="route('privacy-policy')">حریم خصوصی</Link>
            </nav>
        </div>
    </footer>
</template>

<style scoped>
.store-footer { width: 100%; margin-top: clamp(2rem, 5vw, 4rem); padding: clamp(1.15rem, 3.2vw, 2.5rem); border-radius: 1.4rem; background: #12392b; color: #eef4e9; }
.footer-grid { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, .8fr) minmax(0, 1.15fr) auto; gap: clamp(1.15rem, 3vw, 2.5rem); }
.footer-brand { display: inline-flex; align-items: center; gap: .65rem; font-size: 1.5rem; font-weight: 900; }
.footer-brand img { width: 3rem; height: 3rem; border-radius: .75rem; background: #f5f6ef; object-fit: contain; }
.footer-intro p { margin-top: .75rem; color: #d3e2d4; font-size: .85rem; line-height: 1.9; }
.footer-title { margin-bottom: .65rem; color: #e4efae; font-size: 1rem; font-weight: 900; }
.footer-links { display: grid; gap: .2rem; }
.footer-links a, .footer-links button { display: inline-flex; min-height: 2rem; align-items: baseline; gap: .35rem; padding-block: .2rem; font-size: .85rem; line-height: 1.6; overflow-wrap: anywhere; }
.footer-links a:hover, .footer-bottom a:hover { color: #e4efae; text-decoration: underline; }
.footer-links svg { align-self: start; margin-top: .15rem; }
.footer-links bdi { min-width: 0; direction: ltr; }
.footer-message { color: #e4efae; font-weight: 700; }
.footer-message:hover { text-decoration: underline; }
.footer-socials { display: flex; flex-wrap: wrap; gap: .4rem; margin-top: .85rem; }
.footer-socials a, .footer-trust a { display: grid; width: 2.75rem; height: 2.75rem; place-items: center; border: 1px solid #ffffff44; border-radius: .65rem; }
.footer-socials a:hover { background: #ffffff19; }
.footer-trust a { width: 5rem; height: 5rem; padding: .3rem; background: #f5f6ef; }
.footer-trust img { width: 100%; height: auto; object-fit: contain; }
.footer-bottom { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .6rem 1rem; margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid #ffffff33; color: #d3e2d4; font-size: .77rem; }
.footer-bottom nav { display: flex; flex-wrap: wrap; gap: .4rem 1rem; }
.store-footer :focus-visible { outline-color: #e4efae; }
@media (max-width: 850px) { .footer-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 450px) { .footer-intro { grid-column: 1 / -1; } .footer-grid { grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); } .footer-trust { grid-column: 1 / -1; } }
</style>
