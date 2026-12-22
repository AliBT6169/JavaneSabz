import { computed, ref, mergeProps, unref, withCtx, createVNode, openBlock, createBlock, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrRenderClass } from "vue/server-renderer";
import { a as useAuthStore } from "../ssr.js";
import { C as Carousel, P as Pagination, S as Slide } from "./carousel-CRceHnXD.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "ProductShowModal",
  __ssrInlineRender: true,
  props: {
    productData: null
  },
  setup(__props) {
    const props = __props;
    const quantity = computed(() => Number(props.productData.quantity));
    const number = new Intl.NumberFormat("fa-IR");
    const carouselConfig = {
      itemsToShow: 1,
      autoplay: 3e3,
      dir: "rtl",
      gap: 1,
      wrapAround: true,
      breakpointMode: "carousel"
    };
    const likeUnLike = async () => {
      const res = await ref(useAuthStore().likeOrUnLike(props.productData.id, props.productData.is_liked));
      props.productData.is_liked = await res.value;
    };
    const showAllDescription = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "!p-5 size-5/6 bg-defaultColor2 rounded-xl dark:bg-defaultColor7 md:size-3/4 md:p-3" }, _attrs))}><div class="size-full overflow-scroll no-scrollbar space-y-6 lg:flex lg:space-y-0 gap-4 *:w-full"><div class="space-y-6"><div class="flex justify-between items-center"><h1 class="text-2xl font-black">${ssrInterpolate(__props.productData.name)}</h1><div class="flex gap-2 items-center *:cursor-pointer"><div class="p-1.5 rounded-full bg-defaultColor5/40 border border-current duration-500 hover:bg-defaultColor5/70 dark:bg-defaultColor/50 dark:hover:bg-defaultColor">`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "cart",
        class: "size-6 md:size-8",
        onClick: ($event) => unref(useAuthStore)().addToCart(__props.productData.id)
      }, null, _parent));
      _push(`</div><div class="p-1.5 rounded-full bg-red-600/30 border border-red-600 duration-500 hover:bg-red-600/60">`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "like",
        onClick: ($event) => likeUnLike(),
        class: ["size-6 md:size-8 text-red-600 fill-none", { "fill-red-600": __props.productData.is_liked }]
      }, null, _parent));
      _push(`</div></div></div><div class="w-full h-96">`);
      _push(ssrRenderComponent(unref(Carousel), mergeProps(carouselConfig, { class: "!size-full" }), {
        addons: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Pagination), null, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(unref(Pagination))
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<!--[-->`);
            ssrRenderList(__props.productData.images, (slide) => {
              _push2(ssrRenderComponent(unref(Slide), {
                key: slide,
                class: ""
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="carousel__item !size-full"${_scopeId2}><img${ssrRenderAttr("src", slide.image)} alt="" class="size-full select-none cursor-pointer rounded-xl bg-blue-600"${_scopeId2}></div>`);
                  } else {
                    return [
                      createVNode("div", { class: "carousel__item !size-full" }, [
                        createVNode("img", {
                          src: slide.image,
                          alt: "",
                          class: "size-full select-none cursor-pointer rounded-xl bg-blue-600"
                        }, null, 8, ["src"])
                      ])
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            });
            _push2(`<!--]-->`);
          } else {
            return [
              (openBlock(true), createBlock(Fragment, null, renderList(__props.productData.images, (slide) => {
                return openBlock(), createBlock(unref(Slide), {
                  key: slide,
                  class: ""
                }, {
                  default: withCtx(() => [
                    createVNode("div", { class: "carousel__item !size-full" }, [
                      createVNode("img", {
                        src: slide.image,
                        alt: "",
                        class: "size-full select-none cursor-pointer rounded-xl bg-blue-600"
                      }, null, 8, ["src"])
                    ])
                  ]),
                  _: 2
                }, 1024);
              }), 128))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="flex gap-4 *:w-full md:*:h-12 *:justify-center *:flex *: *:items-center"><div class="productShowItems text-red-600"><strong class="text-defaultColor dark:text-defaultColor5 pl-2">سایز : </strong> ${ssrInterpolate(__props.productData.value)}</div><div class="text-yellow-500 productShowItems"><strong class="text-defaultColor dark:text-defaultColor5">امتیاز: </strong><div class="flex *:size-4 *:stroke-1 *:stroke-yellow-50 md:*:size-6">`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "star",
        class: "text-yellow-50"
      }, null, _parent));
      _push(`<!--[-->`);
      ssrRenderList(4, (item) => {
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "star",
          class: ""
        }, null, _parent));
      });
      _push(`<!--]--></div></div></div><div class=""><div class="w-full space-y-4 m-auto md:flex md:justify-between md:*:w-full md:gap-4 md:space-y-0"><h2 class="productShowItems"><strong class="">دسته بندی :</strong> ${ssrInterpolate(__props.productData.category.name)}</h2><h2 class="productShowItems"><strong class="">برند :</strong> ${ssrInterpolate(__props.productData.brand.name)}</h2></div></div><div class="w-full flex gap-4"><div class="productShowItems w-[60%] p-0 overflow-hidden justify-between"><strong class="pr-1">قیمت: </strong><div class=""><div class="text-green-600">${ssrInterpolate(__props.productData.sale_price)}</div><div class="text-gray-600 line-through">${ssrInterpolate(__props.productData.price)}</div></div><div class="bg-red-600 w-1/4 text-center text-lg font-bold h-full py-3 md:text-2xl md:w-1/5">${ssrInterpolate(__props.productData.off_sale)}% </div></div><div class="productShowItems w-[40%] justify-between px-3"><strong>موجودی: </strong><strong class="${ssrRenderClass({ "text-red-600": quantity.value < 20, "text-yellow-500": quantity.value >= 20 && quantity.value < 100 })}">${ssrInterpolate(quantity.value > 0 ? unref(number).format(quantity.value) + " عدد" : "ناموجود")}</strong></div></div></div><div class="space-y-6 max-w-full"><div class="space-y-4 md:space-y-0 md:flex md:gap-4 md:justify-between *:w-full"><h3 class="productShowItems">`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "esalat",
        class: "size-8 inline text-defaultColor/70 dark:text-defaultColor5"
      }, null, _parent));
      _push(` تضمین اصالت کالا </h3><h3 class="productShowItems">`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "garantie",
        class: "size-8 inline text-defaultColor/70 stroke-1 stroke-black dark:text-defaultColor5"
      }, null, _parent));
      _push(` گارانتی 7 روز بازگشت کالا </h3></div><div class="rounded-xl border border-defaultColor lg:mt-[4.5rem]"><div class="productShowItems justify-center rounded-b-none py-2"> اطلاعات محصول </div><div class="p-4 text-wrap"><div class="${ssrRenderClass([{ "!max-h-[10000px]": showAllDescription.value }, "max-h-[120px] transition-all duration-500 overflow-hidden"])}">${__props.productData.description ?? ""}</div></div></div><p class="cursor-pointer text-end">${ssrInterpolate(showAllDescription.value ? "نمایش کمتر" : "نمایش بیشتر")} `);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "d-arrow-left",
        class: ["inline size-5 duration-300 -rotate-90", { "!rotate-90": showAllDescription.value }]
      }, null, _parent));
      _push(`</p></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/ProductShowModal.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
