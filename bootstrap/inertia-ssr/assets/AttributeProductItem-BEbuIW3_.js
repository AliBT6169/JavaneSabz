import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
const _sfc_main = {
  __name: "AttributeProductItem",
  __ssrInlineRender: true,
  props: {
    product: {
      required: true
    }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "border-2 cursor-pointer rounded-xl sm:!w-60 overflow-hidden space-y-4" }, _attrs))}><div class="size-40 sm:size-60"><img${ssrRenderAttr("src", __props.product.image)} alt="" class="size-full"></div><div class="space-y-4 px-1 pb-2 *:flex *:justify-between *:items-center"><div class=""><div class="">نام:</div><div class="">${ssrInterpolate(__props.product.name)}</div></div><div class=""><div class="">برند:</div><div class="">${ssrInterpolate(__props.product.brand)}</div></div><div class=""><div class="">دسته بندی:</div><div class="">${ssrInterpolate(__props.product.category)}</div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/AttributeProductItem.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
