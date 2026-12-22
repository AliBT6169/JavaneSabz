import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrIncludeBooleanAttr } from "vue/server-renderer";
const _sfc_main = {
  __name: "adminCheckBoxInput",
  __ssrInlineRender: true,
  props: {
    modelValue: {
      type: String
    }
  },
  emits: "update:modelValue",
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "" }, _attrs))}><div class="text-sm">روش ارسال:</div><div class="adminOrderEditItems bg-adminColor1 border-adminColor2 !h-14 flex justify-between gap-2 items-center *:w-full dark:bg-gray-600"><div class="flex justify-center items-center gap-3"><label for="pishtaz">پیشتاز</label><input type="radio"${ssrIncludeBooleanAttr(__props.modelValue === "pishtaz") ? " checked" : ""} id="pishtaz" value="pishtaz" name="delivery_methode"></div><div class="flex justify-center items-center gap-3"><label for="tipax">تیپاکس</label><input type="radio"${ssrIncludeBooleanAttr(__props.modelValue === "tipax") ? " checked" : ""} id="tipax" value="tipax" name="delivery_methode"></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/adminCheckBoxInput.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
