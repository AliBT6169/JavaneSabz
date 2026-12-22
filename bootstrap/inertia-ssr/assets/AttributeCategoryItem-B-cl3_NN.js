import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
const _sfc_main = {
  __name: "AttributeCategoryItem",
  __ssrInlineRender: true,
  props: {
    category: {
      required: true
    }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "border-2 cursor-pointer rounded-xl sm:!w-60 overflow-hidden space-y-4" }, _attrs))}><div class="size-40 sm:size-60"><img${ssrRenderAttr("src", __props.category.icon)} alt="" class="size-full"></div><div class="space-y-4 px-1 pb-2 *:flex *:justify-between *:items-center"><div class=""><div class="">نام:</div><div class="">${ssrInterpolate(__props.category.name)}</div></div><div class=""><div class="">تعداد محصولات:</div><div class="">${ssrInterpolate(__props.category.productsQuantity)}</div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/AttributeCategoryItem.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
