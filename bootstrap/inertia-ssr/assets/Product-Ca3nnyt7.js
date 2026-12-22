import { ref, unref, withCtx, createVNode, withModifiers, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderClass, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import _sfc_main$2 from "./svg-component-D8Gz7d17.js";
import { P as Pe, a as useAuthStore, u as useIndexStore } from "../ssr.js";
import _sfc_main$3 from "./ProductShowModal-DlMR1uo-.js";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./carousel-CRceHnXD.js";
const _sfc_main = {
  __name: "Product",
  __ssrInlineRender: true,
  props: ["product", "special"],
  setup(__props) {
    const props = __props;
    const productModal = ref(false);
    const productModalData = ref();
    const loading = ref(false);
    const likeUnLike = async () => {
      loading.value = true;
      const res = await ref(useAuthStore().likeOrUnLike(props.product.id, props.product.is_liked));
      props.product.is_liked = await res.value;
      loading.value = false;
    };
    const productShow = async () => {
      loading.value = true;
      const data = ref(await useIndexStore().productShow(props.product.id));
      if (data.value.status === 200) {
        productModal.value = true;
        productModalData.value = data.value.data;
      }
      loading.value = false;
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="${ssrRenderClass([{ "shadow-xl !shadow-red-500": __props.product.is_liked }, "relative !w-44 text-sm group overflow-hidden border border-white rounded-lg shadow-sm hover:shadow-md hover:shadow-slate-500 duration-500 cursor-pointer bg-defaultColor6 pb-6 space-y-3 hover3D-animation items-center dark:bg-defaultColor7 dark:shadow-defaultColor dark:border-gray-700 md:text-base"])}">`);
      _push(ssrRenderComponent(unref(Pe), {
        class: "block",
        href: _ctx.route("ProductShow", { id: __props.product.id, slug: __props.product.slug })
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img loading="lazy"${ssrRenderAttr("src", __props.product.image)} alt="" class="w-full h-40"${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                loading: "lazy",
                src: __props.product.image,
                alt: "",
                onDragstart: withModifiers(() => {
                }, ["prevent"]),
                class: "w-full h-40"
              }, null, 40, ["src", "onDragstart"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="flex px-4 justify-center w-full items-center"><h3 class="w-28 text-center text-nowrap">${ssrInterpolate(__props.product.name.substring(0, 15) + (__props.product.value === void 0 ? "" : " : " + __props.product.value))}</h3></div><div class="w-full px-4 flex lg:justify-between items-center flex-col gap-2">`);
      if (__props.product.price) {
        _push(`<div class="text-defaultColor dark:text-defaultColor5">`);
        if (__props.product.off_sale > 0) {
          _push(`<div class=""><div class="">${ssrInterpolate(__props.product.price.toLocaleString("fa-IR") + "تومان ")}</div><div class="flex gap-1 items-center"><div class="text-sm text-gray-500 line-through">${ssrInterpolate(__props.product.old_price.toLocaleString("en-US"))}</div><div class="text-red-500 p-0.5 font-bold border border-red-500/50 bg-red-500/20 rounded-lg">${ssrInterpolate(__props.product.off_sale + "%")}</div></div></div>`);
        } else {
          _push(`<div class="">${ssrInterpolate(__props.product.price.toLocaleString("fa-IR") + "تومان ")}</div>`);
        }
        _push(`</div>`);
      } else {
        _push(`<div class="bg-defaultColor5 text-defaultColor7 rounded-full flex items-center p-1 dark:bg-defaultColor dark:text-defaultColor5 hover:bg-opacity-50 hover:-translate-y-1 duration-500">مشاهده `);
        _push(ssrRenderComponent(_sfc_main$2, {
          name: "show",
          class: "size-5"
        }, null, _parent));
        _push(`</div>`);
      }
      _push(`<span class="flex justify-between items-center w-full lg:w-fit lg:block"><div class="flex items-center gap-1 px-3 py-1 duration-300 rounded-xl border border-gray-500/50 hover:bg-gray-500/20"><div class="text-xs md:text-sm text-nowrap">سبد خرید</div>`);
      _push(ssrRenderComponent(_sfc_main$2, {
        name: "cart",
        class: "size-5"
      }, null, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_sfc_main$2, {
        title: __props.product.is_liked ? "حذف از علاقه مندی" : "افزودن به علاقه مندی",
        name: "like",
        onClick: likeUnLike,
        class: ["size-6 hover:fill-red-500 fill-transparent text-red-500 duration-500 dark:fill-defaultColor7 dark:hover:fill-red-900 dark:text-red-900 lg:hidden", { "!fill-red-500": __props.product.is_liked }]
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$2, {
        title: "مشاهده محصول",
        name: "show",
        onClick: productShow,
        class: "size-6 hover:text-defaultColor duration-500 lg:hidden"
      }, null, _parent));
      _push(`</span></div><div class="absolute hidden -top-3 bg-defaultColor4/50 p-2 -left-10 flex-col duration-500 items-center group-hover:left-0 rounded-lg dark:bg-defaultColor7/50 lg:flex">`);
      _push(ssrRenderComponent(_sfc_main$2, {
        title: __props.product.is_liked ? "حذف از علاقه مندی" : "افزودن به علاقه مندی",
        name: "like",
        onClick: likeUnLike,
        class: ["size-6 hover:fill-red-500 fill-transparent text-red-500 duration-500 dark:fill-transparent dark:hover:fill-red-900 dark:text-red-900", { "!fill-red-500": __props.product.is_liked }]
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$2, {
        title: "مشاهده محصول",
        name: "show",
        onClick: productShow,
        class: "size-6 hover:text-defaultColor duration-500"
      }, null, _parent));
      _push(`</div>`);
      if (__props.product.is_special === true) {
        _push(`<div class="absolute -top-3 right-0 py-5 rounded-b-full bg-red-600 text-slate-200 dark:bg-red-900"><p class="-rotate-90 mr-0.5">ویژه</p></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="${ssrRenderClass([{ "!visible !opacity-100": productModal.value }, "fixed invisible z-50 opacity-0 duration-500 top-0 left-0 flex justify-center items-center w-screen h-screen bg-gray-800/30"])}">`);
      if (productModal.value) {
        _push(ssrRenderComponent(_sfc_main$3, { "product-data": productModalData.value }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/Product.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
