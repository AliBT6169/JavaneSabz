import { unref, mergeProps, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import { a as useAuthStore, P as Pe } from "../ssr.js";
import LandingProductCard from "./LandingProductCard-oB2myEtF.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import { u as useProductFavorites } from "./useProductFavorites-bB469Xhp.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "Favorite",
  __ssrInlineRender: true,
  setup(__props) {
    const auth = useAuthStore();
    const { changingFavorites, toggleFavorite } = useProductFavorites();
    return (_ctx, _push, _parent, _attrs) => {
      if (!unref(auth).WishList.length) {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "checkout-card checkout-empty favorite-empty" }, _attrs))} data-v-e1d431b4><span class="state-icon" data-v-e1d431b4>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "like",
          class: "size-6 fill-none",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`</span><h2 data-v-e1d431b4>هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید</h2>`);
        _push(ssrRenderComponent(unref(Pe), {
          href: _ctx.route("products.showAll"),
          class: "checkout-btn checkout-primary"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`مشاهدهٔ محصولات`);
            } else {
              return [
                createTextVNode("مشاهدهٔ محصولات")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</section>`);
      } else {
        _push(`<ul${ssrRenderAttrs(mergeProps({ class: "favorites-grid" }, _attrs))} data-v-e1d431b4><!--[-->`);
        ssrRenderList(unref(auth).WishList, ({ product }) => {
          _push(`<li data-v-e1d431b4>`);
          _push(ssrRenderComponent(LandingProductCard, {
            product,
            liked: "",
            "changing-favorite": unref(changingFavorites)[product.id],
            onToggleFavorite: ($event) => unref(toggleFavorite)({ ...product, is_liked: true })
          }, null, _parent));
          _push(`</li>`);
        });
        _push(`<!--]--></ul>`);
      }
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Profile/Pages/Favorite.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Favorite = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-e1d431b4"]]);
export {
  Favorite as default
};
