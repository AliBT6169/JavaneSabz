import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate } from "vue/server-renderer";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "AccountStatus",
  __ssrInlineRender: true,
  props: { state: { type: Array, required: true } },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<span${ssrRenderAttrs(mergeProps({
        class: ["account-status", "status-" + __props.state[1]]
      }, _attrs))} data-v-8586c2b2>${ssrInterpolate(__props.state[0])}</span>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Profile/Parts/AccountStatus.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const AccountStatus = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-8586c2b2"]]);
export {
  AccountStatus as default
};
