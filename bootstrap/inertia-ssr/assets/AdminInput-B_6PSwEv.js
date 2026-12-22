import { ref, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
const _sfc_main = {
  __name: "AdminInput",
  __ssrInlineRender: true,
  props: {
    name: "",
    type: {
      default: "text"
    },
    modelValue: "",
    icon: ""
  },
  emits: {
    "update:modelValue": "",
    "input": ""
  },
  setup(__props, { emit: __emit }) {
    ref();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "relative w-full" }, _attrs))}><div class="text-sm px-3">${ssrInterpolate(__props.name)} :</div>`);
      if (__props.type === "text") {
        _push(`<input autocomplete="off"${ssrRenderAttr("type", __props.type)}${ssrRenderAttr("placeholder", __props.name)}${ssrRenderAttr("value", __props.modelValue)} class="admin_inputs">`);
      } else if (__props.type === "number") {
        _push(`<input type="text"${ssrRenderAttr("placeholder", __props.name)}${ssrRenderAttr("value", Number(__props.modelValue).toLocaleString("en-US"))} class="admin_inputs">`);
      } else if (__props.type === "password") {
        _push(`<input autocomplete="new-password"${ssrRenderAttr("type", __props.type)}${ssrRenderAttr("placeholder", __props.name)}${ssrRenderAttr("value", __props.modelValue)} class="admin_inputs">`);
      } else {
        _push(`<!---->`);
      }
      if (__props.icon) {
        _push(ssrRenderComponent(_sfc_main$1, {
          name: __props.icon,
          class: "size-5 absolute left-1 top-4 z-50 text text-black"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/AdminInput.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
