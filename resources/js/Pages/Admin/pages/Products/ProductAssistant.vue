<script setup>
import {computed, nextTick, onBeforeUnmount, reactive, ref, shallowRef} from "vue";
import axios from "axios";
import TipTapInput from "@/Pages/Components/Form/TipTapInput.vue";
import SvgIcon from "@/Pages/Components/svg-component.vue";
import {corroboratedAnalysis} from "@/Pages/Admin/pages/Products/productAnalysis.js";

const product = reactive({
    name: "", size: "", labelBrand: "", labelRegistration: "", quantity: "", brand: "", category: "", weight: "", price: "", active: true,
});
const formattedPrice = computed(() => Number.isInteger(product.price) && product.price >= 0
    ? product.price.toLocaleString("fa-IR")
    : "");
const photos = shallowRef([]);
const sources = ref([]);
const sourceText = ref("");
const sourceUrl = ref("");
const sourceType = ref("");
const lookupStatus = ref("");
const analysisLookup = ref(null);
const missingSections = ref([]);
const sourceExpanded = ref(false);
const description = ref("");
const brands = ref([]);
const categories = ref([]);
const reviewing = ref(false);
const busy = ref(false);
const readingLabel = ref(false);
const readingAnalysis = ref(false);
const labelStatus = ref("");
const labelError = ref("");
const extracted = reactive({name: "", size: "", labelBrand: "", labelRegistration: "", labelText: ""});
const errors = ref([]);
const photoError = ref("");
const photoInput = ref(null);
const draggingPhotos = ref(false);
const stepHeading = ref(null);
const errorSummary = ref(null);
const photoPanel = ref(null);

const megabyte = 1024 * 1024;
const labelPhotoMaxEdge = 1800;
const imageTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const originalPhotoHashes = new WeakMap();

function selectPhotos(event) {
    addPhotos(event.target.files);
    event.target.value = "";
}

function dropPhotos(event) {
    draggingPhotos.value = false;
    addPhotos(event.dataTransfer.files);
}

function addPhotos(selection) {
    if (busy.value || readingLabel.value) return;
    const files = Array.from(selection || []);
    photoError.value = "";
    if (files.some(file => !imageTypes.includes(file.type) || file.size > 5 * megabyte)) {
        photoError.value = "تصاویر باید JPG، PNG، WebP یا GIF و حداکثر ۵ مگابایت باشند.";
        return;
    }

    const allFiles = [...photos.value.map(photo => photo.file), ...files];
    if (!fitsPhotoUpload(allFiles)) {
        photoError.value = "حداکثر ۱۰ عکس انتخاب کنید. حجم مجموع عکس‌های ارسالی باید کمتر از ۷ مگابایت باشد؛ عکس اصلی در گالری هم ارسال می‌شود.";
        return;
    }

    photos.value = [...photos.value, ...files.map(file => ({file, url: URL.createObjectURL(file)}))];
    if (files.length && !reviewing.value) {
        readLabel([...files, ...allFiles.slice(0, -files.length)].slice(0, 3));
    }
}

function removePhoto(index) {
    URL.revokeObjectURL(photos.value[index].url);
    photos.value = photos.value.filter((_, position) => position !== index);
    photoError.value = "";
    if (photos.value.length === 0 && !reviewing.value) {
        if (product.name === extracted.name) product.name = "";
        if (product.size === extracted.size) product.size = "";
        if (product.labelBrand === extracted.labelBrand) product.labelBrand = "";
        if (product.labelRegistration === extracted.labelRegistration) product.labelRegistration = "";
        if (sourceText.value === extracted.labelText) sourceText.value = "";
        Object.assign(extracted, {name: "", size: "", labelBrand: "", labelRegistration: "", labelText: ""});
        labelStatus.value = "";
        labelError.value = "";
    }
}

function fitsPhotoUpload(files) {
    const total = files.reduce((sum, file) => sum + file.size, 0)
        + (files.length > 1 ? files[0].size : 0);
    return files.length <= 10 && total <= 7 * megabyte;
}

function setCoverPhoto(index) {
    const reordered = [photos.value[index], ...photos.value.filter((_, position) => position !== index)];
    if (!fitsPhotoUpload(reordered.map(photo => photo.file))) {
        photoError.value = "با انتخاب این عکس به‌عنوان عکس اصلی، حجم ارسال از ۷ مگابایت بیشتر می‌شود.";
        return;
    }

    photos.value = reordered;
    photoError.value = "";
}

async function prepareLabelPhoto(file, region = null, enlarged = false) {
    try {
        const bitmap = await createImageBitmap(file);
        try {
            const left = region ? Math.max(0, Math.floor(bitmap.width * (region.left - 60) / 1000)) : 0;
            const top = region ? Math.max(0, Math.floor(bitmap.height * (region.top - 190) / 1000)) : 0;
            const right = region ? Math.min(bitmap.width, Math.ceil(bitmap.width * (region.right + 60) / 1000)) : bitmap.width;
            const bottom = region ? Math.min(bitmap.height, Math.ceil(bitmap.height * (region.bottom + 190) / 1000)) : bitmap.height;
            const width = right - left;
            const height = bottom - top;
            const scale = Math.min(enlarged ? 2 : 1, (region ? 2200 : labelPhotoMaxEdge) / Math.max(width, height));
            if (!region && scale === 1 && file.size <= 400 * 1024) return file;

            const canvas = document.createElement("canvas");
            canvas.width = Math.max(1, Math.round(width * scale));
            canvas.height = Math.max(1, Math.round(height * scale));
            const context = canvas.getContext("2d", {alpha: false});
            if (!context) return region ? null : file;
            context.imageSmoothingQuality = "high";
            context.fillStyle = "#fff";
            context.fillRect(0, 0, canvas.width, canvas.height);
            context.drawImage(bitmap, left, top, width, height, 0, 0, canvas.width, canvas.height);
            const compressed = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", region ? 0.94 : 0.86));
            return compressed && (region || compressed.size < file.size)
                ? new File([compressed], "label.jpg", {type: "image/jpeg"})
                : region ? null : file;
        } finally {
            bitmap.close();
        }
    } catch {
        return region ? null : file;
    }
}

async function readAnalysis(file, region) {
    readingAnalysis.value = true;
    try {
        const [first, second] = await Promise.all([false, true].map(async enlarged => {
            const crop = await prepareLabelPhoto(file, region, enlarged);
            if (!crop) return null;
            const payload = new FormData();
            payload.append("photos[]", crop);
            payload.append("focus", "analysis");
            const {data} = await axios.post(route("admin.products.read-label"), payload);
            return data.analysis_text;
        }));
        return corroboratedAnalysis(first, second);
    } catch {
        return null;
    } finally {
        readingAnalysis.value = false;
    }
}

function originalPhotoHash(file) {
    if (!window.crypto?.subtle) return null;
    if (!originalPhotoHashes.has(file)) {
        const digest = file.arrayBuffer()
            .then(bytes => window.crypto.subtle.digest("SHA-256", bytes))
            .then(hash => Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join(""))
            .catch(() => null);
        originalPhotoHashes.set(file, digest);
    }
    return originalPhotoHashes.get(file);
}

async function readLabel(files) {
    if (busy.value || readingLabel.value) return;
    readingLabel.value = true;
    labelStatus.value = "";
    labelError.value = "";
    try {
        const payload = new FormData();
        const hashes = await Promise.all(photos.value.map(photo => originalPhotoHash(photo.file)));
        for (const hash of hashes.filter(Boolean)) {
            payload.append("original_hashes[]", hash);
        }
        for (const file of files) {
            payload.append("photos[]", await prepareLabelPhoto(file));
        }
        const {data} = await axios.post(route("admin.products.read-label"), payload);
        const labelFields = {name: data.name, size: data.size, labelBrand: data.brand, labelRegistration: data.registration};
        for (const [field, value] of Object.entries(labelFields)) {
            if (value && (!product[field] || product[field] === extracted[field])) {
                product[field] = value;
                extracted[field] = value;
            }
        }
        if ((data.label_text || data.declared_analysis) && !sourceUrl.value && (!sourceText.value || sourceText.value === extracted.labelText)) {
            const region = data.analysis_region;
            const analysis = region && files[region.photo_index]
                ? await readAnalysis(files[region.photo_index], region)
                : null;
            // Make the close-up the last evidence block so it takes precedence over the overview.
            const closeUp = region ? analysis || "بخشی از اعداد جدول ناخوانا است و از نمای نزدیک تأیید نشد." : null;
            const blocks = [];
            if (data.declared_analysis) blocks.push(`### مقادیر صریح روی بسته\n\n${data.declared_analysis}`);
            if (closeUp) blocks.push(`### بازخوانی جدول آنالیز از نمای نزدیک\n\n${closeUp}`);
            const reserved = blocks.reduce((length, block) => length + block.length + 2, 0);
            if (data.label_text) blocks.unshift(data.label_text.slice(0, 12000 - reserved));
            sourceText.value = blocks.join("\n\n");
            extracted.labelText = sourceText.value;
            sourceExpanded.value = true;
        }
        labelStatus.value = data.verified_reference
            ? "جدول از مرجع بررسی‌شدهٔ همین عکس‌ها تکمیل شد."
            : "برچسب خوانده شد. نام، اندازه و متن خوانده‌شده را با عکس تطبیق دهید.";
    } catch (error) {
        const response = error.response?.data;
        labelError.value = error.response?.status === 504
            ? "چابکان برای خواندن برچسب به‌موقع پاسخ نداد. برای تلاش دوباره، روی «خواندن این عکس» زیر واضح‌ترین تصویر بزنید."
            : response?.errors?.photos?.[0] || response?.message
                || "خواندن برچسب انجام نشد. دوباره تلاش کنید یا اطلاعات را وارد کنید.";
    } finally {
        readingLabel.value = false;
    }
}

onBeforeUnmount(() => {
    photos.value.forEach(photo => URL.revokeObjectURL(photo.url));
});

function showError(error, fallback) {
    const response = error.response?.data;
    errors.value = response?.errors
        ? Object.values(response.errors).flat()
        : [response?.message || fallback];
    focusPanel(errorSummary);
}

async function focusPanel(panel) {
    await nextTick();
    panel.value?.focus({preventScroll: true});
    panel.value?.scrollIntoView({block: "start"});
}

async function research() {
    if (busy.value || readingLabel.value) return;
    errors.value = [];
    if (!photos.value.length) {
        photoError.value = "حداقل یک عکس از محصول انتخاب کنید.";
        focusPanel(photoPanel);
        return;
    }

    busy.value = true;
    try {
        const [brandList, categoryList] = await Promise.all([
            axios.get(route("admin.brands.show")),
            axios.get(route("admin.categories.show")),
        ]);
        brands.value = brandList.data;
        categories.value = categoryList.data;

        const {data} = await axios.post(route("admin.products.research"), {
            name: product.name,
            size: product.size,
            source_brand: product.labelBrand || null,
            source_registration: product.labelRegistration || null,
            source_text: sourceText.value || null,
            source_url: sourceText.value ? sourceUrl.value || null : null,
        });
        sources.value = data.sources;
        sourceType.value = data.source_type;
        lookupStatus.value = data.lookup_status || "";
        analysisLookup.value = data.analysis_lookup || null;
        missingSections.value = data.missing_sections || [];
        description.value = data.description_html;
        reviewing.value = true;
        focusPanel(stepHeading);
    } catch (error) {
        if (error.response?.data?.errors?.name) sourceExpanded.value = true;
        showError(error, "تحقیق محصول انجام نشد. دوباره تلاش کنید.");
    } finally {
        busy.value = false;
    }
}

async function approve() {
    if (busy.value || !reviewing.value) return;
    errors.value = [];
    if (!photos.value.length) {
        photoError.value = "حداقل یک عکس از محصول انتخاب کنید.";
        focusPanel(photoPanel);
        return;
    }
    if (!fitsPhotoUpload(photos.value.map(photo => photo.file))) {
        photoError.value = "حجم ارسال از ۷ مگابایت بیشتر است. عکس اصلی کوچک‌تری انتخاب کنید یا یکی از عکس‌ها را حذف کنید.";
        focusPanel(photoPanel);
        return;
    }
    if (!description.value.replace(/<[^>]*>|&nbsp;/gi, "").trim()) {
        errors.value = ["توضیحات محصول را وارد کنید."];
        focusPanel(errorSummary);
        return;
    }

    busy.value = true;
    const payload = new FormData();
    payload.append("name", product.name);
    payload.append("brand", product.brand);
    payload.append("category", product.category);
    payload.append("description", description.value);
    payload.append("is_active", product.active ? "1" : "0");
    payload.append("image", photos.value[0].file);
    const variation = {
        size: product.size,
        quantity: product.quantity,
        weight: product.weight,
        price: product.price,
        is_active: 1,
        is_special: 0,
    };
    for (const [field, value] of Object.entries(variation)) {
        payload.append(`variation[0][${field}]`, value);
    }
    if (photos.value.length > 1) {
        photos.value.forEach(photo => payload.append("variation[0][image][]", photo.file));
    }

    try {
        await axios.post(route("admin.products.store"), payload);
        window.location.assign(route("admin.products.index"));
    } catch (error) {
        showError(error, "ثبت محصول انجام نشد. دوباره تلاش کنید.");
        busy.value = false;
    }
}

function editInputs() {
    reviewing.value = false;
    errors.value = [];
    focusPanel(stepHeading);
}
</script>

<template>
    <section class="assistant" dir="rtl" aria-labelledby="product-assistant-heading">
        <header class="assistant-hero">
            <div class="hero-heading">
                <span class="hero-icon" aria-hidden="true"><SvgIcon name="magic"/></span>
                <div>
                    <h1 id="product-assistant-heading" ref="stepHeading" tabindex="-1">{{ reviewing ? "بازبینی و تأیید محصول" : "دستیار افزودن محصول" }}</h1>
                    <p>{{ reviewing ? "توضیحات و جزئیات فروش را پیش از ثبت نهایی بررسی کنید." : "از عکس برچسب تا پیش‌نویس آمادهٔ بازبینی" }}</p>
                </div>
            </div>
            <ol class="assistant-steps" aria-label="مراحل افزودن محصول">
                <li :class="{current: !reviewing, completed: reviewing}" :aria-current="!reviewing ? 'step' : undefined">
                    <span class="step-marker" aria-hidden="true"><SvgIcon v-if="reviewing" name="check"/><span v-else>۱</span></span>
                    <span>عکس و اطلاعات محصول</span>
                </li>
                <li :class="{current: reviewing}" :aria-current="reviewing ? 'step' : undefined">
                    <span class="step-marker" aria-hidden="true">۲</span>
                    <span>بازبینی و ثبت</span>
                </li>
            </ol>
        </header>

        <div v-if="errors.length" ref="errorSummary" class="notice notice-error" role="alert" tabindex="-1">
            <SvgIcon name="info" aria-hidden="true"/>
            <ul><li v-for="(error, index) in errors" :key="index">{{ error }}</li></ul>
        </div>

        <form v-if="!reviewing" @submit.prevent="research">
            <fieldset :disabled="busy || readingLabel" class="workspace-grid intake-grid">
                <section ref="photoPanel" class="panel photos-panel" tabindex="-1" aria-labelledby="assistant-photos-title">
                    <div class="panel-title">
                        <span class="panel-icon" aria-hidden="true"><SvgIcon name="picture"/></span>
                        <div><h2 id="assistant-photos-title">عکس‌های محصول</h2><p>عکس واضحِ رو و پشت بسته را اضافه کنید.</p></div>
                    </div>

                    <input ref="photoInput" type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple hidden @change="selectPhotos">
                    <button class="photo-drop" :class="{'is-dragging': draggingPhotos, compact: photos.length}" type="button"
                            @click="photoInput?.click()" @dragenter.prevent="draggingPhotos = true" @dragover.prevent
                            @dragleave.prevent="draggingPhotos = false" @drop.prevent="dropPhotos">
                        <span class="drop-icon" aria-hidden="true"><SvgIcon :name="photos.length ? 'plus' : 'picture'"/></span>
                        <span class="drop-label">{{ photos.length ? "افزودن عکس دیگر" : "انتخاب عکس‌ها" }}</span>
                        <span v-if="!photos.length" class="drop-hint">یا عکس‌ها را اینجا رها کنید</span>
                    </button>

                    <p v-if="photoError || labelError" class="notice notice-error" role="alert"><SvgIcon name="info" aria-hidden="true"/><span>{{ photoError || labelError }}</span></p>
                    <p v-if="readingLabel || labelStatus" class="notice" role="status">
                        <span v-if="readingLabel" class="assistant-spinner" aria-hidden="true"></span>
                        <SvgIcon v-else name="check" aria-hidden="true"/>
                        <span>{{ readingAnalysis ? "در حال بازخوانی اعداد جدول از نمای نزدیک…" : readingLabel ? "در حال خواندن نام و متن برچسب…" : labelStatus }}</span>
                    </p>

                    <ul v-if="photos.length" class="photo-grid" aria-label="عکس‌های انتخاب‌شده">
                        <li v-for="(photo, index) in photos" :key="photo.url" class="photo-card">
                            <div class="photo-preview">
                                <img :src="photo.url" :alt="photo.file.name">
                                <span v-if="index === 0" class="cover-chip">عکس اصلی</span>
                            </div>
                            <div class="photo-actions">
                                <button type="button" @click="readLabel([photo.file])">خواندن این عکس</button>
                                <button type="button" class="photo-delete" :aria-label="`حذف عکس ${photo.file.name}`" title="حذف عکس" @click="removePhoto(index)">
                                    <SvgIcon name="delete" aria-hidden="true"/>
                                </button>
                            </div>
                        </li>
                    </ul>
                    <p class="panel-footnote">حداکثر ۱۰ عکس. تا سه عکس برای خواندن برچسب به چابکان ارسال می‌شود.</p>
                </section>

                <section class="panel" aria-labelledby="assistant-details-title">
                    <div class="panel-title">
                        <span class="panel-icon" aria-hidden="true"><SvgIcon name="list"/></span>
                        <div><h2 id="assistant-details-title">اطلاعات محصول</h2><p>نام و اندازهٔ خوانده‌شده را بررسی کنید و موجودی را وارد کنید.</p></div>
                    </div>
                    <div class="form-fields">
                        <label class="field">
                            <span>نام کامل محصول</span>
                            <input v-model.trim="product.name" class="assistant-input" placeholder="نام، برند و مدل" required maxlength="255">
                        </label>
                        <label class="field">
                            <span>برند روی برچسب <small>برای جست‌وجو</small></span>
                            <input v-model.trim="product.labelBrand" class="assistant-input" maxlength="120">
                        </label>
                        <div class="field-grid">
                            <label class="field">
                                <span>اندازه یا حجم بسته‌بندی</span>
                                <input v-model.trim="product.size" class="assistant-input" placeholder="مثلاً ۱ لیتر" required maxlength="50">
                            </label>
                            <label class="field">
                                <span>موجودی فعلی</span>
                                <input v-model.number="product.quantity" class="assistant-input" type="number" placeholder="تعداد" min="0" max="4294967295" step="1" required>
                            </label>
                        </div>
                        <details :open="sourceExpanded" class="source-details" @toggle="sourceExpanded = $event.target.open">
                            <summary>
                                <SvgIcon name="book" aria-hidden="true"/>
                                <span>{{ sourceText ? "متن برچسب یا منبع" : "افزودن متن منبع" }}</span>
                                <SvgIcon name="chev-left" class="source-chevron" aria-hidden="true"/>
                            </summary>
                            <div class="source-details-body">
                                <label class="field">
                                    <span>شمارهٔ ثبت روی برچسب <small>اختیاری</small></span>
                                    <input v-model.trim="product.labelRegistration" class="assistant-input" maxlength="48" dir="ltr">
                                </label>
                                <label class="field">
                                    <span>متن برچسب یا معرفی محصول</span>
                                    <textarea v-model.trim="sourceText" class="assistant-input" rows="5" maxlength="12000" placeholder="متن برچسب یا توضیح تولیدکننده و توزیع‌کننده"></textarea>
                                </label>
                                <label v-if="sourceText" class="field">
                                    <span>لینک منبع <small>اختیاری</small></span>
                                    <input v-model.trim="sourceUrl" class="assistant-input" type="url" maxlength="2048" placeholder="https://" dir="ltr">
                                </label>
                            </div>
                        </details>
                    </div>
                </section>
            </fieldset>

            <div class="assistant-footer">
                <p class="panel-footnote" role="status">{{ busy ? "در حال تهیهٔ توضیحات محصول…" : "نام، اندازه و متن منبع برای تهیهٔ توضیحات به چابکان ارسال می‌شوند." }}</p>
                <button type="submit" :disabled="busy || readingLabel" class="assistant-primary">
                    <span v-if="busy" class="assistant-spinner" aria-hidden="true"></span>
                    <span>{{ busy ? "در حال تهیهٔ پیش‌نویس…" : sourceText ? "تهیهٔ پیش‌نویس از متن منبع" : "تحقیق و تهیهٔ پیش‌نویس" }}</span>
                    <SvgIcon v-if="!busy" name="arrow-left" aria-hidden="true"/>
                </button>
            </div>
        </form>

        <form v-else @submit.prevent="approve">
            <fieldset :disabled="busy" class="workspace-grid review-grid">
                <div class="review-content">
                    <section class="panel" aria-labelledby="assistant-review-details-title">
                        <div class="panel-title">
                            <span class="panel-icon" aria-hidden="true"><SvgIcon name="list"/></span>
                            <h2 id="assistant-review-details-title">اطلاعات محصول</h2>
                        </div>
                        <div class="form-fields">
                            <label class="field">
                                <span>نام کامل محصول</span>
                                <input v-model.trim="product.name" class="assistant-input" required maxlength="255">
                            </label>
                            <div class="field-grid">
                                <label class="field">
                                    <span>اندازه یا حجم بسته‌بندی</span>
                                    <input v-model.trim="product.size" class="assistant-input" required maxlength="50">
                                </label>
                                <label class="field">
                                    <span>موجودی فعلی</span>
                                    <input v-model.number="product.quantity" class="assistant-input" type="number" min="0" max="4294967295" step="1" required>
                                </label>
                            </div>
                        </div>
                    </section>

                    <section ref="photoPanel" class="panel photos-panel" tabindex="-1" aria-labelledby="assistant-review-photos-title">
                        <div class="panel-title">
                            <span class="panel-icon" aria-hidden="true"><SvgIcon name="picture"/></span>
                            <h2 id="assistant-review-photos-title">عکس‌های محصول</h2>
                        </div>
                        <ul v-if="photos.length" class="photo-grid" aria-label="عکس‌های محصول">
                            <li v-for="(photo, index) in photos" :key="photo.url" class="photo-card">
                                <div class="photo-preview">
                                    <img :src="photo.url" :alt="photo.file.name">
                                    <span v-if="index === 0" class="cover-chip">عکس اصلی</span>
                                </div>
                                <div class="photo-actions">
                                    <button v-if="index > 0" type="button" :aria-label="`انتخاب ${photo.file.name} به‌عنوان عکس اصلی`" @click="setCoverPhoto(index)">انتخاب به‌عنوان عکس اصلی</button>
                                    <button type="button" class="photo-delete" :aria-label="`حذف عکس ${photo.file.name}`" title="حذف عکس" @click="removePhoto(index)">
                                        <SvgIcon name="delete" aria-hidden="true"/>
                                    </button>
                                </div>
                            </li>
                        </ul>
                        <input ref="photoInput" type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple hidden @change="selectPhotos">
                        <button class="photo-drop compact" :class="{'is-dragging': draggingPhotos}" type="button"
                                @click="photoInput?.click()" @dragenter.prevent="draggingPhotos = true" @dragover.prevent
                                @dragleave.prevent="draggingPhotos = false" @drop.prevent="dropPhotos">
                            <span class="drop-icon" aria-hidden="true"><SvgIcon name="plus"/></span>
                            <span class="drop-label">افزودن عکس</span>
                        </button>
                        <p v-if="photoError" class="notice notice-error" role="alert"><SvgIcon name="info" aria-hidden="true"/><span>{{ photoError }}</span></p>
                    </section>

                    <section class="panel editor-panel" aria-labelledby="assistant-editor-title">
                        <div class="panel-title">
                            <span class="panel-icon" aria-hidden="true"><SvgIcon name="edit"/></span>
                            <div><h2 id="assistant-editor-title">توضیحات محصول</h2><p>متن و جدول‌های پیش‌نویس قابل ویرایش‌اند.</p></div>
                        </div>
                        <TipTapInput v-model:content="description" label="توضیحات محصول" :media-upload="false"/>
                    </section>
                </div>

                <aside class="review-aside" aria-label="جزئیات ثبت و منابع">
                    <section class="panel" aria-labelledby="assistant-sales-title">
                        <div class="panel-title">
                            <span class="panel-icon" aria-hidden="true"><SvgIcon name="products"/></span>
                            <div><h2 id="assistant-sales-title">جزئیات ثبت</h2></div>
                        </div>
                        <div class="form-fields">
                            <label class="field">
                                <span>برند</span>
                                <select v-model="product.brand" class="assistant-input" required>
                                    <option value="" disabled>انتخاب برند</option>
                                    <option v-for="brand in brands" :key="brand.id" :value="brand.id">{{ brand.name }}</option>
                                </select>
                            </label>
                            <label class="field">
                                <span>دسته‌بندی</span>
                                <select v-model="product.category" class="assistant-input" required>
                                    <option value="" disabled>انتخاب دسته‌بندی</option>
                                    <option v-for="category in categories" :key="category.id" :value="category.id">{{ category.name }}</option>
                                </select>
                            </label>
                            <div class="field-grid">
                                <label class="field">
                                    <span>وزن <small>کیلوگرم</small></span>
                                    <input v-model.number="product.weight" class="assistant-input" type="number" min="0.01" max="10000" step="any" required>
                                </label>
                                <div class="field">
                                    <label class="field">
                                        <span>قیمت <small>تومان</small></span>
                                        <input v-model.number="product.price" class="assistant-input" type="number" min="0" max="1000000000" step="1" required
                                               :aria-describedby="formattedPrice ? 'assistant-price-preview' : undefined">
                                    </label>
                                    <small v-if="formattedPrice" id="assistant-price-preview" class="price-preview"><bdi>{{ formattedPrice }}</bdi> تومان</small>
                                </div>
                            </div>
                            <label class="publish-option"><input v-model="product.active" type="checkbox"><span>محصول پس از ثبت فعال باشد</span></label>
                        </div>
                    </section>

                    <section v-if="sourceType === 'provided' || sourceType === 'combined' || sources.length" class="panel" aria-labelledby="assistant-sources-title">
                        <div class="panel-title">
                            <span class="panel-icon" aria-hidden="true"><SvgIcon name="book"/></span>
                            <div><h2 id="assistant-sources-title">منابع پیش‌نویس</h2></div>
                        </div>
                        <p v-if="sourceType === 'provided'" class="source-note">پیش‌نویس از متن منبع تهیه شده است. آن را با برچسب محصول تطبیق دهید.</p>
                        <p v-if="missingSections.length" class="source-note">بخش‌های نیازمند تکمیل پیش از ثبت: {{ missingSections.join("، ") }}</p>
                        <p v-if="analysisLookup" class="source-note">
                            برای {{ analysisLookup.total }} خانهٔ آنالیز جست‌وجو شد. {{ analysisLookup.remaining }} خانه هنوز به منبع منطبق نیاز دارد.
                        </p>
                        <p v-if="sourceType === 'combined'" class="source-note">برای تکمیل جزئیات ناخوانا از منابع وب هم استفاده شده است. اطلاعات افزوده‌شده و لینک منابع را بازبینی کنید.</p>
                        <p v-else-if="lookupStatus === 'no_match'" class="source-note">جست‌وجوی تکمیلی انجام شد. برای جزئیات ناخوانا منبع منطبق با همین محصول پیدا نشد.</p>
                        <p v-else-if="lookupStatus === 'unavailable'" class="source-note">جست‌وجوی تکمیلی کامل نشد.</p>
                        <ul v-if="sources.length" class="source-links">
                            <li v-for="source in sources" :key="source.id">
                                <a :href="source.url" target="_blank" rel="noopener noreferrer"><span>{{ source.title }}</span><SvgIcon name="arrow-left" aria-hidden="true"/></a>
                                <p v-if="source.snippet" dir="auto">{{ source.snippet }}</p>
                            </li>
                        </ul>
                    </section>
                </aside>
            </fieldset>

            <div class="assistant-footer">
                <button class="assistant-secondary" type="button" :disabled="busy" @click="editInputs"><SvgIcon name="chev-right" aria-hidden="true"/> اطلاعات اولیه</button>
                <button class="assistant-primary" type="submit" :disabled="busy">
                    <span v-if="busy" class="assistant-spinner" aria-hidden="true"></span>
                    <SvgIcon v-else name="check" aria-hidden="true"/>
                    {{ busy ? "در حال ثبت…" : "تأیید و ساخت محصول" }}
                </button>
            </div>
        </form>
    </section>
</template>

<style scoped>
.assistant {
    --ink: #172f28;
    --muted: #52665d;
    --surface: #fff;
    --subtle: #f3f7f3;
    --line: #dce5de;
    --accent: #286247;
    --accent-wash: #e7f2e9;
    --danger-bg: #fff1ef;
    --danger: #922f26;
    display: grid;
    gap: 1.15rem;
    max-width: 72rem;
    margin-inline: auto;
    padding-bottom: 4rem;
    color: var(--ink);
}

:global(.dark .assistant) {
    --ink: #ebf4ee;
    --muted: #b6cabc;
    --surface: #1c302a;
    --subtle: #223832;
    --line: #3a5549;
    --accent: #a7dbb2;
    --accent-wash: #29473a;
    --danger-bg: #4a2e2b;
    --danger: #ffd1c9;
}

.assistant :is(h1, [tabindex="-1"]) { scroll-margin-top: 5.5rem; }
.assistant :is(h1, [tabindex="-1"]):focus { outline: none; }
.assistant :is(button, a, summary):focus-visible { outline: 2px solid #60956f; outline-offset: 3px; }
.assistant button:disabled, .assistant fieldset:disabled button { cursor: wait; opacity: .58; }
.assistant fieldset { min-inline-size: 0; }
.assistant :is(h1, h2, p, dl, ol, ul) { margin: 0; }
.assistant :is(.hero-icon, .panel-icon, .step-marker, .drop-icon, .photo-delete) { display: grid; flex-shrink: 0; place-items: center; }
.assistant :is(.panel-icon, .drop-icon, .notice, .assistant-primary, .assistant-secondary, .photo-delete, .source-links, summary) :deep(svg) { width: 1rem; height: 1rem; flex-shrink: 0; fill: currentColor; }

.assistant-hero {
    padding: clamp(1.05rem, 3.5vw, 2rem) clamp(1.05rem, 4vw, 2.4rem) 1.15rem;
    border-radius: 1.35rem;
    color: #f5faf5;
    background: radial-gradient(ellipse at 4% 5%, #527852 0%, transparent 58%), #183b32;
    box-shadow: 0 12px 30px -23px #122c25;
}
.hero-heading { display: flex; align-items: center; gap: .9rem; }
.hero-icon { width: 3.3rem; height: 3.3rem; border: 1px solid #d6ecc247; border-radius: 1rem; color: #e0f6ca; background: #d6ecc21c; }
.hero-icon :deep(svg) { width: 1.65rem; height: 1.65rem; fill: currentColor; }
.hero-heading h1 { font-size: clamp(1.2rem, 3.5vw, 2.1rem); font-weight: 900; line-height: 1.35; }
.hero-heading p { margin-top: .35rem; color: #d3e2d3; font-size: .88rem; line-height: 1.7; }

.assistant .assistant-steps { display: flex; flex-wrap: wrap; gap: .45rem 1.65rem; margin-top: 1.35rem; padding-top: .9rem; border-top: 1px solid #e6f4df38; list-style: none; }
.assistant-steps li { display: flex; align-items: center; gap: .52rem; color: #d3e2d3; font-size: .8rem; font-weight: 600; }
.assistant-steps li.current { color: #f6fdf5; }
.step-marker { width: 1.5rem; height: 1.5rem; border: 1px solid #d6ecc26b; border-radius: 50%; font-weight: 800; }
.step-marker :deep(svg) { width: .75rem; height: .75rem; fill: currentColor; }
.current .step-marker, .completed .step-marker { border-color: #cee9b8; color: #1c3e30; background: #cee9b8; }

.workspace-grid, .review-content, .review-aside { display: grid; gap: 1rem; align-items: start; }
.workspace-grid > *, .review-content > *, .review-aside > * { min-width: 0; }
.panel { display: grid; gap: 1rem; padding: clamp(1rem, 2.5vw, 1.45rem); border: 1px solid var(--line); border-radius: 1.15rem; background: var(--surface); box-shadow: 0 9px 22px -24px #172f28; }
.panel-title { display: flex; align-items: center; gap: .65rem; }
.panel-title h2 { font-size: 1.04rem; font-weight: 850; line-height: 1.5; }
.panel-title p, .panel-footnote, .source-note { color: var(--muted); font-size: .78rem; line-height: 1.65; }
.panel-title p { margin-top: .2rem; }
.panel-icon { width: 2.25rem; height: 2.25rem; border-radius: .7rem; background: var(--accent-wash); color: var(--accent); }

.photo-drop { display: grid; width: 100%; justify-items: center; gap: .4rem; min-height: 10.1rem; align-content: center; padding: 1rem .75rem; border: 1.5px dashed var(--line); border-radius: .9rem; color: var(--ink); background: var(--subtle); transition: border-color .15s, background .15s; }
.photo-drop:hover, .photo-drop.is-dragging { border-color: var(--accent); background: var(--accent-wash); }
.photo-drop.compact { min-height: 0; grid-auto-flow: column; justify-content: center; align-items: center; padding: .65rem; }
.drop-icon { width: 2.65rem; height: 2.65rem; margin-bottom: .15rem; border-radius: .75rem; background: var(--accent-wash); color: var(--accent); }
.drop-icon :deep(svg) { width: 1.3rem; height: 1.3rem; }
.compact .drop-icon { width: 1.8rem; height: 1.8rem; margin: 0; }
.compact .drop-icon :deep(svg) { width: .85rem; height: .85rem; }
.drop-label { font-weight: 800; font-size: .93rem; }
.drop-hint { color: var(--muted); font-size: .77rem; }
.photo-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 7.25rem), 1fr)); gap: .65rem; list-style: none; }
.photo-card { min-width: 0; overflow: hidden; border: 1px solid var(--line); border-radius: .78rem; background: var(--surface); }
.photo-preview { position: relative; aspect-ratio: 1.15; background: var(--subtle); }
.photo-preview img { width: 100%; height: 100%; object-fit: cover; }
.cover-chip { position: absolute; inset: .35rem .35rem auto auto; padding: .16rem .42rem; border-radius: .45rem; color: #f7fbf6; background: #183b32e8; font-size: .66rem; font-weight: 700; }
.photo-actions { display: flex; align-items: center; justify-content: space-between; gap: .15rem; padding: .25rem .4rem; color: var(--accent); font-size: .7rem; font-weight: 800; }
.photo-actions button:first-child { padding: .4rem .1rem; text-align: start; }
.photo-actions button:first-child:hover { text-decoration: underline; }
.photo-delete { width: 1.8rem; height: 1.8rem; border-radius: .4rem; color: var(--muted); }
.photo-delete:hover { color: var(--danger); background: var(--danger-bg); }

.form-fields, .source-details-body { display: grid; gap: .9rem; }
.field-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .65rem; }
.field { display: grid; min-width: 0; gap: .32rem; }
.field > span { font-size: .82rem; font-weight: 750; }
.field small { color: var(--muted); font-size: .68rem; font-weight: 500; }
.field .price-preview { width: fit-content; padding: .18rem .45rem; border-radius: .4rem; background: var(--subtle); font-variant-numeric: tabular-nums; }
.assistant-input { width: 100%; min-width: 0; min-height: 2.7rem; padding: .56rem .7rem; border: 1px solid var(--line); border-radius: .65rem; color: var(--ink); background-color: var(--surface); font-size: .86rem; line-height: 1.55; }
.assistant-input::placeholder { color: var(--muted); opacity: .86; }
.assistant-input:focus { border-color: var(--accent); outline: 2px solid var(--accent-wash); outline-offset: 1px; box-shadow: none; }
.assistant-input:disabled { background-color: var(--subtle); }
select.assistant-input { padding-inline-end: 2rem; background-position: left .5rem center; }
textarea.assistant-input { resize: vertical; }
.source-details { border: 1px solid var(--line); border-radius: .75rem; background: var(--subtle); }
.source-details summary { display: flex; align-items: center; gap: .5rem; padding: .75rem; cursor: pointer; list-style: none; font-size: .82rem; font-weight: 800; }
.source-details summary::-webkit-details-marker { display: none; }
.source-details summary :deep(svg) { color: var(--accent); }
.source-chevron { margin-inline-start: auto; }
.source-details[open] .source-chevron { transform: rotate(-90deg); }
.source-details-body { padding: .25rem .75rem .75rem; }

.notice { display: flex; align-items: flex-start; gap: .55rem; padding: .65rem .75rem; border-radius: .7rem; color: var(--ink); background: var(--accent-wash); font-size: .78rem; line-height: 1.65; }
.notice :deep(svg), .notice .assistant-spinner { margin-top: .12rem; }
.notice-error { color: var(--danger); background: var(--danger-bg); }
.notice ul { list-style: none; }

.editor-panel :deep(.tiptap-container) { border-color: var(--line); box-shadow: none; font-family: inherit; background: var(--surface); }
.editor-panel :deep(.toolbar) { gap: .32rem; padding: .5rem; background: var(--subtle); border-color: var(--line); }
.editor-panel :deep(.toolbar .button-group) { gap: .18rem; padding: .18rem; background: var(--surface); border-color: var(--line); }
.editor-panel :deep(.toolbar .separator) { background: var(--line); }
.editor-panel :deep(.toolbar button) { color: var(--muted); }
.editor-panel :deep(.toolbar button:is(:hover, .active)) { color: var(--accent); background: var(--accent-wash); }
.editor-panel :deep(.editor-content) { min-height: 21rem; background: var(--surface); padding: clamp(.85rem, 3vw, 1.65rem); }
.editor-panel :deep(.ProseMirror), .editor-panel :deep(.ProseMirror :is(h1, h2, h3, h4, h5, h6)) { color: var(--ink); }
.editor-panel :deep(.ProseMirror :is(td, th)) { border-color: var(--line); }
.editor-panel :deep(.ProseMirror th) { background: var(--subtle); }
.publish-option { display: flex; align-items: flex-start; gap: .5rem; padding: .7rem; border-radius: .65rem; background: var(--subtle); font-size: .82rem; font-weight: 700; }
.publish-option input { margin-top: .12rem; border-color: var(--line); border-radius: .22rem; color: #286247; }
.source-links { display: grid; gap: .55rem; list-style: none; }
.source-links li { min-width: 0; border-top: 1px solid var(--line); padding-top: .55rem; }
.source-links a { display: flex; justify-content: space-between; align-items: center; gap: .5rem; color: var(--accent); font-size: .82rem; font-weight: 800; overflow-wrap: anywhere; }
.source-links a:hover { text-decoration: underline; }
.source-links p { margin-top: .2rem; color: var(--muted); font-size: .75rem; }

.assistant-footer { display: flex; align-items: center; justify-content: space-between; gap: .8rem; margin-top: 1rem; padding: .75rem .9rem; border: 1px solid var(--line); border-radius: .9rem; background: var(--surface); }
.assistant-primary, .assistant-secondary { display: inline-flex; min-height: 2.7rem; justify-content: center; align-items: center; gap: .45rem; border-radius: .65rem; padding: .55rem .9rem; font-size: .84rem; font-weight: 800; line-height: 1.45; }
.assistant-primary { flex-shrink: 0; color: #fff; background: #226246; }
.assistant-primary:hover:not(:disabled) { background: #184a35; }
.assistant-secondary { border: 1px solid var(--line); color: var(--ink); }
.assistant-secondary:hover:not(:disabled) { background: var(--subtle); }
.assistant-spinner { display: inline-block; flex-shrink: 0; width: .95rem; height: .95rem; border: 2px solid currentColor; border-inline-start-color: transparent; border-radius: 50%; animation: assistant-spin .8s linear infinite; }
@keyframes assistant-spin { to { transform: rotate(360deg); } }

@media (min-width: 900px) {
    .intake-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1.17fr); }
    .review-grid { grid-template-columns: minmax(0, 1.78fr) minmax(0, 1fr); }
    .assistant-footer { position: sticky; bottom: .8rem; z-index: 4; box-shadow: 0 8px 26px -20px #172f28; }
}
@media (max-width: 600px) {
    .assistant-hero { border-radius: 1rem; }
    .hero-icon { width: 2.5rem; height: 2.5rem; border-radius: .7rem; }
    .hero-icon :deep(svg) { width: 1.25rem; height: 1.25rem; }
    .assistant .assistant-steps { gap: .5rem .85rem; }
    .assistant-steps li { font-size: .72rem; }
    .assistant-footer { flex-direction: column; align-items: stretch; }
    .assistant-footer .assistant-secondary { order: 2; }
    .editor-panel :deep(.toolbar) { flex-wrap: nowrap; overflow-x: auto; }
    .editor-panel :deep(.toolbar .button-group) { flex-shrink: 0; }
}
@media (max-width: 470px) { .field-grid { grid-template-columns: 1fr; } }
@media (prefers-reduced-motion: reduce) { .assistant-spinner { animation: none; } }
</style>
