import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "AdminOrderProductSelectItem",
  __ssrInlineRender: true,
  props: {
    orderItem: {
      required: true
    },
    modelValue: {
      type: Number
    }
  },
  emits: ["update:modelValue", "deleteFromOrder", "addToOrder"],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: { "border-2 rounded-xl p-1 size-fit border-red-500": __props.modelValue > 0 }
      }, _attrs))}><div class="border-gray-800 w-40 h-fit pb-2 overflow-hidden border-2 space-y-4 rounded-xl text-black *:flex *:justify-between *:items-center *:px-2"><div class="!p-0"><img${ssrRenderAttr("src", typeof __props.orderItem.images === "string" ? __props.orderItem.images : __props.orderItem.images[0].image)} class="size-40"></div><div class=""><div class="">نام:</div><div class="">${ssrInterpolate(__props.orderItem.name)}</div></div><div class=""><div class="">اندازه:</div><div class="">${ssrInterpolate(__props.orderItem.value)}</div></div><div class=""><div class="">وزن:</div><div class="">${ssrInterpolate(__props.orderItem.weight.toLocaleString("en-US"))}</div></div><div class=""><div class="">قیمت:</div><div class="">${ssrInterpolate(__props.orderItem.sale_price.toLocaleString("en-US"))}</div></div><div class=""><div class="">موجودی:</div><div class="">${ssrInterpolate(__props.orderItem.quantity.toLocaleString("en-US"))}</div></div><div class=""><div class="">تعداد:</div><div class="border rounded-xl flex overflow-hidden gap-3 items-center"><div class="cursor-pointer bg-red-500/50 px-2">+</div><div class="">${ssrInterpolate(__props.orderItem.order_quantity)}</div><div class="cursor-pointer bg-green-500/50 px-2">-</div></div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/Order/AdminOrderProductSelectItem.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
