import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
const _sfc_main = {
  __name: "Admin-Button",
  __ssrInlineRender: true,
  props: {
    text: "",
    type: "",
    disabled: false
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<button${ssrRenderAttrs(mergeProps({
        type: __props.type,
        class: ["px-12 w-full py-2 rounded-xl duration-300 cursor-pointer border-2 bg-adminColor1 border-adminColor2 dark:bg-adminColor3 dark:border-adminColor4 hover:scale-95 hover:shadow-inner hover:shadow-gray-500 md:w-fit disabled:text-gray-500 disabled:hover:shadow-none disabled:hover:scale-100", { "bg-red-300 border-red-600 dark:bg-red-400 dark:border-red-800": __props.type === "cancel" }],
        disabled: __props.disabled
      }, _attrs))}>${ssrInterpolate(__props.text)} `);
      if (__props.disabled) {
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "spinner",
          class: "size-4 inline animate-spin"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</button>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/Admin-Button.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
