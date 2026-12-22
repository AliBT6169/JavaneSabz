import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrIncludeBooleanAttr } from "vue/server-renderer";
const _sfc_main = {
  __name: "AdminActiveDeActiveInput",
  __ssrInlineRender: true,
  props: {
    modelValue: {
      required: true
    },
    myKey: {
      type: [String, Number],
      default: ""
    }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full" }, _attrs))}><div class="text-sm px-3">وضعیت :</div><div class="flex items-center gap-4 p-3 bg-adminColor1 rounded-lg border-adminColor2 border-2 placeholder-adminColor2 focus:ring-adminColor2 focus:border-adminColor2 dark:bg-gray-600 dark:placeholder-adminColor4"><label${ssrRenderAttr("for", __props.myKey + "active")}>فعال</label><input${ssrIncludeBooleanAttr(__props.modelValue === 1) ? " checked" : ""} type="radio"${ssrRenderAttr("id", __props.myKey + "active")} class="text-adminColor2 cursor-pointer focus:ring-0 dark:text-adminColor3"><label${ssrRenderAttr("for", __props.myKey + "de_active")}>غیر فعال</label><input${ssrIncludeBooleanAttr(__props.modelValue === 0) ? " checked" : ""} type="radio"${ssrRenderAttr("id", __props.myKey + "de_active")} class="text-adminColor2 cursor-pointer focus:ring-0 dark:text-adminColor3"></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/AdminActiveDeActiveInput.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
