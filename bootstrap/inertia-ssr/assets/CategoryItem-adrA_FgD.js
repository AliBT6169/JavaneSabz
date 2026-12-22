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
  __name: "CategoryItem",
  __ssrInlineRender: true,
  props: {
    categoryData: {
      required: true
    }
  },
  emits: ["deleted"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const is_active = ref(props.categoryData.is_active);
    const loading = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="text-center w-60 h-96 overflow-y-auto border-2 border-black rounded-xl p-2 lg:space-y-6 *:m-auto *:w-full"><div class="space-y-2"><img${ssrRenderAttr("src", __props.categoryData.icon)} alt="" class="rounded-full duration-300 border-2 border-adminColor1 size-28 m-auto"><div class=""><div class="">${ssrInterpolate(__props.categoryData.name)}</div><div class="">${ssrInterpolate(__props.categoryData.productsQuantity)}</div></div><div class="flex gap-2 cursor-pointer items-center lg:block lg:space-y-2"><div class="${ssrRenderClass([{ "bg-green-500/70": is_active.value, "bg-red-500/70": !is_active.value }, "py-1 w-full rounded-lg border border-black lg:px-10"])}">${ssrInterpolate(is_active.value ? "فعال" : "غیرفعال")}</div>`);
      _push(ssrRenderComponent(unref(Pe), {
        class: "py-1 bg-adminColor2 block w-full rounded-lg border border-black lg:px-10",
        href: _ctx.route("admin.categories.edit", { id: __props.categoryData.id })
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` پیکربندی `);
          } else {
            return [
              createTextVNode(" پیکربندی ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="p-1 rounded-xl bg-gray-800/30 duration-300 hover:text-red-500 dark:bg-white/30 lg:w-full">`);
      _push(ssrRenderComponent(_sfc_main$2, {
        name: "delete",
        class: "size-6 lg:m-auto"
      }, null, _parent));
      _push(`</div></div><div class="w-full lg:hidden"><span class="">توضیحات :</span> ${ssrInterpolate(__props.categoryData.description)}</div></div><div${ssrRenderAttr("title", __props.categoryData.description)} class="w-full hidden lg:block truncate"><span class="">توضیحات :</span> ${ssrInterpolate(__props.categoryData.description)}</div></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/CategoryItem.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
