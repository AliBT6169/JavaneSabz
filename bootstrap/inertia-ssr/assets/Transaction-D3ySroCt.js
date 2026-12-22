import { mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import TransactionItem from "./TransactionItems-BtT1obPE.js";
import AccountPagination from "./AccountPagination-DM9bfgv8.js";
import { r as reference } from "./accountFormat-_X8-t7u2.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./AccountStatus-Cgw1bjWq.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "Transaction",
  __ssrInlineRender: true,
  props: {
    payments: { type: Object, required: true },
    filter: { type: String, default: "" },
    reference: { type: String, default: "" }
  },
  setup(__props) {
    const filters = [
      { value: "", label: "همه" },
      { value: "paid", label: "موفق" },
      { value: "pending", label: "در حال پیگیری" },
      { value: "failed", label: "ناموفق" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "checkout-stack" }, _attrs))}>`);
      if (__props.reference) {
        _push(`<div class="checkout-notice"><span>تراکنش ${ssrInterpolate(unref(reference)(__props.reference))}</span>`);
        _push(ssrRenderComponent(unref(Pe), {
          href: _ctx.route("dashboard", { section: "payments" }),
          class: "checkout-text-link"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`همهٔ تراکنش‌ها`);
            } else {
              return [
                createTextVNode("همهٔ تراکنش‌ها")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<nav class="account-filters" aria-label="فیلتر تراکنش‌ها"><!--[-->`);
        ssrRenderList(filters, (item) => {
          _push(ssrRenderComponent(unref(Pe), {
            key: item.value,
            href: _ctx.route("dashboard", { section: "payments", filter: item.value || void 0 }),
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
        _push(`<!--]--></nav>`);
      }
      _push(`<!--[-->`);
      ssrRenderList(__props.payments.data, (item) => {
        _push(ssrRenderComponent(TransactionItem, {
          key: item.id,
          transaction: item,
          "show-order": ""
        }, null, _parent));
      });
      _push(`<!--]-->`);
      if (!__props.payments.data.length) {
        _push(`<section class="checkout-card checkout-empty"><span class="state-icon">`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "card",
          class: "size-6",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`</span><h2>${ssrInterpolate(__props.reference ? "این تراکنش در حساب شما پیدا نشد" : __props.filter ? "تراکنشی در این وضعیت نیست" : "هنوز تراکنشی ثبت نشده است")}</h2>`);
        if (__props.filter || __props.reference) {
          _push(ssrRenderComponent(unref(Pe), {
            href: _ctx.route("dashboard", { section: "payments" }),
            class: "checkout-btn checkout-secondary"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` همهٔ تراکنش‌ها `);
              } else {
                return [
                  createTextVNode(" همهٔ تراکنش‌ها ")
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</section>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(AccountPagination, { page: __props.payments }, null, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Profile/Pages/Transaction.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
