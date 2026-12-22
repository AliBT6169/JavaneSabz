import { mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrInterpolate } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import OrderItem from "./OrderItem--Ya3R1aK.js";
import AccountPagination from "./AccountPagination-DM9bfgv8.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./AccountStatus-Cgw1bjWq.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./accountFormat-_X8-t7u2.js";
const _sfc_main = {
  __name: "Order",
  __ssrInlineRender: true,
  props: {
    orders: { type: Object, required: true },
    filter: { type: String, default: "" }
  },
  setup(__props) {
    const filters = [
      { value: "", label: "همه" },
      { value: "unpaid", label: "پرداخت‌نشده" },
      { value: "active", label: "در جریان" },
      { value: "closed", label: "پایان‌یافته" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "checkout-stack" }, _attrs))}><nav class="account-filters" aria-label="فیلتر سفارش‌ها"><!--[-->`);
      ssrRenderList(filters, (item) => {
        _push(ssrRenderComponent(unref(Pe), {
          key: item.value,
          href: _ctx.route("dashboard", { section: "orders", filter: item.value || void 0 }),
          "aria-current": __props.filter === item.value ? "page" : void 0,
          class: "checkout-btn checkout-secondary",
          "preserve-scroll": ""
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(item.label)}`);
            } else {
              return [
                createTextVNode(toDisplayString(item.label), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></nav><!--[-->`);
      ssrRenderList(__props.orders.data, (order) => {
        _push(ssrRenderComponent(OrderItem, {
          key: order.id,
          order
        }, null, _parent));
      });
      _push(`<!--]-->`);
      if (!__props.orders.data.length) {
        _push(`<section class="checkout-card checkout-empty"><span class="state-icon">`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "orders",
          class: "size-6",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`</span><h2>${ssrInterpolate(__props.filter ? "سفارشی در این وضعیت نیست" : "هنوز سفارشی ثبت نکرده‌اید")}</h2>`);
        if (__props.filter) {
          _push(ssrRenderComponent(unref(Pe), {
            href: _ctx.route("dashboard", { section: "orders" }),
            class: "checkout-btn checkout-secondary"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`همهٔ سفارش‌ها`);
              } else {
                return [
                  createTextVNode("همهٔ سفارش‌ها")
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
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
        }
        _push(`</section>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(AccountPagination, { page: __props.orders }, null, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Profile/Pages/Order.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
