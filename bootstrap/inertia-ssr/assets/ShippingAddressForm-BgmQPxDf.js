import { ref, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrIncludeBooleanAttr, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from "vue/server-renderer";
import _sfc_main$1 from "./ProvinceCityFields-Bj7969lS.js";
import "axios";
import "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
const _sfc_main = {
  __name: "ShippingAddressForm",
  __ssrInlineRender: true,
  props: {
    address: { type: Object, default: null },
    provinces: { type: Array, required: true }
  },
  emits: ["saved", "cancel"],
  setup(__props, { emit: __emit }) {
    var _a, _b, _c, _d;
    const props = __props;
    const province = ref(((_a = props.address) == null ? void 0 : _a.province_id) ?? "");
    const city = ref(((_b = props.address) == null ? void 0 : _b.city_id) ?? "");
    const address = ref(((_c = props.address) == null ? void 0 : _c.address) ?? "");
    const postcode = ref(((_d = props.address) == null ? void 0 : _d.postcode) ?? "");
    const error = ref("");
    const cityBusy = ref(false);
    const saving = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<form${ssrRenderAttrs(mergeProps({ class: "checkout-form" }, _attrs))}><fieldset${ssrIncludeBooleanAttr(saving.value) ? " disabled" : ""}>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        province: province.value,
        "onUpdate:province": ($event) => province.value = $event,
        city: city.value,
        "onUpdate:city": ($event) => city.value = $event,
        provinces: __props.provinces,
        onBusy: ($event) => cityBusy.value = $event
      }, null, _parent));
      _push(`<label>نشانی کامل <textarea rows="2" required maxlength="500" autocomplete="street-address" placeholder="خیابان، کوچه، پلاک و واحد">${ssrInterpolate(address.value)}</textarea></label><label>کد پستی ۱۰ رقمی <input${ssrRenderAttr("value", postcode.value)} type="text" required maxlength="10" inputmode="numeric" dir="ltr" pattern="[0-9۰-۹٠-٩]{10}" autocomplete="postal-code"></label></fieldset>`);
      if (error.value) {
        _push(`<p role="alert" class="checkout-error">${ssrInterpolate(error.value)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="flex flex-wrap gap-2"><button type="submit" class="checkout-btn checkout-primary"${ssrIncludeBooleanAttr(saving.value || !city.value || cityBusy.value) ? " disabled" : ""}>${ssrInterpolate(saving.value ? "در حال ذخیره…" : "ذخیرهٔ نشانی")}</button><button type="button" class="checkout-btn checkout-secondary"${ssrIncludeBooleanAttr(saving.value) ? " disabled" : ""}>انصراف</button></div></form>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Checkout/ShippingAddressForm.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
