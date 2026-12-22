import { computed, mergeProps, withCtx, unref, createTextVNode, createVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
import _sfc_main$1 from "./CheckoutLayout-nJ63tUmz.js";
import _sfc_main$2 from "./svg-component-D8Gz7d17.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./DarkLight-D4LHBIHJ.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
const _sfc_main = {
  __name: "PaymentResult",
  __ssrInlineRender: true,
  props: { status: Number, reference: Number },
  setup(__props) {
    const props = __props;
    const number = new Intl.NumberFormat("fa-IR");
    const result = computed(() => {
      switch (props.status) {
        case 2:
          return { title: "پرداخت موفق بود", icon: "check", message: "پرداخت ثبت شد. می‌توانید وضعیت سفارش را در حساب کاربری پیگیری کنید." };
        case 3:
          return { title: "پرداخت در حال بررسی است", icon: "info", message: "لطفاً تا مشخص شدن وضعیت تراکنش، دوباره پرداخت نکنید." };
        case 1:
          return { title: "وضعیت پرداخت هنوز نهایی نشده", icon: "info", message: "برای پیگیری، شمارهٔ زیر را به پشتیبانی اعلام کنید." };
        default:
          return { title: "پرداخت تأیید نشد", icon: "info", message: "وضعیت سفارش را از بخش سفارش‌های من بررسی کنید." };
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, mergeProps({
        title: "نتیجه پرداخت",
        step: 3
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<section class="checkout-card checkout-empty payment-result" aria-labelledby="result-heading" data-v-6e07736d${_scopeId}><span class="state-icon" data-v-6e07736d${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              name: result.value.icon,
              class: "size-6",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`</span><h2 id="result-heading" data-v-6e07736d${_scopeId}>${ssrInterpolate(result.value.title)}</h2><p class="checkout-muted" data-v-6e07736d${_scopeId}>${ssrInterpolate(result.value.message)}</p><p class="checkout-muted" data-v-6e07736d${_scopeId}>شمارهٔ پیگیری داخلی <strong data-v-6e07736d${_scopeId}>${ssrInterpolate(unref(number).format(__props.reference))}</strong></p>`);
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("dashboard", { section: "orders" }),
              class: "checkout-btn checkout-primary"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`سفارش‌های من`);
                } else {
                  return [
                    createTextVNode("سفارش‌های من")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("dashboard", { section: "payments", reference: __props.reference }),
              class: "checkout-text-link"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`جزئیات تراکنش`);
                } else {
                  return [
                    createTextVNode("جزئیات تراکنش")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("products.showAll"),
              class: "checkout-text-link"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`بازگشت به فروشگاه`);
                } else {
                  return [
                    createTextVNode("بازگشت به فروشگاه")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</section>`);
          } else {
            return [
              createVNode("section", {
                class: "checkout-card checkout-empty payment-result",
                "aria-labelledby": "result-heading"
              }, [
                createVNode("span", { class: "state-icon" }, [
                  createVNode(_sfc_main$2, {
                    name: result.value.icon,
                    class: "size-6",
                    "aria-hidden": "true"
                  }, null, 8, ["name"])
                ]),
                createVNode("h2", { id: "result-heading" }, toDisplayString(result.value.title), 1),
                createVNode("p", { class: "checkout-muted" }, toDisplayString(result.value.message), 1),
                createVNode("p", { class: "checkout-muted" }, [
                  createTextVNode("شمارهٔ پیگیری داخلی "),
                  createVNode("strong", null, toDisplayString(unref(number).format(__props.reference)), 1)
                ]),
                createVNode(unref(Pe), {
                  href: _ctx.route("dashboard", { section: "orders" }),
                  class: "checkout-btn checkout-primary"
                }, {
                  default: withCtx(() => [
                    createTextVNode("سفارش‌های من")
                  ]),
                  _: 1
                }, 8, ["href"]),
                createVNode(unref(Pe), {
                  href: _ctx.route("dashboard", { section: "payments", reference: __props.reference }),
                  class: "checkout-text-link"
                }, {
                  default: withCtx(() => [
                    createTextVNode("جزئیات تراکنش")
                  ]),
                  _: 1
                }, 8, ["href"]),
                createVNode(unref(Pe), {
                  href: _ctx.route("products.showAll"),
                  class: "checkout-text-link"
                }, {
                  default: withCtx(() => [
                    createTextVNode("بازگشت به فروشگاه")
                  ]),
                  _: 1
                }, 8, ["href"])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/PaymentResult.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const PaymentResult = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-6e07736d"]]);
export {
  PaymentResult as default
};
