import { reactive, computed, shallowRef, ref, onBeforeUnmount, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrRenderList, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from "vue/server-renderer";
import TipTapInput from "./TipTapInput-BNmlc__b.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "@tiptap/vue-3";
import "@tiptap/starter-kit";
import "@tiptap/extension-text-style";
import "@tiptap/extension-color";
import "@tiptap/extension-highlight";
import "@tiptap/extension-table";
import "@tiptap/extension-table-row";
import "@tiptap/extension-table-header";
import "@tiptap/extension-table-cell";
import "@tiptap/extension-text-align";
import "@tiptap/extension-font-family";
import "@tiptap/extension-placeholder";
import "@tiptap/core";
import "./LoadingComponent-DA78cC7l.js";
const _sfc_main = {
  __name: "ProductAssistant",
  __ssrInlineRender: true,
  setup(__props) {
    const product = reactive({
      name: "",
      size: "",
      labelBrand: "",
      labelRegistration: "",
      quantity: "",
      brand: "",
      category: "",
      weight: "",
      price: "",
      active: true
    });
    const formattedPrice = computed(() => Number.isInteger(product.price) && product.price >= 0 ? product.price.toLocaleString("fa-IR") : "");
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
    reactive({ name: "", size: "", labelBrand: "", labelRegistration: "", labelText: "" });
    const errors = ref([]);
    const photoError = ref("");
    ref(null);
    const draggingPhotos = ref(false);
    ref(null);
    ref(null);
    ref(null);
    onBeforeUnmount(() => {
      photos.value.forEach((photo) => URL.revokeObjectURL(photo.url));
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "assistant",
        dir: "rtl",
        "aria-labelledby": "product-assistant-heading"
      }, _attrs))} data-v-268b18c4><header class="assistant-hero" data-v-268b18c4><div class="hero-heading" data-v-268b18c4><span class="hero-icon" aria-hidden="true" data-v-268b18c4>`);
      _push(ssrRenderComponent(_sfc_main$1, { name: "magic" }, null, _parent));
      _push(`</span><div data-v-268b18c4><h1 id="product-assistant-heading" tabindex="-1" data-v-268b18c4>${ssrInterpolate(reviewing.value ? "بازبینی و تأیید محصول" : "دستیار افزودن محصول")}</h1><p data-v-268b18c4>${ssrInterpolate(reviewing.value ? "توضیحات و جزئیات فروش را پیش از ثبت نهایی بررسی کنید." : "از عکس برچسب تا پیش‌نویس آمادهٔ بازبینی")}</p></div></div><ol class="assistant-steps" aria-label="مراحل افزودن محصول" data-v-268b18c4><li class="${ssrRenderClass({ current: !reviewing.value, completed: reviewing.value })}"${ssrRenderAttr("aria-current", !reviewing.value ? "step" : void 0)} data-v-268b18c4><span class="step-marker" aria-hidden="true" data-v-268b18c4>`);
      if (reviewing.value) {
        _push(ssrRenderComponent(_sfc_main$1, { name: "check" }, null, _parent));
      } else {
        _push(`<span data-v-268b18c4>۱</span>`);
      }
      _push(`</span><span data-v-268b18c4>عکس و اطلاعات محصول</span></li><li class="${ssrRenderClass({ current: reviewing.value })}"${ssrRenderAttr("aria-current", reviewing.value ? "step" : void 0)} data-v-268b18c4><span class="step-marker" aria-hidden="true" data-v-268b18c4>۲</span><span data-v-268b18c4>بازبینی و ثبت</span></li></ol></header>`);
      if (errors.value.length) {
        _push(`<div class="notice notice-error" role="alert" tabindex="-1" data-v-268b18c4>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "info",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`<ul data-v-268b18c4><!--[-->`);
        ssrRenderList(errors.value, (error, index) => {
          _push(`<li data-v-268b18c4>${ssrInterpolate(error)}</li>`);
        });
        _push(`<!--]--></ul></div>`);
      } else {
        _push(`<!---->`);
      }
      if (!reviewing.value) {
        _push(`<form data-v-268b18c4><fieldset${ssrIncludeBooleanAttr(busy.value || readingLabel.value) ? " disabled" : ""} class="workspace-grid intake-grid" data-v-268b18c4><section class="panel photos-panel" tabindex="-1" aria-labelledby="assistant-photos-title" data-v-268b18c4><div class="panel-title" data-v-268b18c4><span class="panel-icon" aria-hidden="true" data-v-268b18c4>`);
        _push(ssrRenderComponent(_sfc_main$1, { name: "picture" }, null, _parent));
        _push(`</span><div data-v-268b18c4><h2 id="assistant-photos-title" data-v-268b18c4>عکس‌های محصول</h2><p data-v-268b18c4>عکس واضحِ رو و پشت بسته را اضافه کنید.</p></div></div><input type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple hidden data-v-268b18c4><button class="${ssrRenderClass([{ "is-dragging": draggingPhotos.value, compact: photos.value.length }, "photo-drop"])}" type="button" data-v-268b18c4><span class="drop-icon" aria-hidden="true" data-v-268b18c4>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: photos.value.length ? "plus" : "picture"
        }, null, _parent));
        _push(`</span><span class="drop-label" data-v-268b18c4>${ssrInterpolate(photos.value.length ? "افزودن عکس دیگر" : "انتخاب عکس‌ها")}</span>`);
        if (!photos.value.length) {
          _push(`<span class="drop-hint" data-v-268b18c4>یا عکس‌ها را اینجا رها کنید</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</button>`);
        if (photoError.value || labelError.value) {
          _push(`<p class="notice notice-error" role="alert" data-v-268b18c4>`);
          _push(ssrRenderComponent(_sfc_main$1, {
            name: "info",
            "aria-hidden": "true"
          }, null, _parent));
          _push(`<span data-v-268b18c4>${ssrInterpolate(photoError.value || labelError.value)}</span></p>`);
        } else {
          _push(`<!---->`);
        }
        if (readingLabel.value || labelStatus.value) {
          _push(`<p class="notice" role="status" data-v-268b18c4>`);
          if (readingLabel.value) {
            _push(`<span class="assistant-spinner" aria-hidden="true" data-v-268b18c4></span>`);
          } else {
            _push(ssrRenderComponent(_sfc_main$1, {
              name: "check",
              "aria-hidden": "true"
            }, null, _parent));
          }
          _push(`<span data-v-268b18c4>${ssrInterpolate(readingAnalysis.value ? "در حال بازخوانی اعداد جدول از نمای نزدیک…" : readingLabel.value ? "در حال خواندن نام و متن برچسب…" : labelStatus.value)}</span></p>`);
        } else {
          _push(`<!---->`);
        }
        if (photos.value.length) {
          _push(`<ul class="photo-grid" aria-label="عکس‌های انتخاب‌شده" data-v-268b18c4><!--[-->`);
          ssrRenderList(photos.value, (photo, index) => {
            _push(`<li class="photo-card" data-v-268b18c4><div class="photo-preview" data-v-268b18c4><img${ssrRenderAttr("src", photo.url)}${ssrRenderAttr("alt", photo.file.name)} data-v-268b18c4>`);
            if (index === 0) {
              _push(`<span class="cover-chip" data-v-268b18c4>عکس اصلی</span>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div><div class="photo-actions" data-v-268b18c4><button type="button" data-v-268b18c4>خواندن این عکس</button><button type="button" class="photo-delete"${ssrRenderAttr("aria-label", `حذف عکس ${photo.file.name}`)} title="حذف عکس" data-v-268b18c4>`);
            _push(ssrRenderComponent(_sfc_main$1, {
              name: "delete",
              "aria-hidden": "true"
            }, null, _parent));
            _push(`</button></div></li>`);
          });
          _push(`<!--]--></ul>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<p class="panel-footnote" data-v-268b18c4>حداکثر ۱۰ عکس. تا سه عکس برای خواندن برچسب به چابکان ارسال می‌شود.</p></section><section class="panel" aria-labelledby="assistant-details-title" data-v-268b18c4><div class="panel-title" data-v-268b18c4><span class="panel-icon" aria-hidden="true" data-v-268b18c4>`);
        _push(ssrRenderComponent(_sfc_main$1, { name: "list" }, null, _parent));
        _push(`</span><div data-v-268b18c4><h2 id="assistant-details-title" data-v-268b18c4>اطلاعات محصول</h2><p data-v-268b18c4>نام و اندازهٔ خوانده‌شده را بررسی کنید و موجودی را وارد کنید.</p></div></div><div class="form-fields" data-v-268b18c4><label class="field" data-v-268b18c4><span data-v-268b18c4>نام کامل محصول</span><input${ssrRenderAttr("value", product.name)} class="assistant-input" placeholder="نام، برند و مدل" required maxlength="255" data-v-268b18c4></label><label class="field" data-v-268b18c4><span data-v-268b18c4>برند روی برچسب <small data-v-268b18c4>برای جست‌وجو</small></span><input${ssrRenderAttr("value", product.labelBrand)} class="assistant-input" maxlength="120" data-v-268b18c4></label><div class="field-grid" data-v-268b18c4><label class="field" data-v-268b18c4><span data-v-268b18c4>اندازه یا حجم بسته‌بندی</span><input${ssrRenderAttr("value", product.size)} class="assistant-input" placeholder="مثلاً ۱ لیتر" required maxlength="50" data-v-268b18c4></label><label class="field" data-v-268b18c4><span data-v-268b18c4>موجودی فعلی</span><input${ssrRenderAttr("value", product.quantity)} class="assistant-input" type="number" placeholder="تعداد" min="0" max="4294967295" step="1" required data-v-268b18c4></label></div><details${ssrIncludeBooleanAttr(sourceExpanded.value) ? " open" : ""} class="source-details" data-v-268b18c4><summary data-v-268b18c4>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "book",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`<span data-v-268b18c4>${ssrInterpolate(sourceText.value ? "متن برچسب یا منبع" : "افزودن متن منبع")}</span>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "chev-left",
          class: "source-chevron",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`</summary><div class="source-details-body" data-v-268b18c4><label class="field" data-v-268b18c4><span data-v-268b18c4>شمارهٔ ثبت روی برچسب <small data-v-268b18c4>اختیاری</small></span><input${ssrRenderAttr("value", product.labelRegistration)} class="assistant-input" maxlength="48" dir="ltr" data-v-268b18c4></label><label class="field" data-v-268b18c4><span data-v-268b18c4>متن برچسب یا معرفی محصول</span><textarea class="assistant-input" rows="5" maxlength="12000" placeholder="متن برچسب یا توضیح تولیدکننده و توزیع‌کننده" data-v-268b18c4>${ssrInterpolate(sourceText.value)}</textarea></label>`);
        if (sourceText.value) {
          _push(`<label class="field" data-v-268b18c4><span data-v-268b18c4>لینک منبع <small data-v-268b18c4>اختیاری</small></span><input${ssrRenderAttr("value", sourceUrl.value)} class="assistant-input" type="url" maxlength="2048" placeholder="https://" dir="ltr" data-v-268b18c4></label>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></details></div></section></fieldset><div class="assistant-footer" data-v-268b18c4><p class="panel-footnote" role="status" data-v-268b18c4>${ssrInterpolate(busy.value ? "در حال تهیهٔ توضیحات محصول…" : "نام، اندازه و متن منبع برای تهیهٔ توضیحات به چابکان ارسال می‌شوند.")}</p><button type="submit"${ssrIncludeBooleanAttr(busy.value || readingLabel.value) ? " disabled" : ""} class="assistant-primary" data-v-268b18c4>`);
        if (busy.value) {
          _push(`<span class="assistant-spinner" aria-hidden="true" data-v-268b18c4></span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<span data-v-268b18c4>${ssrInterpolate(busy.value ? "در حال تهیهٔ پیش‌نویس…" : sourceText.value ? "تهیهٔ پیش‌نویس از متن منبع" : "تحقیق و تهیهٔ پیش‌نویس")}</span>`);
        if (!busy.value) {
          _push(ssrRenderComponent(_sfc_main$1, {
            name: "arrow-left",
            "aria-hidden": "true"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</button></div></form>`);
      } else {
        _push(`<form data-v-268b18c4><fieldset${ssrIncludeBooleanAttr(busy.value) ? " disabled" : ""} class="workspace-grid review-grid" data-v-268b18c4><div class="review-content" data-v-268b18c4><section class="panel" aria-labelledby="assistant-review-details-title" data-v-268b18c4><div class="panel-title" data-v-268b18c4><span class="panel-icon" aria-hidden="true" data-v-268b18c4>`);
        _push(ssrRenderComponent(_sfc_main$1, { name: "list" }, null, _parent));
        _push(`</span><h2 id="assistant-review-details-title" data-v-268b18c4>اطلاعات محصول</h2></div><div class="form-fields" data-v-268b18c4><label class="field" data-v-268b18c4><span data-v-268b18c4>نام کامل محصول</span><input${ssrRenderAttr("value", product.name)} class="assistant-input" required maxlength="255" data-v-268b18c4></label><div class="field-grid" data-v-268b18c4><label class="field" data-v-268b18c4><span data-v-268b18c4>اندازه یا حجم بسته‌بندی</span><input${ssrRenderAttr("value", product.size)} class="assistant-input" required maxlength="50" data-v-268b18c4></label><label class="field" data-v-268b18c4><span data-v-268b18c4>موجودی فعلی</span><input${ssrRenderAttr("value", product.quantity)} class="assistant-input" type="number" min="0" max="4294967295" step="1" required data-v-268b18c4></label></div></div></section><section class="panel photos-panel" tabindex="-1" aria-labelledby="assistant-review-photos-title" data-v-268b18c4><div class="panel-title" data-v-268b18c4><span class="panel-icon" aria-hidden="true" data-v-268b18c4>`);
        _push(ssrRenderComponent(_sfc_main$1, { name: "picture" }, null, _parent));
        _push(`</span><h2 id="assistant-review-photos-title" data-v-268b18c4>عکس‌های محصول</h2></div>`);
        if (photos.value.length) {
          _push(`<ul class="photo-grid" aria-label="عکس‌های محصول" data-v-268b18c4><!--[-->`);
          ssrRenderList(photos.value, (photo, index) => {
            _push(`<li class="photo-card" data-v-268b18c4><div class="photo-preview" data-v-268b18c4><img${ssrRenderAttr("src", photo.url)}${ssrRenderAttr("alt", photo.file.name)} data-v-268b18c4>`);
            if (index === 0) {
              _push(`<span class="cover-chip" data-v-268b18c4>عکس اصلی</span>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div><div class="photo-actions" data-v-268b18c4>`);
            if (index > 0) {
              _push(`<button type="button"${ssrRenderAttr("aria-label", `انتخاب ${photo.file.name} به‌عنوان عکس اصلی`)} data-v-268b18c4>انتخاب به‌عنوان عکس اصلی</button>`);
            } else {
              _push(`<!---->`);
            }
            _push(`<button type="button" class="photo-delete"${ssrRenderAttr("aria-label", `حذف عکس ${photo.file.name}`)} title="حذف عکس" data-v-268b18c4>`);
            _push(ssrRenderComponent(_sfc_main$1, {
              name: "delete",
              "aria-hidden": "true"
            }, null, _parent));
            _push(`</button></div></li>`);
          });
          _push(`<!--]--></ul>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple hidden data-v-268b18c4><button class="${ssrRenderClass([{ "is-dragging": draggingPhotos.value }, "photo-drop compact"])}" type="button" data-v-268b18c4><span class="drop-icon" aria-hidden="true" data-v-268b18c4>`);
        _push(ssrRenderComponent(_sfc_main$1, { name: "plus" }, null, _parent));
        _push(`</span><span class="drop-label" data-v-268b18c4>افزودن عکس</span></button>`);
        if (photoError.value) {
          _push(`<p class="notice notice-error" role="alert" data-v-268b18c4>`);
          _push(ssrRenderComponent(_sfc_main$1, {
            name: "info",
            "aria-hidden": "true"
          }, null, _parent));
          _push(`<span data-v-268b18c4>${ssrInterpolate(photoError.value)}</span></p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</section><section class="panel editor-panel" aria-labelledby="assistant-editor-title" data-v-268b18c4><div class="panel-title" data-v-268b18c4><span class="panel-icon" aria-hidden="true" data-v-268b18c4>`);
        _push(ssrRenderComponent(_sfc_main$1, { name: "edit" }, null, _parent));
        _push(`</span><div data-v-268b18c4><h2 id="assistant-editor-title" data-v-268b18c4>توضیحات محصول</h2><p data-v-268b18c4>متن و جدول‌های پیش‌نویس قابل ویرایش‌اند.</p></div></div>`);
        _push(ssrRenderComponent(TipTapInput, {
          content: description.value,
          "onUpdate:content": ($event) => description.value = $event,
          label: "توضیحات محصول",
          "media-upload": false
        }, null, _parent));
        _push(`</section></div><aside class="review-aside" aria-label="جزئیات ثبت و منابع" data-v-268b18c4><section class="panel" aria-labelledby="assistant-sales-title" data-v-268b18c4><div class="panel-title" data-v-268b18c4><span class="panel-icon" aria-hidden="true" data-v-268b18c4>`);
        _push(ssrRenderComponent(_sfc_main$1, { name: "products" }, null, _parent));
        _push(`</span><div data-v-268b18c4><h2 id="assistant-sales-title" data-v-268b18c4>جزئیات ثبت</h2></div></div><div class="form-fields" data-v-268b18c4><label class="field" data-v-268b18c4><span data-v-268b18c4>برند</span><select class="assistant-input" required data-v-268b18c4><option value="" disabled data-v-268b18c4${ssrIncludeBooleanAttr(Array.isArray(product.brand) ? ssrLooseContain(product.brand, "") : ssrLooseEqual(product.brand, "")) ? " selected" : ""}>انتخاب برند</option><!--[-->`);
        ssrRenderList(brands.value, (brand) => {
          _push(`<option${ssrRenderAttr("value", brand.id)} data-v-268b18c4${ssrIncludeBooleanAttr(Array.isArray(product.brand) ? ssrLooseContain(product.brand, brand.id) : ssrLooseEqual(product.brand, brand.id)) ? " selected" : ""}>${ssrInterpolate(brand.name)}</option>`);
        });
        _push(`<!--]--></select></label><label class="field" data-v-268b18c4><span data-v-268b18c4>دسته‌بندی</span><select class="assistant-input" required data-v-268b18c4><option value="" disabled data-v-268b18c4${ssrIncludeBooleanAttr(Array.isArray(product.category) ? ssrLooseContain(product.category, "") : ssrLooseEqual(product.category, "")) ? " selected" : ""}>انتخاب دسته‌بندی</option><!--[-->`);
        ssrRenderList(categories.value, (category) => {
          _push(`<option${ssrRenderAttr("value", category.id)} data-v-268b18c4${ssrIncludeBooleanAttr(Array.isArray(product.category) ? ssrLooseContain(product.category, category.id) : ssrLooseEqual(product.category, category.id)) ? " selected" : ""}>${ssrInterpolate(category.name)}</option>`);
        });
        _push(`<!--]--></select></label><div class="field-grid" data-v-268b18c4><label class="field" data-v-268b18c4><span data-v-268b18c4>وزن <small data-v-268b18c4>کیلوگرم</small></span><input${ssrRenderAttr("value", product.weight)} class="assistant-input" type="number" min="0.01" max="10000" step="any" required data-v-268b18c4></label><div class="field" data-v-268b18c4><label class="field" data-v-268b18c4><span data-v-268b18c4>قیمت <small data-v-268b18c4>تومان</small></span><input${ssrRenderAttr("value", product.price)} class="assistant-input" type="number" min="0" max="1000000000" step="1" required${ssrRenderAttr("aria-describedby", formattedPrice.value ? "assistant-price-preview" : void 0)} data-v-268b18c4></label>`);
        if (formattedPrice.value) {
          _push(`<small id="assistant-price-preview" class="price-preview" data-v-268b18c4><bdi data-v-268b18c4>${ssrInterpolate(formattedPrice.value)}</bdi> تومان</small>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div><label class="publish-option" data-v-268b18c4><input${ssrIncludeBooleanAttr(Array.isArray(product.active) ? ssrLooseContain(product.active, null) : product.active) ? " checked" : ""} type="checkbox" data-v-268b18c4><span data-v-268b18c4>محصول پس از ثبت فعال باشد</span></label></div></section>`);
        if (sourceType.value === "provided" || sourceType.value === "combined" || sources.value.length) {
          _push(`<section class="panel" aria-labelledby="assistant-sources-title" data-v-268b18c4><div class="panel-title" data-v-268b18c4><span class="panel-icon" aria-hidden="true" data-v-268b18c4>`);
          _push(ssrRenderComponent(_sfc_main$1, { name: "book" }, null, _parent));
          _push(`</span><div data-v-268b18c4><h2 id="assistant-sources-title" data-v-268b18c4>منابع پیش‌نویس</h2></div></div>`);
          if (sourceType.value === "provided") {
            _push(`<p class="source-note" data-v-268b18c4>پیش‌نویس از متن منبع تهیه شده است. آن را با برچسب محصول تطبیق دهید.</p>`);
          } else {
            _push(`<!---->`);
          }
          if (missingSections.value.length) {
            _push(`<p class="source-note" data-v-268b18c4>بخش‌های نیازمند تکمیل پیش از ثبت: ${ssrInterpolate(missingSections.value.join("، "))}</p>`);
          } else {
            _push(`<!---->`);
          }
          if (analysisLookup.value) {
            _push(`<p class="source-note" data-v-268b18c4> برای ${ssrInterpolate(analysisLookup.value.total)} خانهٔ آنالیز جست‌وجو شد. ${ssrInterpolate(analysisLookup.value.remaining)} خانه هنوز به منبع منطبق نیاز دارد. </p>`);
          } else {
            _push(`<!---->`);
          }
          if (sourceType.value === "combined") {
            _push(`<p class="source-note" data-v-268b18c4>برای تکمیل جزئیات ناخوانا از منابع وب هم استفاده شده است. اطلاعات افزوده‌شده و لینک منابع را بازبینی کنید.</p>`);
          } else if (lookupStatus.value === "no_match") {
            _push(`<p class="source-note" data-v-268b18c4>جست‌وجوی تکمیلی انجام شد. برای جزئیات ناخوانا منبع منطبق با همین محصول پیدا نشد.</p>`);
          } else if (lookupStatus.value === "unavailable") {
            _push(`<p class="source-note" data-v-268b18c4>جست‌وجوی تکمیلی کامل نشد.</p>`);
          } else {
            _push(`<!---->`);
          }
          if (sources.value.length) {
            _push(`<ul class="source-links" data-v-268b18c4><!--[-->`);
            ssrRenderList(sources.value, (source) => {
              _push(`<li data-v-268b18c4><a${ssrRenderAttr("href", source.url)} target="_blank" rel="noopener noreferrer" data-v-268b18c4><span data-v-268b18c4>${ssrInterpolate(source.title)}</span>`);
              _push(ssrRenderComponent(_sfc_main$1, {
                name: "arrow-left",
                "aria-hidden": "true"
              }, null, _parent));
              _push(`</a>`);
              if (source.snippet) {
                _push(`<p dir="auto" data-v-268b18c4>${ssrInterpolate(source.snippet)}</p>`);
              } else {
                _push(`<!---->`);
              }
              _push(`</li>`);
            });
            _push(`<!--]--></ul>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</section>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</aside></fieldset><div class="assistant-footer" data-v-268b18c4><button class="assistant-secondary" type="button"${ssrIncludeBooleanAttr(busy.value) ? " disabled" : ""} data-v-268b18c4>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "chev-right",
          "aria-hidden": "true"
        }, null, _parent));
        _push(` اطلاعات اولیه</button><button class="assistant-primary" type="submit"${ssrIncludeBooleanAttr(busy.value) ? " disabled" : ""} data-v-268b18c4>`);
        if (busy.value) {
          _push(`<span class="assistant-spinner" aria-hidden="true" data-v-268b18c4></span>`);
        } else {
          _push(ssrRenderComponent(_sfc_main$1, {
            name: "check",
            "aria-hidden": "true"
          }, null, _parent));
        }
        _push(` ${ssrInterpolate(busy.value ? "در حال ثبت…" : "تأیید و ساخت محصول")}</button></div></form>`);
      }
      _push(`</section>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Products/ProductAssistant.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ProductAssistant = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-268b18c4"]]);
export {
  ProductAssistant as default
};
