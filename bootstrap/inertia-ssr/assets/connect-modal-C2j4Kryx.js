import { computed, ref, reactive, onMounted, onBeforeUnmount, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { n as ne } from "../ssr.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import "./Helper-DTz5p_aX.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./Favorite-CTF2i9D1.js";
import "./LandingProductCard-oB2myEtF.js";
import "./useProductFavorites-bB469Xhp.js";
const textLimit = 500;
const _sfc_main = {
  __name: "connect-modal",
  __ssrInlineRender: true,
  setup(__props) {
    const page = ne();
    const storePhone = computed(() => {
      var _a, _b, _c;
      return (_c = (_b = (_a = page.props.site) == null ? void 0 : _a.settings) == null ? void 0 : _b.data) == null ? void 0 : _c.phone;
    });
    const dialog = ref(null);
    const form = reactive({ name: "", phone: "", text: "" });
    const errors = ref({});
    const notice = ref("");
    const draft = ref(null);
    const step = ref("edit");
    const sending = ref(false);
    const number = new Intl.NumberFormat("fa-IR");
    onMounted(() => {
      var _a;
      return (_a = dialog.value) == null ? void 0 : _a.showModal();
    });
    onBeforeUnmount(() => {
      var _a;
      return (_a = dialog.value) == null ? void 0 : _a.close();
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<dialog${ssrRenderAttrs(mergeProps({
        ref_key: "dialog",
        ref: dialog,
        class: "contact-dialog",
        "aria-labelledby": "store-contact-title"
      }, _attrs))} data-v-29767e70><div class="contact-frame" data-v-29767e70><aside class="contact-intro" data-v-29767e70><div class="contact-symbol" data-v-29767e70>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "mail",
        class: "size-6",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`</div><h2 id="store-contact-title" data-v-29767e70>تماس با ما</h2><p data-v-29767e70>برای سؤال دربارهٔ محصولات یا پیگیری سفارش، به فروشگاه پیام بدهید.</p>`);
      if (storePhone.value) {
        _push(`<a${ssrRenderAttr("href", "tel:" + storePhone.value)} class="contact-phone" data-v-29767e70>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "tell",
          class: "size-4 shrink-0",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`<bdi dir="ltr" data-v-29767e70>${ssrInterpolate(storePhone.value)}</bdi></a>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</aside><div class="contact-content"${ssrRenderAttr("aria-busy", sending.value)} data-v-29767e70><div class="contact-heading" data-v-29767e70><h3 id="contact-step-title" tabindex="-1" data-v-29767e70>${ssrInterpolate(step.value === "edit" ? "پیام شما" : step.value === "review" ? "بازبینی پیام" : "پیام ارسال شد")}</h3><button type="button" class="contact-close" aria-label="بستن پنجره"${ssrIncludeBooleanAttr(sending.value) ? " disabled" : ""} autofocus data-v-29767e70>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "close",
        class: "size-5",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`</button></div>`);
      if (notice.value) {
        _push(`<p class="contact-error" role="alert" data-v-29767e70>${ssrInterpolate(notice.value)}</p>`);
      } else {
        _push(`<!---->`);
      }
      if (step.value === "edit") {
        _push(`<form class="contact-form" novalidate data-v-29767e70><div class="contact-field" data-v-29767e70><label for="contact-name" data-v-29767e70>نام و نام خانوادگی</label><input id="contact-name"${ssrRenderAttr("value", form.name)} name="name" autocomplete="name" maxlength="255" required${ssrRenderAttr("aria-invalid", Boolean(errors.value.name))}${ssrRenderAttr("aria-describedby", errors.value.name ? "contact-name-error" : void 0)} data-v-29767e70>`);
        if (errors.value.name) {
          _push(`<p id="contact-name-error" class="field-error" data-v-29767e70>${ssrInterpolate(errors.value.name)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="contact-field" data-v-29767e70><label for="contact-phone" data-v-29767e70>شمارهٔ همراه</label><input id="contact-phone"${ssrRenderAttr("value", form.phone)} name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="24" dir="ltr" placeholder="۰۹۱۲۳۴۵۶۷۸۹" required${ssrRenderAttr("aria-invalid", Boolean(errors.value.phone))}${ssrRenderAttr("aria-describedby", errors.value.phone ? "contact-phone-error" : void 0)} data-v-29767e70>`);
        if (errors.value.phone) {
          _push(`<p id="contact-phone-error" class="field-error" data-v-29767e70>${ssrInterpolate(errors.value.phone)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="contact-field" data-v-29767e70><div class="contact-label-row" data-v-29767e70><label for="contact-text" data-v-29767e70>متن پیام</label><span id="contact-text-count" data-v-29767e70>${ssrInterpolate(unref(number).format(form.text.length))} از ${ssrInterpolate(unref(number).format(textLimit))}</span></div><textarea id="contact-text" name="text" rows="4"${ssrRenderAttr("maxlength", textLimit)} required${ssrRenderAttr("aria-invalid", Boolean(errors.value.text))}${ssrRenderAttr("aria-describedby", errors.value.text ? "contact-text-error contact-text-count" : "contact-text-count")} data-v-29767e70>${ssrInterpolate(form.text)}</textarea>`);
        if (errors.value.text) {
          _push(`<p id="contact-text-error" class="field-error" data-v-29767e70>${ssrInterpolate(errors.value.text)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="contact-actions" data-v-29767e70><button type="submit" class="contact-primary" data-v-29767e70> بازبینی پیام `);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "arrow-left",
          class: "size-4",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`</button></div></form>`);
      } else if (step.value === "review") {
        _push(`<!--[--><dl class="contact-review" data-v-29767e70><div data-v-29767e70><dt data-v-29767e70>نام و نام خانوادگی</dt><dd data-v-29767e70>${ssrInterpolate(draft.value.name)}</dd></div><div data-v-29767e70><dt data-v-29767e70>شمارهٔ همراه</dt><dd data-v-29767e70><bdi dir="ltr" data-v-29767e70>${ssrInterpolate(draft.value.phone)}</bdi></dd></div><div class="review-message" data-v-29767e70><dt data-v-29767e70>متن پیام</dt><dd data-v-29767e70>${ssrInterpolate(draft.value.text)}</dd></div></dl><div class="contact-actions" data-v-29767e70><button type="button" class="contact-secondary"${ssrIncludeBooleanAttr(sending.value) ? " disabled" : ""} data-v-29767e70>ویرایش پیام</button><button type="button" class="contact-primary"${ssrIncludeBooleanAttr(sending.value) ? " disabled" : ""} data-v-29767e70>${ssrInterpolate(sending.value ? "در حال ارسال…" : "ارسال پیام")} `);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: sending.value ? "spinner" : "arrow-left",
          class: "size-4",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`</button></div><!--]-->`);
      } else {
        _push(`<div class="contact-success" data-v-29767e70>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "tick",
          class: "size-9",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`<p role="status" data-v-29767e70>پیام شما به فروشگاه رسید.</p><button type="button" class="contact-primary" data-v-29767e70>بستن</button></div>`);
      }
      _push(`</div></div></dialog>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/connect-modal.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ConnectModal = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-29767e70"]]);
export {
  ConnectModal as default
};
