import { mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderList } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import AccountStatus from "./AccountStatus-Cgw1bjWq.js";
import { o as orderCode, p as persianDate, f as fulfillmentLabels, a as paymentLabels, c as count, m as money } from "./accountFormat-_X8-t7u2.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "OrderItem",
  __ssrInlineRender: true,
  props: { order: { type: Object, required: true } },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<article${ssrRenderAttrs(mergeProps({ class: "checkout-card order-card" }, _attrs))} data-v-a17a64a4><header class="order-heading" data-v-a17a64a4><div class="order-title" data-v-a17a64a4><h2 data-v-a17a64a4>`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("dashboard.orders.show", { order_id: __props.order.id })
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`سفارش ${ssrInterpolate(unref(orderCode)(__props.order))}`);
          } else {
            return [
              createTextVNode("سفارش " + toDisplayString(unref(orderCode)(__props.order)), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</h2><time${ssrRenderAttr("datetime", __props.order.created_at)} class="checkout-muted" data-v-a17a64a4>${ssrInterpolate(unref(persianDate)(__props.order.created_at))}</time></div><div class="order-badges" data-v-a17a64a4>`);
      _push(ssrRenderComponent(AccountStatus, {
        state: unref(fulfillmentLabels)[__props.order.fulfillment]
      }, null, _parent));
      if (__props.order.fulfillment !== "awaiting_payment" || __props.order.payment !== "unpaid") {
        _push(ssrRenderComponent(AccountStatus, {
          state: unref(paymentLabels)[__props.order.payment]
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div></header><div class="order-preview" data-v-a17a64a4>`);
      if (__props.order.items.length) {
        _push(`<div class="order-images" aria-hidden="true" data-v-a17a64a4><!--[-->`);
        ssrRenderList(__props.order.items.slice(0, 3), (item) => {
          _push(`<img${ssrRenderAttr("src", item.image || "/images/default/product.png")} alt="" width="42" height="42" loading="lazy" data-v-a17a64a4>`);
        });
        _push(`<!--]-->`);
        if (__props.order.items.length > 3) {
          _push(`<span data-v-a17a64a4>+${ssrInterpolate(unref(count)(__props.order.items.length - 3))}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="order-amount" data-v-a17a64a4><span class="checkout-muted" data-v-a17a64a4>مبلغ سفارش</span><strong class="checkout-amount" data-v-a17a64a4>${ssrInterpolate(unref(money)(__props.order.paying_amount))}</strong></div></div><div class="order-actions" data-v-a17a64a4>`);
      if (__props.order.can_pay) {
        _push(ssrRenderComponent(unref(Pe), {
          href: _ctx.route("paymentPage", { order_id: __props.order.id }),
          class: "checkout-btn checkout-primary"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "card",
                class: "size-4",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(` ادامهٔ پرداخت `);
            } else {
              return [
                createVNode(_sfc_main$1, {
                  name: "card",
                  class: "size-4",
                  "aria-hidden": "true"
                }),
                createTextVNode(" ادامهٔ پرداخت ")
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("dashboard.orders.show", { order_id: __props.order.id }),
        class: "checkout-btn checkout-secondary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` جزئیات سفارش `);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "chev-left",
              class: "size-3",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createTextVNode(" جزئیات سفارش "),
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
      _push(`</div></article>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Panel/OrderItem.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const OrderItem = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a17a64a4"]]);
export {
  OrderItem as default
};
