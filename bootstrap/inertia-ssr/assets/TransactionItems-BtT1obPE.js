import { mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
import AccountStatus from "./AccountStatus-Cgw1bjWq.js";
import { r as reference, a as paymentLabels, t as transactionState, m as money } from "./accountFormat-_X8-t7u2.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "TransactionItems",
  __ssrInlineRender: true,
  props: {
    transaction: { type: Object, required: true },
    showOrder: Boolean
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<article${ssrRenderAttrs(mergeProps({ class: "checkout-card transaction-row" }, _attrs))} data-v-0db47d3f><div class="transaction-head" data-v-0db47d3f><div data-v-0db47d3f><h3 data-v-0db47d3f>تراکنش ${ssrInterpolate(unref(reference)(__props.transaction.id))}</h3><div class="checkout-muted" data-v-0db47d3f>${ssrInterpolate(__props.transaction.date)} · ${ssrInterpolate(__props.transaction.time)}</div></div>`);
      _push(ssrRenderComponent(AccountStatus, {
        state: unref(paymentLabels)[unref(transactionState)(__props.transaction)]
      }, null, _parent));
      _push(`</div><dl data-v-0db47d3f><div data-v-0db47d3f><dt data-v-0db47d3f>مبلغ تراکنش</dt><dd class="checkout-amount" data-v-0db47d3f>${ssrInterpolate(unref(money)(__props.transaction.price))}</dd></div>`);
      if (__props.transaction.gateway_reference) {
        _push(`<div data-v-0db47d3f><dt data-v-0db47d3f>شماره مرجع درگاه</dt><dd data-v-0db47d3f><bdi data-v-0db47d3f>${ssrInterpolate(__props.transaction.gateway_reference)}</bdi></dd></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</dl>`);
      if (__props.showOrder && __props.transaction.order_id) {
        _push(ssrRenderComponent(unref(Pe), {
          href: _ctx.route("dashboard.orders.show", { order_id: __props.transaction.order_id }),
          class: "checkout-text-link"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(__props.transaction.order_code != null ? "مشاهدهٔ سفارش " + unref(reference)(__props.transaction.order_code) : "مشاهدهٔ سفارش")}`);
            } else {
              return [
                createTextVNode(toDisplayString(__props.transaction.order_code != null ? "مشاهدهٔ سفارش " + unref(reference)(__props.transaction.order_code) : "مشاهدهٔ سفارش"), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</article>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Panel/TransactionItems.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const TransactionItem = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-0db47d3f"]]);
export {
  TransactionItem as default
};
