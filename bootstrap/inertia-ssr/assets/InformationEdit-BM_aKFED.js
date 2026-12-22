import { reactive, ref, computed, onBeforeUnmount, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrIncludeBooleanAttr, ssrRenderAttr, ssrInterpolate, ssrLooseContain, ssrLooseEqual, ssrRenderComponent } from "vue/server-renderer";
import { a as useAuthStore } from "../ssr.js";
import _sfc_main$1 from "./ProvinceCityFields-Bj7969lS.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const digits = "۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩";
const _sfc_main = {
  __name: "InformationEdit",
  __ssrInlineRender: true,
  props: { provinces: { type: Array, required: true } },
  setup(__props) {
    const store = useAuthStore();
    const user = store.user;
    const form = reactive({
      name: user.name,
      full_name: user.full_name ?? "",
      cellphone: user.cellphone ?? "",
      email: user.email ?? "",
      gender: user.gender ?? "",
      image: user.image,
      marketing_sms_consent: Boolean(user.marketing_sms_consent),
      city_id: user.user_address.city.id ?? "",
      address: user.user_address.address ?? "",
      post_code: user.user_post_code ?? "",
      mobile_code: ""
    });
    const province = ref(user.user_address.province.id ?? "");
    const cityBusy = ref(false);
    const saving = ref(false);
    const imageBusy = ref(false);
    const sendingCode = ref(false);
    const imageUrl = ref("");
    const photoError = ref("");
    const mobileError = ref("");
    const saved = ref(false);
    const ascii = (value) => String(value).trim().replace(/[۰-۹٠-٩]/g, (digit) => String(digits.indexOf(digit) % 10));
    const mobileChanged = computed(() => ascii(form.cellphone) !== store.user.cellphone);
    onBeforeUnmount(() => {
      if (imageUrl.value) URL.revokeObjectURL(imageUrl.value);
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<form${ssrRenderAttrs(mergeProps({ class: "checkout-stack account-settings" }, _attrs))} data-v-3f6bd914><fieldset${ssrIncludeBooleanAttr(saving.value) ? " disabled" : ""} class="checkout-card checkout-form" data-v-3f6bd914><h2 data-v-3f6bd914>اطلاعات شخصی</h2><div class="profile-photo" data-v-3f6bd914><img${ssrRenderAttr("src", imageUrl.value || unref(store).user.image)} alt="" width="58" height="58" data-v-3f6bd914><label class="photo-choice checkout-btn checkout-secondary" data-v-3f6bd914>${ssrInterpolate(imageBusy.value ? "در حال آماده‌سازی…" : "انتخاب عکس")} <input type="file" accept="image/*,.heic,.heif" class="sr-only"${ssrIncludeBooleanAttr(imageBusy.value) ? " disabled" : ""} data-v-3f6bd914></label></div>`);
      if (photoError.value) {
        _push(`<p class="checkout-error" role="alert" data-v-3f6bd914>${ssrInterpolate(photoError.value)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="settings-fields" data-v-3f6bd914><label data-v-3f6bd914>نام و نام خانوادگی <input${ssrRenderAttr("value", form.full_name)} type="text" autocomplete="name" required maxlength="30" data-v-3f6bd914></label><label data-v-3f6bd914>نام کاربری انگلیسی <input${ssrRenderAttr("value", form.name)} type="text" dir="ltr" autocomplete="username" required maxlength="30" pattern="[a-zA-Z0-9_\\-]+" data-v-3f6bd914></label><label data-v-3f6bd914>ایمیل <input${ssrRenderAttr("value", form.email)} type="email" dir="ltr" autocomplete="email" maxlength="255" data-v-3f6bd914></label><label data-v-3f6bd914>جنسیت <select required data-v-3f6bd914><option disabled value="" data-v-3f6bd914${ssrIncludeBooleanAttr(Array.isArray(form.gender) ? ssrLooseContain(form.gender, "") : ssrLooseEqual(form.gender, "")) ? " selected" : ""}>انتخاب کنید</option><option${ssrRenderAttr("value", 0)} data-v-3f6bd914${ssrIncludeBooleanAttr(Array.isArray(form.gender) ? ssrLooseContain(form.gender, 0) : ssrLooseEqual(form.gender, 0)) ? " selected" : ""}>خانم</option><option${ssrRenderAttr("value", 1)} data-v-3f6bd914${ssrIncludeBooleanAttr(Array.isArray(form.gender) ? ssrLooseContain(form.gender, 1) : ssrLooseEqual(form.gender, 1)) ? " selected" : ""}>آقا</option></select></label></div><label data-v-3f6bd914>شمارهٔ همراه <input${ssrRenderAttr("value", form.cellphone)} type="tel" dir="ltr" autocomplete="tel-national" required maxlength="11" pattern="[0-9۰-۹٠-٩]{11}" data-v-3f6bd914></label>`);
      if (mobileChanged.value) {
        _push(`<!--[--><button type="button" class="checkout-text-link justify-self-start"${ssrIncludeBooleanAttr(sendingCode.value) ? " disabled" : ""} data-v-3f6bd914>${ssrInterpolate(sendingCode.value ? "در حال ارسال…" : "ارسال کد تأیید به شمارهٔ جدید")}</button>`);
        if (mobileError.value) {
          _push(`<p class="checkout-error" role="alert" data-v-3f6bd914>${ssrInterpolate(mobileError.value)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<label data-v-3f6bd914>کد تأیید شمارهٔ جدید <input${ssrRenderAttr("value", form.mobile_code)} type="text" dir="ltr" inputmode="numeric" autocomplete="one-time-code" required maxlength="5" pattern="[0-9۰-۹٠-٩]{5}" data-v-3f6bd914></label><!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`<label class="sms-consent" data-v-3f6bd914><input${ssrIncludeBooleanAttr(Array.isArray(form.marketing_sms_consent) ? ssrLooseContain(form.marketing_sms_consent, null) : form.marketing_sms_consent) ? " checked" : ""} type="checkbox" data-v-3f6bd914> دریافت پیامک تخفیف و اطلاع‌رسانی</label></fieldset><fieldset${ssrIncludeBooleanAttr(saving.value) ? " disabled" : ""} class="checkout-card checkout-form" data-v-3f6bd914><h2 data-v-3f6bd914>نشانی ارسال</h2>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        provinces: __props.provinces,
        province: province.value,
        "onUpdate:province": ($event) => province.value = $event,
        city: form.city_id,
        "onUpdate:city": ($event) => form.city_id = $event,
        onBusy: ($event) => cityBusy.value = $event
      }, null, _parent));
      _push(`<label data-v-3f6bd914>نشانی کامل <textarea rows="2" required maxlength="500" autocomplete="street-address" data-v-3f6bd914>${ssrInterpolate(form.address)}</textarea></label><label data-v-3f6bd914>کد پستی ۱۰ رقمی <input${ssrRenderAttr("value", form.post_code)} type="text" dir="ltr" inputmode="numeric" autocomplete="postal-code" required maxlength="10" pattern="[0-9۰-۹٠-٩]{10}" data-v-3f6bd914></label></fieldset>`);
      if (saved.value) {
        _push(`<p role="status" class="checkout-muted" data-v-3f6bd914>اطلاعات حساب ذخیره شد.</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<button type="submit" class="checkout-btn checkout-primary settings-save"${ssrIncludeBooleanAttr(saving.value || imageBusy.value || cityBusy.value || !form.city_id) ? " disabled" : ""} data-v-3f6bd914>${ssrInterpolate(saving.value ? "در حال ذخیره…" : "ذخیرهٔ تغییرات")}</button></form>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Profile/Pages/InformationEdit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const InformationEdit = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3f6bd914"]]);
export {
  InformationEdit as default
};
