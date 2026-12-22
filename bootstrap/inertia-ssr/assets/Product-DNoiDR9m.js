import { ref, unref, withCtx, createTextVNode, createVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderClass, ssrRenderList } from "vue/server-renderer";
import _sfc_main$2 from "./svg-component-D8Gz7d17.js";
import { P as Pe } from "../ssr.js";
import "./ToastWarning-kOxz3Ro_.js";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "Product",
  __ssrInlineRender: true,
  props: {
    product: null
  },
  emits: ["deleted"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const loading = ref(false);
    const is_active = ref(Boolean(props.product.is_active));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="pb-2 w-60 rounded-xl relative overflow-hidden border border-current space-y-4 cursor-pointer"><div class="absolute p-1 rounded-xl left-1 duration-300 top-1 hover:text-red-500 bg-white/30 dark:bg-gray-800/30">`);
      _push(ssrRenderComponent(_sfc_main$2, {
        name: "delete",
        class: "size-6"
      }, null, _parent));
      _push(`</div><img${ssrRenderAttr("src", __props.product.image)} class="!mt-0 w-60 h-40 border" alt=""><div class="px-2 text-nowrap space-y-2 *:flex *:justify-between *:products-center *:gap-4 *:border-t *:border-current *:rounded-t-xl"><div class=""><div class="">نام محصول:</div><div class="">${ssrInterpolate(__props.product.name)}</div></div><div class="p-1 *:px-1 *:border *:cursor-pointer *:duration-300 *:rounded-3xl *:shadow-md *:shadow-gray-500 hover:*:scale-95">`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("admin.products.edit", { id: __props.product.id }),
        class: "bg-adminColor2"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` تغییر اطلاعات `);
            _push2(ssrRenderComponent(_sfc_main$2, {
              name: "edit",
              class: "size-5 inline"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createTextVNode(" تغییر اطلاعات "),
              createVNode(_sfc_main$2, {
                name: "edit",
                class: "size-5 inline"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="${ssrRenderClass([{ "!bg-red-500": is_active.value === false }, "bg-green-500 cursor-pointer"])}">${ssrInterpolate(is_active.value ? "فعال" : "غیر فعال")}</div></div><div class=""><div class="">برند:</div><div class="">${ssrInterpolate(__props.product.brand)}</div></div><div class=""><div class="">دسته بندی:</div><div class="">${ssrInterpolate(__props.product.category)}</div></div><div class="!justify-start !gap-2 products-center flex-wrap pt-1"><div class="">سایزبندی:</div><!--[-->`);
      ssrRenderList(__props.product.variations, (variation, index) => {
        _push(`<div class="${ssrRenderClass({ "border-l pl-2 border-current": __props.product.variations.length - 1 > index })}">${ssrInterpolate(variation.value)}</div>`);
      });
      _push(`<!--]--></div></div></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/Product.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
