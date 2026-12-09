<script setup>
import {computed} from "vue";
import {Head, Link, usePage} from "@inertiajs/vue3";
import IndexLayout from "@/Pages/IndexLyout.vue";
import SvgComponent from "@/Pages/Components/svg-component.vue";
import {connectUsModalVisibility} from "@/Pages/Components/Helper/Helper.js";
import {mapSearchUrl, socialLinks} from "@/Pages/Components/Helper/storefrontContact.js";

const props = defineProps({info: {type: Object, default: null}});
const page = usePage();
const settings = computed(() => page.props.site?.settings?.data ?? {});
const storeName = computed(() => props.info?.store_name?.trim() || 'جوانه سبز');
const story = computed(() => {
    const description = props.info?.description?.trim();
    // Older default seeds shipped a placeholder instead of an introduction.
    return description && !description.startsWith('لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ')
        ? description
        : settings.value.about?.trim() || '';
});
const socials = computed(() => socialLinks(settings.value));
</script>

<template>
    <Head title="درباره ما"/>
    <IndexLayout>
        <main class="about-page" aria-labelledby="about-title">
            <nav class="about-breadcrumb" aria-label="مسیر صفحه">
                <ol>
                    <li><Link :href="route('index')">خانه</Link></li>
                    <li>
                        <SvgComponent name="chev-left" class="size-3" aria-hidden="true"/>
                        <span aria-current="page">درباره ما</span>
                    </li>
                </ol>
            </nav>

            <header class="about-hero">
                <div class="about-hero-copy">
                    <p class="about-kicker">فروشگاه محصولات کشاورزی</p>
                    <h1 id="about-title">دربارهٔ {{ storeName }}</h1>
                    <div class="about-hero-actions">
                        <a href="#about-contact" class="about-primary">
                            ارتباط با فروشگاه
                            <SvgComponent name="chev-left" class="size-4 -rotate-90" aria-hidden="true"/>
                        </a>
                        <Link :href="route('products.showAll')" class="about-secondary">
                            مشاهدهٔ محصولات
                            <SvgComponent name="arrow-left" class="size-4" aria-hidden="true"/>
                        </Link>
                    </div>
                </div>
                <figure class="about-hero-photo">
                    <img :src="info?.store_image || '/images/farm.jpg'" :alt="info?.store_image ? 'نمای فروشگاه ' + storeName : ''"
                         width="600" height="650" fetchpriority="high">
                </figure>
            </header>

            <div v-if="story || info?.owner_name || info?.owner_image" class="about-intro">
                <section v-if="story" class="about-story" aria-labelledby="about-story-title">
                    <h2 id="about-story-title">معرفی فروشگاه</h2>
                    <p>{{ story }}</p>
                </section>

                <figure v-if="info?.owner_name || info?.owner_image" class="about-owner">
                    <img v-if="info.owner_image" :src="info.owner_image" width="640" height="640" alt="" loading="lazy">
                    <figcaption>
                        <span>مدیریت فروشگاه</span>
                        <strong v-if="info.owner_name">{{ info.owner_name }}</strong>
                    </figcaption>
                </figure>
            </div>

            <section id="about-contact" class="about-contact" aria-labelledby="about-contact-title">
                <div class="about-contact-copy">
                    <h2 id="about-contact-title">تماس با ما</h2>
                    <ul v-if="settings.phone || settings.email" class="about-contact-links">
                        <li v-if="settings.phone">
                            <a :href="'tel:' + settings.phone">
                                <SvgComponent name="tell" class="size-5 shrink-0" aria-hidden="true"/>
                                <bdi dir="ltr">{{ settings.phone }}</bdi>
                            </a>
                        </li>
                        <li v-if="settings.email">
                            <a :href="'mailto:' + settings.email">
                                <SvgComponent name="mail" class="size-5 shrink-0" aria-hidden="true"/>
                                <bdi dir="ltr">{{ settings.email }}</bdi>
                            </a>
                        </li>
                    </ul>
                    <div class="about-contact-actions">
                        <button type="button" class="about-message" @click="connectUsModalVisibility = true">ارسال پیام</button>
                        <div v-if="socials.length" class="about-socials" aria-label="شبکه‌های اجتماعی">
                            <a v-for="social in socials" :key="social.icon" :href="social.href" :aria-label="social.name">
                                <SvgComponent :name="social.icon" class="size-5" aria-hidden="true"/>
                            </a>
                        </div>
                    </div>
                </div>

                <div v-if="settings.address" class="about-address">
                    <div class="address-icon">
                        <SvgComponent name="location" class="size-6" aria-hidden="true"/>
                    </div>
                    <h3>نشانی فروشگاه</h3>
                    <address>{{ settings.address }}</address>
                    <a :href="mapSearchUrl(settings.address)" target="_blank" rel="noopener noreferrer">
                        مشاهده روی نقشه
                        <SvgComponent name="arrow-left" class="size-4" aria-hidden="true"/>
                    </a>
                </div>
            </section>
        </main>
    </IndexLayout>
</template>

<style scoped>
.about-page { width: 100%; }
.about-breadcrumb { margin-bottom: .85rem; color: var(--store-muted); font-size: .82rem; }
.about-breadcrumb ol, .about-breadcrumb li { display: flex; flex-wrap: wrap; align-items: center; gap: .45rem; }
.about-breadcrumb [aria-current] { color: var(--store-ink); font-weight: 800; }
.about-breadcrumb a:hover { color: var(--store-accent); text-decoration: underline; }

.about-hero {
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr);
    min-height: clamp(18rem, 29vw, 23rem);
    padding: .65rem;
    border: 1px solid var(--store-line);
    border-radius: 1.5rem;
    background: var(--store-card);
}
.about-hero-copy { align-self: center; padding: clamp(1.25rem, 4vw, 3.65rem); }
.about-kicker { color: var(--store-accent); font-size: .87rem; font-weight: 800; }
.about-hero h1 { margin-top: .6rem; font-size: clamp(2.2rem, 5.25vw, 4.65rem); font-weight: 900; line-height: 1.18; overflow-wrap: anywhere; }
.about-hero-actions { display: flex; flex-wrap: wrap; gap: .55rem; margin-top: 1.35rem; }
.about-primary, .about-secondary, .about-message {
    display: inline-flex;
    min-height: 2.85rem;
    align-items: center;
    justify-content: center;
    gap: .5rem;
    padding-inline: .8rem;
    border: 1px solid transparent;
    border-radius: .7rem;
    font-size: .85rem;
    font-weight: 800;
}
.about-primary { background: #1a4d36; color: #fff; }
.about-primary:hover { background: #2a6147; }
.about-secondary { border-color: var(--store-line); color: var(--store-accent); }
.about-secondary:hover { border-color: var(--store-accent); background: var(--store-soft); }
.about-hero-photo { position: relative; min-width: 0; overflow: hidden; border-radius: 1rem 2.2rem 1rem 1rem; background: var(--store-soft); }
.about-hero-photo img { position: absolute; width: 100%; height: 100%; object-fit: cover; object-position: center 45%; }

.about-intro { display: flex; flex-wrap: wrap; align-items: stretch; gap: .85rem; margin-block: .9rem clamp(2rem, 4vw, 3.4rem); }
.about-story, .about-owner { border: 1px solid var(--store-line); border-radius: 1rem; background: var(--store-card); }
.about-story { flex: 2 1 21rem; padding: clamp(1rem, 3vw, 2rem); }
.about-story h2, .about-contact h2 { font-size: clamp(1.4rem, 2.55vw, 2.1rem); font-weight: 900; }
.about-story p { margin-top: .6rem; color: var(--store-muted); line-height: 2; white-space: pre-line; overflow-wrap: anywhere; }
.about-owner { display: flex; flex: 1 1 13rem; min-width: 0; align-items: center; gap: .85rem; padding: clamp(.85rem, 2.5vw, 1.5rem); background: var(--store-soft); }
.about-owner img { width: clamp(4.5rem, 9.5vw, 7rem); height: clamp(4.5rem, 9.5vw, 7rem); flex-shrink: 0; border-radius: .75rem; object-fit: cover; object-position: center 31%; }
.about-owner span { display: block; color: var(--store-muted); font-size: .8rem; }
.about-owner strong { display: block; margin-top: .2rem; font-size: clamp(1rem, 1.65vw, 1.4rem); font-weight: 900; }

.about-contact { display: flex; flex-wrap: wrap; gap: 1rem; margin-top: 1rem; padding: clamp(1rem, 3.65vw, 2.6rem); border-radius: 1.35rem; background: #12392b; color: #fcfcf1; scroll-margin-top: 5rem; }
.about-contact-copy, .about-address { flex: 1 1 17rem; min-width: 0; }
.about-contact-links { display: grid; gap: .35rem; margin-block: .75rem; }
.about-contact-links a { display: inline-flex; min-height: 2.5rem; align-items: center; gap: .55rem; color: #e2edda; overflow-wrap: anywhere; }
.about-contact-links a:hover, .about-address a:hover { color: #e4efae; text-decoration: underline; }
.about-contact-links bdi { min-width: 0; direction: ltr; }
.about-contact-actions, .about-socials { display: flex; flex-wrap: wrap; align-items: center; gap: .45rem; }
.about-message { background: #e4efae; color: #193628; }
.about-message:hover { background: #f3facf; }
.about-socials a, .address-icon { display: grid; width: 2.75rem; height: 2.75rem; place-items: center; border: 1px solid #ffffff44; border-radius: .65rem; }
.about-socials a:hover { background: #ffffff19; }
.about-address { padding: clamp(.9rem, 2.5vw, 1.35rem); border: 1px solid #ffffff38; border-radius: .9rem; background: #fff1; }
.address-icon { margin-bottom: .5rem; }
.about-address h3 { font-weight: 900; }
.about-address address { margin-top: .4rem; color: #e2edda; font-size: .9rem; line-height: 1.8; font-style: normal; }
.about-address a { display: inline-flex; min-height: 2.65rem; align-items: center; gap: .5rem; color: #e4efae; font-size: .85rem; font-weight: 800; }
.about-contact :focus-visible { outline-color: #e4efae; }

@media (max-width: 767px) {
    .about-hero { grid-template-columns: minmax(0, 1fr); min-height: 0; border-radius: 1.15rem; }
    .about-hero-copy { padding: .8rem .7rem 1rem; }
    .about-hero h1 { font-size: clamp(2rem, 8.5vw, 3.3rem); }
    .about-hero-photo { min-height: clamp(11.5rem, 54vw, 17rem); border-radius: .85rem 1.4rem .85rem .85rem; }
    .about-hero-actions { margin-top: .9rem; }
}
</style>
