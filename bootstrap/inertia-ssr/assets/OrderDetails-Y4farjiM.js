import { computed, ref, mergeProps, unref, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrIncludeBooleanAttr, ssrInterpolate, ssrRenderAttr, ssrRenderList, ssrRenderClass } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import AccountStatus from "./AccountStatus-Cgw1bjWq.js";
import TransactionItem from "./TransactionItems-BtT1obPE.js";
import { p as persianDate, f as fulfillmentLabels, a as paymentLabels, c as count, m as money } from "./accountFormat-_X8-t7u2.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "OrderDetails",
  __ssrInlineRender: true,
  props: {
    order: { type: Object, required: true },
    payments: { type: Array, required: true },
    address: { type: Object, default: null }
  },
  setup(__props) {
    const props = __props;
    const steps = ["پرداخت", "تأیید و آماده‌سازی", "ارسال", "تحویل"];
    const progress = computed(() => ({
      awaiting_payment: 0,
      confirmed_payment: 1,
      preparing: 1,
      shipped: 3,
      delivered: 4
    })[props.order.fulfillment]);
    const delivery = computed(() => ({ pishtaz: "پست پیشتاز", tipax: "تیپاکس" })[props.order.delivery_methode]);
    const action = ref("");
    const busy = ref(false);
    const refreshing = ref(false);
    const formError = ref("");
    const feedback = ref("");
    const cardNumber = ref("");
    const reason = ref("");
    ref(null);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "checkout-stack" }, _attrs))} data-v-c9cf4c39>`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("dashboard", { section: "orders" }),
        class: "checkout-text-link account-back"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "chev-right",
              class: "size-3",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(` همهٔ سفارش‌ها `);
          } else {
            return [
              createVNode(_sfc_main$1, {
                name: "chev-right",
                class: "size-3",
                "aria-hidden": "true"
              }),
              createTextVNode(" همهٔ سفارش‌ها ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<section class="checkout-card" aria-labelledby="tracking-title" data-v-c9cf4c39><div class="checkout-section-head" data-v-c9cf4c39><h2 id="tracking-title" data-v-c9cf4c39>وضعیت سفارش</h2><button type="button" class="checkout-text-link"${ssrIncludeBooleanAttr(refreshing.value || busy.value) ? " disabled" : ""} data-v-c9cf4c39>${ssrInterpolate(refreshing.value ? "در حال بررسی…" : "به‌روزرسانی وضعیت")}</button></div><time${ssrRenderAttr("datetime", __props.order.created_at)} class="checkout-muted" data-v-c9cf4c39>ثبت سفارش در ${ssrInterpolate(unref(persianDate)(__props.order.created_at))}</time><div class="order-detail-badges" data-v-c9cf4c39>`);
      _push(ssrRenderComponent(AccountStatus, {
        state: unref(fulfillmentLabels)[__props.order.fulfillment]
      }, null, _parent));
      _push(ssrRenderComponent(AccountStatus, {
        state: unref(paymentLabels)[__props.order.payment]
      }, null, _parent));
      _push(`</div>`);
      if (progress.value != null) {
        _push(`<ol class="order-steps" aria-label="مراحل پیگیری سفارش" data-v-c9cf4c39><!--[-->`);
        ssrRenderList(steps, (label, index) => {
          _push(`<li class="${ssrRenderClass({ "step-done": index < progress.value })}"${ssrRenderAttr("aria-current", progress.value === index ? "step" : void 0)} data-v-c9cf4c39><span class="step-indicator" aria-hidden="true" data-v-c9cf4c39>`);
          if (index < progress.value) {
            _push(ssrRenderComponent(_sfc_main$1, {
              name: "check",
              class: "size-4"
            }, null, _parent));
          } else {
            _push(`<span data-v-c9cf4c39>${ssrInterpolate(unref(count)(index + 1))}</span>`);
          }
          _push(`</span><span data-v-c9cf4c39>${ssrInterpolate(label)}</span>`);
          if (index < progress.value) {
            _push(`<span class="sr-only" data-v-c9cf4c39>انجام شده</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</li>`);
        });
        _push(`<!--]--></ol>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.order.delivered_at) {
        _push(`<p class="checkout-muted mt-2" data-v-c9cf4c39>تاریخ تحویل ${ssrInterpolate(unref(persianDate)(__props.order.delivered_at))}</p>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.order.return_requested_at && __props.order.fulfillment !== "returned") {
        _push(`<p class="checkout-muted mt-2" data-v-c9cf4c39>درخواست مرجوعی ثبت شده است.</p>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.order.refund_reference) {
        _push(`<p class="checkout-muted mt-2" data-v-c9cf4c39>شماره مرجع بازپرداخت <bdi data-v-c9cf4c39>${ssrInterpolate(__props.order.refund_reference)}</bdi></p>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.order.payment === "review") {
        _push(`<p class="checkout-muted mt-2" data-v-c9cf4c39>تا مشخص شدن وضعیت تراکنش، برای این سفارش دوباره پرداخت نکنید.</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</section><div class="checkout-grid" data-v-c9cf4c39><div class="checkout-stack" data-v-c9cf4c39><section class="checkout-card" aria-labelledby="ordered-items-title" data-v-c9cf4c39><h2 id="ordered-items-title" data-v-c9cf4c39>اقلام سفارش</h2><ul class="ordered-items" data-v-c9cf4c39><!--[-->`);
      ssrRenderList(__props.order.items, (item) => {
        _push(`<li data-v-c9cf4c39><img${ssrRenderAttr("src", item.image || "/images/default/product.png")} alt="" width="50" height="50" loading="lazy" data-v-c9cf4c39><div data-v-c9cf4c39><strong data-v-c9cf4c39>${ssrInterpolate(item.name)}</strong><span class="checkout-muted" data-v-c9cf4c39>${ssrInterpolate(item.value ? item.value + " · " : "")}${ssrInterpolate(unref(count)(item.quantity))} عدد</span></div><span class="checkout-amount" data-v-c9cf4c39>${ssrInterpolate(unref(money)(item.price))}</span></li>`);
      });
      _push(`<!--]--></ul></section>`);
      if (__props.address || delivery.value) {
        _push(`<section class="checkout-card" aria-labelledby="ordered-shipping-title" data-v-c9cf4c39><h2 id="ordered-shipping-title" data-v-c9cf4c39>ارسال و تحویل</h2>`);
        if (__props.address) {
          _push(`<address class="checkout-address" data-v-c9cf4c39><strong data-v-c9cf4c39>${ssrInterpolate(__props.address.province)}، ${ssrInterpolate(__props.address.city)}</strong><span data-v-c9cf4c39>${ssrInterpolate(__props.address.address)}</span><span class="checkout-muted" data-v-c9cf4c39>کد پستی <bdi data-v-c9cf4c39>${ssrInterpolate(__props.address.postcode)}</bdi></span></address>`);
        } else {
          _push(`<!---->`);
        }
        if (delivery.value) {
          _push(`<p class="checkout-muted" data-v-c9cf4c39>روش ارسال <strong data-v-c9cf4c39>${ssrInterpolate(delivery.value)}</strong></p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</section>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><section class="checkout-card checkout-summary" aria-labelledby="order-totals-title" data-v-c9cf4c39><h2 id="order-totals-title" data-v-c9cf4c39>مبلغ سفارش</h2><dl class="checkout-totals" data-v-c9cf4c39><div data-v-c9cf4c39><dt data-v-c9cf4c39>جمع کالاها</dt><dd class="checkout-amount" data-v-c9cf4c39>${ssrInterpolate(unref(money)(__props.order.price))}</dd></div><div data-v-c9cf4c39><dt data-v-c9cf4c39>ارسال</dt><dd class="checkout-amount" data-v-c9cf4c39>${ssrInterpolate(unref(money)(__props.order.delivery_amount))}</dd></div><div data-v-c9cf4c39><dt data-v-c9cf4c39>مالیات</dt><dd class="checkout-amount" data-v-c9cf4c39>${ssrInterpolate(unref(money)(__props.order.VAT))}</dd></div>`);
      if (__props.order.coupon_amount > 0) {
        _push(`<div data-v-c9cf4c39><dt data-v-c9cf4c39>تخفیف</dt><dd class="checkout-amount" data-v-c9cf4c39>${ssrInterpolate(unref(money)(__props.order.coupon_amount))}</dd></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="checkout-total" data-v-c9cf4c39><dt data-v-c9cf4c39>مبلغ نهایی</dt><dd class="checkout-amount" data-v-c9cf4c39>${ssrInterpolate(unref(money)(__props.order.paying_amount))}</dd></div>`);
      if (__props.order.refund_amount != null) {
        _push(`<div data-v-c9cf4c39><dt data-v-c9cf4c39>مبلغ بازپرداخت</dt><dd class="checkout-amount" data-v-c9cf4c39>${ssrInterpolate(unref(money)(__props.order.refund_amount))}</dd></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</dl>`);
      if (__props.order.can_pay) {
        _push(`<div class="checkout-action" data-v-c9cf4c39><div class="checkout-action-value" data-v-c9cf4c39><span data-v-c9cf4c39>مبلغ قابل پرداخت</span><strong class="checkout-amount" data-v-c9cf4c39>${ssrInterpolate(unref(money)(__props.order.paying_amount))}</strong></div>`);
        _push(ssrRenderComponent(unref(Pe), {
          href: _ctx.route("paymentPage", { order_id: __props.order.id }),
          class: "checkout-btn checkout-primary"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "card",
                class: "size-5",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(` ادامهٔ پرداخت `);
            } else {
              return [
                createVNode(_sfc_main$1, {
                  name: "card",
                  class: "size-5",
                  "aria-hidden": "true"
                }),
                createTextVNode(" ادامهٔ پرداخت ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</section></div><section class="checkout-stack" aria-labelledby="order-payment-history" data-v-c9cf4c39><h2 id="order-payment-history" class="account-section-title" data-v-c9cf4c39>سوابق پرداخت این سفارش</h2><!--[-->`);
      ssrRenderList(__props.payments, (item) => {
        _push(ssrRenderComponent(TransactionItem, {
          key: item.id,
          transaction: item
        }, null, _parent));
      });
      _push(`<!--]-->`);
      if (!__props.payments.length) {
        _push(`<p class="checkout-card checkout-muted" data-v-c9cf4c39>برای این سفارش هنوز تراکنشی ثبت نشده است.</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</section>`);
      if (__props.order.can_cancel || __props.order.can_return || feedback.value) {
        _push(`<section class="checkout-card" aria-labelledby="order-support-title" data-v-c9cf4c39><h2 id="order-support-title" data-v-c9cf4c39>درخواست‌های سفارش</h2>`);
        if (feedback.value) {
          _push(`<p role="status" class="checkout-muted mt-2" data-v-c9cf4c39>${ssrInterpolate(feedback.value)}</p>`);
        } else {
          _push(`<!---->`);
        }
        if (!action.value && __props.order.can_cancel) {
          _push(`<button type="button" class="checkout-text-link" data-v-c9cf4c39>لغو سفارش</button>`);
        } else {
          _push(`<!---->`);
        }
        if (!action.value && __props.order.can_return) {
          _push(`<button type="button" class="checkout-text-link" data-v-c9cf4c39>درخواست مرجوعی</button>`);
        } else {
          _push(`<!---->`);
        }
        if (action.value) {
          _push(`<form class="checkout-form" data-v-c9cf4c39><h3 tabindex="-1" class="font-bold" data-v-c9cf4c39>${ssrInterpolate(action.value === "cancel" ? "تأیید لغو سفارش" : "درخواست مرجوعی")}</h3><fieldset${ssrIncludeBooleanAttr(busy.value) ? " disabled" : ""} data-v-c9cf4c39>`);
          if (action.value === "cancel") {
            _push(`<!--[--><p class="checkout-muted" data-v-c9cf4c39>${ssrInterpolate(__props.order.payment_status ? "برای پیگیری بازپرداخت، شمارهٔ کارت را وارد کنید." : "پس از لغو، سفارش قابل پرداخت نخواهد بود.")}</p>`);
            if (__props.order.payment_status) {
              _push(`<label data-v-c9cf4c39>شمارهٔ کارت برای بازپرداخت <input${ssrRenderAttr("value", cardNumber.value)} type="text" inputmode="numeric" dir="ltr" autocomplete="off" required maxlength="19" pattern="[0-9۰-۹٠-٩]{4}(?: |-)?[0-9۰-۹٠-٩]{4}(?: |-)?[0-9۰-۹٠-٩]{4}(?: |-)?[0-9۰-۹٠-٩]{4}" data-v-c9cf4c39></label>`);
            } else {
              _push(`<!---->`);
            }
            _push(`<!--]-->`);
          } else {
            _push(`<label data-v-c9cf4c39>دلیل مرجوعی <textarea required rows="3" maxlength="300" data-v-c9cf4c39>${ssrInterpolate(reason.value)}</textarea></label>`);
          }
          _push(`</fieldset>`);
          if (formError.value) {
            _push(`<p class="checkout-error" role="alert" data-v-c9cf4c39>${ssrInterpolate(formError.value)}</p>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="flex flex-wrap gap-2" data-v-c9cf4c39><button class="checkout-btn checkout-secondary account-danger" type="submit"${ssrIncludeBooleanAttr(busy.value) ? " disabled" : ""} data-v-c9cf4c39>${ssrInterpolate(busy.value ? "در حال ثبت…" : action.value === "cancel" ? "تأیید لغو" : "ثبت درخواست")}</button><button class="checkout-btn checkout-secondary" type="button"${ssrIncludeBooleanAttr(busy.value) ? " disabled" : ""} data-v-c9cf4c39>انصراف</button></div></form>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</section>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Profile/Pages/OrderDetails.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const OrderDetails = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c9cf4c39"]]);
export {
  OrderDetails as default
};
