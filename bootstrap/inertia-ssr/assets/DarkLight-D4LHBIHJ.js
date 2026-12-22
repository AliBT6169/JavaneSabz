import { mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import { u as useDark, a as useMounted } from "./index-BEVRD4t2.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import { useToggle } from "@vueuse/shared";
const _sfc_main = {
  __name: "DarkLight",
  __ssrInlineRender: true,
  setup(__props) {
    const isDark = useDark();
    const mounted = useMounted();
    useToggle(isDark);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<button${ssrRenderAttrs(mergeProps({
        type: "button",
        class: "theme-toggle",
        "aria-label": unref(mounted) && unref(isDark) ? "تغییر به حالت روشن" : "تغییر به حالت تیره",
        "aria-pressed": unref(mounted) && unref(isDark)
      }, _attrs))} data-v-c9293bc5>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: unref(mounted) && unref(isDark) ? "sun" : "moon2",
        class: "size-5",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`</button>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/DarkLight.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const DarkLight = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c9293bc5"]]);
export {
  DarkLight as default
};
