import { computed, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { a as useAuthStore, P as Pe } from "../ssr.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "LandingProductCard",
  __ssrInlineRender: true,
  props: {
    product: { type: Object, required: true },
    liked: Boolean,
    changingFavorite: Boolean
  },
  emits: ["toggle-favorite"],
  setup(__props) {
    const props = __props;
    const auth = useAuthStore();
    const cartBusy = computed(() => Boolean(auth.cartBusy[`add-${props.product.id}`]));
    const available = computed(() => Number(props.product.quantity) > 0);
    const imageAlt = computed(() => props.product.image ? [props.product.name, props.product.value].filter(Boolean).join("، ") : "");
    const number = new Intl.NumberFormat("fa-IR");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<article${ssrRenderAttrs(mergeProps({ class: "landing-product" }, _attrs))} data-v-db407a04><div class="product-media" data-v-db407a04>`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("ProductShow", { id: __props.product.id, slug: __props.product.slug }),
        tabindex: "-1",
        "aria-hidden": "true"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img${ssrRenderAttr("src", __props.product.thumbnail || __props.product.image || "/images/default/product.png")}${ssrRenderAttr("alt", imageAlt.value)} width="360" height="270" loading="lazy" data-v-db407a04${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                src: __props.product.thumbnail || __props.product.image || "/images/default/product.png",
                alt: imageAlt.value,
                width: "360",
                height: "270",
                loading: "lazy"
              }, null, 8, ["src", "alt"])
            ];
          }
        }),
        _: 1
      }, _parent));
      if (__props.product.off_sale > 0) {
        _push(`<span class="discount" data-v-db407a04>${ssrInterpolate(unref(number).format(__props.product.off_sale))}٪ تخفیف</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<button type="button" class="favorite"${ssrRenderAttr("aria-pressed", __props.liked)}${ssrRenderAttr("aria-label", __props.liked ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها")}${ssrIncludeBooleanAttr(__props.changingFavorite) ? " disabled" : ""} data-v-db407a04>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "like",
        class: "size-5",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`</button></div><div class="product-copy" data-v-db407a04><h3 data-v-db407a04>`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("ProductShow", { id: __props.product.id, slug: __props.product.slug })
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(__props.product.name)}`);
          } else {
            return [
              createTextVNode(toDisplayString(__props.product.name), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</h3>`);
      if (__props.product.value) {
        _push(`<p class="variant" data-v-db407a04>${ssrInterpolate(__props.product.value)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="product-bottom" data-v-db407a04><div data-v-db407a04>`);
      if (available.value && __props.product.off_sale > 0) {
        _push(`<del class="old-price" data-v-db407a04>${ssrInterpolate(unref(number).format(__props.product.old_price))}</del>`);
      } else {
        _push(`<!---->`);
      }
      if (available.value && __props.product.price != null) {
        _push(`<p class="price" data-v-db407a04>${ssrInterpolate(unref(number).format(__props.product.price))} <span data-v-db407a04>تومان</span></p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<p class="stock" data-v-db407a04>${ssrInterpolate(available.value ? unref(number).format(__props.product.quantity) + " عدد موجود" : "ناموجود")}</p></div>`);
      if (available.value) {
        _push(`<button type="button" class="add-cart"${ssrIncludeBooleanAttr(cartBusy.value) ? " disabled" : ""}${ssrRenderAttr("aria-label", "افزودن " + __props.product.name + " به سبد خرید")} title="افزودن به سبد خرید" data-v-db407a04>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: cartBusy.value ? "spinner" : "cart",
          class: "size-5",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></article>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/LandingProductCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const LandingProductCard = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-db407a04"]]);
export {
  LandingProductCard as default
};
