import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr } from "vue/server-renderer";
const _sfc_main = {
  __name: "panel-input",
  __ssrInlineRender: true,
  props: ["label", "value", "placeholderText", "type"],
  emits: ["updateValue"],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-2" }, _attrs))}><label class="pr-2 text-black dark:text-white">${ssrInterpolate(__props.label)}</label><input${ssrRenderAttr("type", __props.type ?? "text")} class="w-full bg-transparent rounded-tr-2xl rounded-bl-2xl border-defaultColor dark:border-defaultColor5 focus:ring-0 focus:border-defaultColor"${ssrRenderAttr("value", __props.value)} name="user-name"${ssrRenderAttr("placeholder", __props.placeholderText)}></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Panel/panel-input.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
