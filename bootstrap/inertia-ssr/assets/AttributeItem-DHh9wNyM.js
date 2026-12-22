import { ref, unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderClass, ssrIncludeBooleanAttr, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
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
  __name: "AttributeItem",
  __ssrInlineRender: true,
  props: {
    Attribute: {
      required: true
    },
    choosable: {
      type: Boolean
    },
    selected: {
      type: Boolean
    }
  },
  emits: "deleted",
  setup(__props, { emit: __emit }) {
    const props = __props;
    ref(null);
    const is_active = ref(props.Attribute.is_active);
    const loading = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="${ssrRenderClass([{ "relative cursor-pointer": __props.choosable }, "text-center border-2 border-black rounded-xl p-2 lg:space-y-6"])}">`);
      if (__props.choosable) {
        _push(`<div class="absolute size-7 rounded-xl overflow-hidden"><input class="size-full cursor-pointer"${ssrIncludeBooleanAttr(__props.selected) ? " checked" : ""} type="checkbox"></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="space-y-2 lg:flex lg:space-y-0 lg:items-center lg:gap-6"><div class="w-full flex justify-center items-center lg:w-60"><img${ssrRenderAttr("src", __props.Attribute.icon)} alt="" class="rounded-full border-2 border-adminColor1 size-32"></div><div class="flex flex-wrap gap-8 items-center border-b-2 pb-2 border-black dark:border-white lg:border-0 lg:p-0 md:justify-around md:w-full"><div class=""><span class="">نام: </span>${ssrInterpolate(__props.Attribute.name)}</div><div class=""><span class="">محصول: </span>${ssrInterpolate(__props.Attribute.products_count)}</div><div class=""><span class="">موجودیت محصول: </span>${ssrInterpolate(__props.Attribute.product_variations_count)}</div><div class=""><span class="">برند: </span>${ssrInterpolate(__props.Attribute.brands_count)}</div><div class=""><span class="">دسته بندی: </span>${ssrInterpolate(__props.Attribute.categories_count)}</div></div><div class="w-full lg:hidden"><span class="">توضیحات :</span> ${ssrInterpolate(__props.Attribute.description)}</div><div class="flex gap-2 items-center lg:block lg:space-y-2"><div class="${ssrRenderClass([{ "bg-green-500/70": is_active.value, "bg-red-500/70": !is_active.value }, "py-1 w-full rounded-lg border border-black lg:px-10"])}">${ssrInterpolate(is_active.value ? "فعال" : "غیرفعال")}</div>`);
      _push(ssrRenderComponent(unref(Pe), {
        class: "block bg-adminColor1 py-1 w-full rounded-lg border border-black lg:px-10 dark:bg-adminColor4",
        href: _ctx.route("admin.attributes.edit", { id: __props.Attribute.id })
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
      _push(`</div></div></div><div class="hidden lg:block"><span class="">توضیحات :</span> ${ssrInterpolate(__props.Attribute.description)}</div></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/AttributeItem.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
