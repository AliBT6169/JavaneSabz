import { mergeModels, useModel, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrRenderClass, ssrGetDynamicModelProps, ssrRenderSlot } from "vue/server-renderer";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ Object.assign({ inheritAttrs: false }, {
  __name: "SignInField",
  __ssrInlineRender: true,
  props: /* @__PURE__ */ mergeModels({
    id: { type: String, required: true },
    label: { type: String, required: true },
    error: { type: String, default: "" }
  }, {
    "modelValue": { type: String, required: true },
    "modelModifiers": {}
  }),
  emits: ["update:modelValue"],
  setup(__props) {
    const value = useModel(__props, "modelValue");
    return (_ctx, _push, _parent, _attrs) => {
      let _temp0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "signin-field" }, _attrs))} data-v-7c960ca6><label${ssrRenderAttr("for", __props.id)} data-v-7c960ca6>${ssrInterpolate(__props.label)}</label><div class="${ssrRenderClass([{ "has-action": _ctx.$slots.action }, "signin-field-control"])}" data-v-7c960ca6><input${ssrRenderAttrs((_temp0 = mergeProps(_ctx.$attrs, {
        id: __props.id,
        "aria-invalid": Boolean(__props.error),
        "aria-describedby": __props.error ? __props.id + "-error" : void 0
      }), mergeProps(_temp0, ssrGetDynamicModelProps(_temp0, value.value))))} data-v-7c960ca6>`);
      ssrRenderSlot(_ctx.$slots, "action", {}, null, _push, _parent, "data-v-7c960ca6-s");
      _push(`</div>`);
      if (__props.error) {
        _push(`<p${ssrRenderAttr("id", __props.id + "-error")} role="alert" data-v-7c960ca6>${ssrInterpolate(__props.error)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Auth/SignInField.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const SignInField = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7c960ca6"]]);
export {
  SignInField as default
};
