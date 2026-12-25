import { ref, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrIncludeBooleanAttr, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
const _sfc_main = {
  __name: "ShippingAddressForm",
  __ssrInlineRender: true,
  props: {
    address: { type: Object, default: null }
  },
  emits: ["saved", "cancel"],
  setup(__props, { emit: __emit }) {
    var _a;
    const props = __props;
    const postcode = ref(((_a = props.address) == null ? void 0 : _a.postcode) ?? "");
    const error = ref("");
    const saving = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<form${ssrRenderAttrs(mergeProps({ class: "checkout-form" }, _attrs))}><fieldset${ssrIncludeBooleanAttr(saving.value) ? " disabled" : ""}><label>کد پستی ۱۰ رقمی <input${ssrRenderAttr("value", postcode.value)} type="text" required maxlength="10" inputmode="numeric" dir="ltr" pattern="[0-9۰-۹٠-٩]{10}" autocomplete="postal-code"></label></fieldset>`);
      if (error.value) {
        _push(`<p role="alert" class="checkout-error">${ssrInterpolate(error.value)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="flex flex-wrap gap-2"><button type="submit" class="checkout-btn checkout-primary"${ssrIncludeBooleanAttr(saving.value) ? " disabled" : ""}>${ssrInterpolate(saving.value ? "در حال استعلام…" : "استعلام و ذخیرهٔ نشانی")}</button><button type="button" class="checkout-btn checkout-secondary"${ssrIncludeBooleanAttr(saving.value) ? " disabled" : ""}>انصراف</button></div></form>`);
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
