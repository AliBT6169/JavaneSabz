import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrIncludeBooleanAttr } from "vue/server-renderer";
const _sfc_main = {
  __name: "AdminStatusInput",
  __ssrInlineRender: true,
  props: {
    modelValue: {
      type: Boolean,
      required: true
    },
    name: String
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-0" }, _attrs))}><div class="">${ssrInterpolate(__props.name)}</div><div class="admin_inputs !w-fit flex gap-5 items-center"><label for="status_1" class="">فعال</label><input type="radio"${ssrIncludeBooleanAttr(__props.modelValue) ? " checked" : ""} name="status" id="status_1"><label for="status_0" class="">غیرفعال</label><input type="radio"${ssrIncludeBooleanAttr(!__props.modelValue) ? " checked" : ""} name="status" id="status_0"></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/AdminStatusInput.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
