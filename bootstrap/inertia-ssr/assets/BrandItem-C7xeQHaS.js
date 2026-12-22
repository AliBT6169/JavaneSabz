import { ref, unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderClass } from "vue/server-renderer";
import "./ToastWarning-kOxz3Ro_.js";
import { P as Pe } from "../ssr.js";
import _sfc_main$2 from "./svg-component-D8Gz7d17.js";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "BrandItem",
  __ssrInlineRender: true,
  props: {
    brandData: {
      required: true
    }
  },
  emits: ["deleted"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const loading = ref(false);
    const is_active = ref(props.brandData.is_active);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="text-center overflow-hidden space-y-2 border-2 cursor-pointer min-w-40 border-black rounded-xl p-2"><div class="size-32 m-auto"><img${ssrRenderAttr("src", __props.brandData.icon)} alt="" class="rounded-full border-2 border-adminColor1 h-full"></div><div class="">${ssrInterpolate(__props.brandData.name)}</div><div class="">${ssrInterpolate(__props.brandData.productsQuantity)} محصول</div><div class="space-y-2"><div class="${ssrRenderClass([{ "bg-green-500/70": is_active.value, "bg-red-500/70": !is_active.value }, "py-1 w-full rounded-lg border border-black"])}">${ssrInterpolate(is_active.value ? "فعال" : "غیرفعال")}</div>`);
      _push(ssrRenderComponent(unref(Pe), {
        class: "bg-adminColor1 block py-1 w-full rounded-lg border border-black",
        href: _ctx.route("admin.brands.edit", { id: __props.brandData.id })
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` عملیات `);
          } else {
            return [
              createTextVNode(" عملیات ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="p-1 flex justify-center items-center gap-4 rounded-xl bg-gray-800/30 duration-300 hover:text-red-500 dark:bg-white/30"> حذف `);
      _push(ssrRenderComponent(_sfc_main$2, {
        name: "delete",
        class: "size-6"
      }, null, _parent));
      _push(`</div></div></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/BrandItem.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
