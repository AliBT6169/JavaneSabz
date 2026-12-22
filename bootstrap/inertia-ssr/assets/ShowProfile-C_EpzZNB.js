import { computed, mergeProps, unref, withCtx, createTextVNode, createVNode, openBlock, createBlock, toDisplayString, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import { a as useAuthStore, P as Pe } from "../ssr.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import OrderItem from "./OrderItem--Ya3R1aK.js";
import { c as count } from "./accountFormat-_X8-t7u2.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./AccountStatus-Cgw1bjWq.js";
const _sfc_main = {
  __name: "ShowProfile",
  __ssrInlineRender: true,
  props: { recentOrders: { type: Array, required: true } },
  setup(__props) {
    const auth = useAuthStore();
    const cartCount = computed(() => auth.Products.reduce((total, item) => total + Number(item.quantity), 0));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "checkout-stack" }, _attrs))} data-v-9bb85656><section class="checkout-card account-intro" data-v-9bb85656><img${ssrRenderAttr("src", unref(auth).user.image)} alt="" width="58" height="58" data-v-9bb85656><div data-v-9bb85656><h2 data-v-9bb85656>${ssrInterpolate(unref(auth).user.full_name || unref(auth).user.name)}</h2>`);
      if (unref(auth).user.cellphone) {
        _push(`<p class="checkout-muted" data-v-9bb85656><bdi data-v-9bb85656>${ssrInterpolate(unref(auth).user.cellphone)}</bdi></p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("dashboard", { section: "settings" }),
        class: "checkout-text-link"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`ویرایش اطلاعات`);
          } else {
            return [
              createTextVNode("ویرایش اطلاعات")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</section><div class="account-shortcuts" data-v-9bb85656>`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("dashboard", { section: "orders" }),
        class: "checkout-card"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "orders",
              class: "size-5",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<strong data-v-9bb85656${_scopeId}>پیگیری سفارش‌ها</strong>`);
          } else {
            return [
              createVNode(_sfc_main$1, {
                name: "orders",
                class: "size-5",
                "aria-hidden": "true"
              }),
              createVNode("strong", null, "پیگیری سفارش‌ها")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("dashboard", { section: "payments" }),
        class: "checkout-card"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "card",
              class: "size-5",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<strong data-v-9bb85656${_scopeId}>تراکنش‌ها</strong>`);
          } else {
            return [
              createVNode(_sfc_main$1, {
                name: "card",
                class: "size-5",
                "aria-hidden": "true"
              }),
              createVNode("strong", null, "تراکنش‌ها")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("cart.show"),
        class: "checkout-card"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "cart",
              class: "size-5",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<strong data-v-9bb85656${_scopeId}>سبد خرید</strong>`);
            if (cartCount.value) {
              _push2(`<small class="checkout-muted" data-v-9bb85656${_scopeId}>${ssrInterpolate(unref(count)(cartCount.value))} عدد</small>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode(_sfc_main$1, {
                name: "cart",
                class: "size-5",
                "aria-hidden": "true"
              }),
              createVNode("strong", null, "سبد خرید"),
              cartCount.value ? (openBlock(), createBlock("small", {
                key: 0,
                class: "checkout-muted"
              }, toDisplayString(unref(count)(cartCount.value)) + " عدد", 1)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><section class="checkout-stack" aria-labelledby="recent-orders-title" data-v-9bb85656><div class="checkout-section-head" data-v-9bb85656><h2 id="recent-orders-title" class="account-section-title" data-v-9bb85656>آخرین سفارش‌ها</h2>`);
      if (__props.recentOrders.length) {
        _push(ssrRenderComponent(unref(Pe), {
          href: _ctx.route("dashboard", { section: "orders" }),
          class: "checkout-text-link"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` همهٔ سفارش‌ها `);
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "chev-left",
                class: "size-3",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
            } else {
              return [
                createTextVNode(" همهٔ سفارش‌ها "),
                createVNode(_sfc_main$1, {
                  name: "chev-left",
                  class: "size-3",
                  "aria-hidden": "true"
                })
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div><!--[-->`);
      ssrRenderList(__props.recentOrders, (order) => {
        _push(ssrRenderComponent(OrderItem, {
          key: order.id,
          order
        }, null, _parent));
      });
      _push(`<!--]-->`);
      if (!__props.recentOrders.length) {
        _push(`<div class="checkout-card checkout-empty" data-v-9bb85656><p class="checkout-muted" data-v-9bb85656>هنوز سفارشی ثبت نکرده‌اید.</p>`);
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
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</section></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Profile/Pages/ShowProfile.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ShowProfile = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-9bb85656"]]);
export {
  ShowProfile as default
};
