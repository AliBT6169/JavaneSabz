import { ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import "../ssr.js";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
import { ref, useSSRContext } from "vue";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./svg-component-D8Gz7d17.js";
const _sfc_main = {
  __name: "AdminProductShow",
  __ssrInlineRender: true,
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  setup(__props) {
    const loading = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="border-2 border-adminColor2 rounded-xl space-y-2 w-40 md:w-60"><img${ssrRenderAttr("src", typeof __props.product.images === "string" ? __props.product.images : __props.product.images[0].image)} alt="" class="size-40 md:size-60 rounded-xl"><div class="space-y-2 p-2 *:flex *:justify-between *:items-center *:border-b border-b-adminColor4"><div class=""><div class="">تعداد فروش:</div><div class="">${ssrInterpolate(__props.product.sailed_quantity.toLocaleString("en-US"))}</div></div><div class=""><div class="">نام:</div><div class="">${ssrInterpolate(__props.product.name)}</div></div><div class=""><div class="">اندازه:</div><div class="">${ssrInterpolate(__props.product.value)}</div></div><div class=""><div class="">وزن:</div><div class="">${ssrInterpolate(__props.product.weight)}</div></div><div class=""><div class="">قیمت:</div><div class="">${ssrInterpolate(__props.product.sale_price.toLocaleString("en-US"))}</div></div><div class="text-center"><div class="">موجودی:</div><div class="space-y-0.5"><div class="">${ssrInterpolate(__props.product.quantity.toLocaleString("en-US"))}</div><div class="flex rounded-xl overflow-hidden text-lg select-none *:px-2 *:cursor-pointer *:duration-300 hover:*:scale-90"><div class="bg-green-500/70">+</div><div class="bg-red-500/70">-</div></div></div></div></div></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/Dashboard/AdminProductShow.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
