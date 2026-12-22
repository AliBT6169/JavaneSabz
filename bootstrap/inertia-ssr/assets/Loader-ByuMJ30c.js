import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs } from "vue/server-renderer";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex justify-center items-center rounded-full bg-gradient-to-t from-green-200 to-blue-300 animate-spin shadow-lg shadow-black/50 relative before:absolute before:size-full before:rounded-full before:border-l-[16px] before:border-t-[16px] before:border-defaultColor/60 after:absolute after:size-full after:rounded-full after:border-r-[16px] after:border-b-[16px] after:border-defaultColor5/60" }, _attrs))}></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/Loader.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Loader = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  Loader as default
};
