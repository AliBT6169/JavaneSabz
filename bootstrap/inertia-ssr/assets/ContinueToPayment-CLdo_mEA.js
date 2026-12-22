import { ref, computed, watch, mergeProps, withCtx, unref, createTextVNode, openBlock, createBlock, createVNode, toDisplayString, createCommentVNode, Fragment, renderList, withModifiers, withDirectives, vModelText, vModelRadio, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseEqual } from "vue/server-renderer";
import axios from "axios";
import { a as useAuthStore, P as Pe, e as errorMessage } from "../ssr.js";
import _sfc_main$1 from "./CheckoutLayout-nJ63tUmz.js";
import _sfc_main$2 from "./svg-component-D8Gz7d17.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import { router } from "@inertiajs/core";
import "node:http";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "./DarkLight-D4LHBIHJ.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
const _sfc_main = {
  __name: "ContinueToPayment",
  __ssrInlineRender: true,
  props: {
    order: { type: Object, required: true },
    orderCode: { type: [Number, String], required: true },
    shippingAddress: { type: Object, default: null },
    allowCoupon: Boolean,
    unavailable: { type: String, default: null },
    pendingGateway: { type: String, default: null },
    torobPayAvailable: Boolean
  },
  setup(__props) {
    const props = __props;
    const auth = useAuthStore();
    const number = new Intl.NumberFormat("fa-IR");
    const order = ref(props.order);
    const coupon = ref("");
    const couponBusy = ref(false);
    const couponApplied = ref(false);
    const couponError = ref("");
    const paying = ref(false);
    const paymentError = ref("");
    const paymentMethod = ref(props.pendingGateway === "torobpay" ? "torobpay" : "zibal");
    const canPay = computed(() => !props.pendingGateway || props.pendingGateway === paymentMethod.value);
    const canUseCoupon = computed(() => props.allowCoupon && !couponApplied.value);
    watch([() => props.torobPayAvailable, () => props.pendingGateway], ([available, gateway]) => {
      if (gateway || !available) paymentMethod.value = gateway || "zibal";
    });
    watch(() => props.order, (value) => {
      order.value = value;
      coupon.value = "";
      couponApplied.value = false;
      couponError.value = "";
      paymentError.value = "";
    });
    function money(value) {
      return number.format(value) + " تومان";
    }
    async function applyCoupon() {
      var _a;
      if (couponBusy.value || paying.value || !canUseCoupon.value) return;
      couponBusy.value = true;
      couponError.value = "";
      try {
        const { data } = await axios.post(route("CouponChecker"), { id: order.value.id, coupon_code: coupon.value.trim() });
        const updatedOrder = data.find((item) => item.id === order.value.id);
        if (!updatedOrder) {
          couponError.value = "مبلغ سفارش دریافت نشد. صفحه را دوباره بارگیری کنید.";
          return;
        }
        auth.Orders = data;
        order.value = updatedOrder;
        couponApplied.value = true;
        router.reload({ only: ["torobPayAvailable", "pendingGateway"], onFinish: () => {
          couponBusy.value = false;
        } });
      } catch (problem) {
        couponError.value = ((_a = problem.response) == null ? void 0 : _a.status) === 404 ? "این کد تخفیف برای سفارش شما در دسترس نیست." : errorMessage(problem);
      } finally {
        if (!couponApplied.value) couponBusy.value = false;
      }
    }
    async function pay() {
      if (paying.value || couponBusy.value || props.unavailable || !canPay.value) return;
      paying.value = true;
      paymentError.value = "";
      try {
        const gatewayRoute = paymentMethod.value === "torobpay" ? "pay.torobpay.start" : "ZibalPayPage";
        const { data } = await axios.post(route(gatewayRoute, { order_id: order.value.id }));
        window.location.assign(data.url);
      } catch (problem) {
        paymentError.value = errorMessage(problem);
        paying.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, mergeProps({
        title: "بازبینی و پرداخت",
        step: 2,
        "has-action": !__props.unavailable
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (__props.unavailable) {
              _push2(`<p class="checkout-notice mb-3" data-v-6f534259${_scopeId}><span data-v-6f534259${_scopeId}>${ssrInterpolate(__props.unavailable)}</span>`);
              _push2(ssrRenderComponent(unref(Pe), {
                href: _ctx.route("dashboard.orders.show", { order_id: order.value.id }),
                class: "checkout-text-link"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`پیگیری این سفارش`);
                  } else {
                    return [
                      createTextVNode("پیگیری این سفارش")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="checkout-grid" data-v-6f534259${_scopeId}><div class="checkout-stack" data-v-6f534259${_scopeId}><section class="checkout-card" aria-labelledby="order-items-heading" data-v-6f534259${_scopeId}><div class="checkout-section-head" data-v-6f534259${_scopeId}><h2 id="order-items-heading" data-v-6f534259${_scopeId}>اقلام سفارش</h2><span class="checkout-muted" data-v-6f534259${_scopeId}>سفارش ${ssrInterpolate(unref(number).format(__props.orderCode))}</span></div><ul class="review-items" data-v-6f534259${_scopeId}><!--[-->`);
            ssrRenderList(order.value.items, (item) => {
              _push2(`<li data-v-6f534259${_scopeId}><img${ssrRenderAttr("src", item.image || "/images/default/product.png")} alt="" width="50" height="50" loading="lazy" data-v-6f534259${_scopeId}><div data-v-6f534259${_scopeId}><strong data-v-6f534259${_scopeId}>${ssrInterpolate(item.name)}</strong><span class="checkout-muted" data-v-6f534259${_scopeId}>${ssrInterpolate(item.value ? item.value + " · " : "")}${ssrInterpolate(unref(number).format(item.quantity))} عدد</span></div><span class="checkout-amount" data-v-6f534259${_scopeId}>${ssrInterpolate(money(item.price))}</span></li>`);
            });
            _push2(`<!--]--></ul></section>`);
            if (__props.shippingAddress) {
              _push2(`<section class="checkout-card" aria-labelledby="delivery-heading" data-v-6f534259${_scopeId}><h2 id="delivery-heading" data-v-6f534259${_scopeId}>نشانی تحویل</h2><address class="checkout-address" data-v-6f534259${_scopeId}><strong data-v-6f534259${_scopeId}>${ssrInterpolate(__props.shippingAddress.province)}، ${ssrInterpolate(__props.shippingAddress.city)}</strong><span data-v-6f534259${_scopeId}>${ssrInterpolate(__props.shippingAddress.address)}</span><span class="checkout-muted" data-v-6f534259${_scopeId}>کد پستی <bdi data-v-6f534259${_scopeId}>${ssrInterpolate(__props.shippingAddress.postcode)}</bdi></span></address></section>`);
            } else {
              _push2(`<!---->`);
            }
            if (canUseCoupon.value || couponApplied.value) {
              _push2(`<section class="checkout-card" aria-labelledby="coupon-heading" data-v-6f534259${_scopeId}><h2 id="coupon-heading" data-v-6f534259${_scopeId}>کد تخفیف</h2>`);
              if (couponApplied.value) {
                _push2(`<p role="status" class="checkout-muted mt-2" data-v-6f534259${_scopeId}>کد تخفیف اعمال شد و مبلغ سفارش به‌روز شد.</p>`);
              } else {
                _push2(`<form class="checkout-form" data-v-6f534259${_scopeId}><label for="checkout-coupon" class="sr-only" data-v-6f534259${_scopeId}>کد تخفیف</label><div class="coupon-entry" data-v-6f534259${_scopeId}><input id="checkout-coupon"${ssrRenderAttr("value", coupon.value)} type="text" dir="ltr" spellcheck="false" placeholder="کد تخفیف" required minlength="5" maxlength="15"${ssrIncludeBooleanAttr(couponBusy.value || paying.value) ? " disabled" : ""} data-v-6f534259${_scopeId}><button type="submit" class="checkout-btn checkout-secondary"${ssrIncludeBooleanAttr(couponBusy.value || paying.value || coupon.value.trim().length < 5) ? " disabled" : ""} data-v-6f534259${_scopeId}>${ssrInterpolate(couponBusy.value ? "در حال بررسی…" : "اعمال کد")}</button></div>`);
                if (couponError.value) {
                  _push2(`<p class="checkout-error" role="alert" data-v-6f534259${_scopeId}>${ssrInterpolate(couponError.value)}</p>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</form>`);
              }
              _push2(`</section>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><aside class="checkout-card checkout-summary" aria-labelledby="payment-summary-heading" data-v-6f534259${_scopeId}><h2 id="payment-summary-heading" data-v-6f534259${_scopeId}>خلاصهٔ پرداخت</h2><dl class="checkout-totals" aria-live="polite" data-v-6f534259${_scopeId}><div data-v-6f534259${_scopeId}><dt data-v-6f534259${_scopeId}>جمع کالاها</dt><dd class="checkout-amount" data-v-6f534259${_scopeId}>${ssrInterpolate(money(order.value.price))}</dd></div><div data-v-6f534259${_scopeId}><dt data-v-6f534259${_scopeId}>هزینهٔ ارسال</dt><dd class="checkout-amount" data-v-6f534259${_scopeId}>${ssrInterpolate(money(order.value.delivery_amount))}</dd></div><div data-v-6f534259${_scopeId}><dt data-v-6f534259${_scopeId}>مالیات</dt><dd class="checkout-amount" data-v-6f534259${_scopeId}>${ssrInterpolate(money(order.value.VAT))}</dd></div>`);
            if (order.value.coupon_amount > 0) {
              _push2(`<div data-v-6f534259${_scopeId}><dt data-v-6f534259${_scopeId}>تخفیف</dt><dd class="checkout-amount" data-v-6f534259${_scopeId}>${ssrInterpolate(money(order.value.coupon_amount))}</dd></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="checkout-total" data-v-6f534259${_scopeId}><dt data-v-6f534259${_scopeId}>مبلغ قابل پرداخت</dt><dd class="checkout-amount" data-v-6f534259${_scopeId}>${ssrInterpolate(money(order.value.paying_amount))}</dd></div></dl>`);
            if (!__props.unavailable) {
              _push2(`<!--[-->`);
              if (__props.pendingGateway === "torobpay") {
                _push2(`<p class="checkout-muted mt-2" data-v-6f534259${_scopeId}>پرداخت اقساطی این سفارش در جریان است.</p>`);
              } else if (__props.torobPayAvailable) {
                _push2(`<fieldset class="payment-methods"${ssrIncludeBooleanAttr(paying.value || couponBusy.value) ? " disabled" : ""} data-v-6f534259${_scopeId}><legend data-v-6f534259${_scopeId}>روش پرداخت</legend><label data-v-6f534259${_scopeId}><input${ssrIncludeBooleanAttr(ssrLooseEqual(paymentMethod.value, "zibal")) ? " checked" : ""} type="radio" name="payment-method" value="zibal" data-v-6f534259${_scopeId}> پرداخت آنلاین با زیبال </label><label data-v-6f534259${_scopeId}><input${ssrIncludeBooleanAttr(ssrLooseEqual(paymentMethod.value, "torobpay")) ? " checked" : ""} type="radio" name="payment-method" value="torobpay" data-v-6f534259${_scopeId}> خرید اقساطی با ترب‌پی </label></fieldset>`);
              } else {
                _push2(`<p class="checkout-muted mt-2" data-v-6f534259${_scopeId}>برای پرداخت به درگاه زیبال منتقل می‌شوید.</p>`);
              }
              _push2(`<div class="checkout-action" data-v-6f534259${_scopeId}><div class="checkout-action-value" data-v-6f534259${_scopeId}><span data-v-6f534259${_scopeId}>مبلغ قابل پرداخت</span><strong class="checkout-amount" data-v-6f534259${_scopeId}>${ssrInterpolate(money(order.value.paying_amount))}</strong></div><button type="button" class="checkout-btn checkout-primary"${ssrIncludeBooleanAttr(paying.value || couponBusy.value || !canPay.value) ? " disabled" : ""} data-v-6f534259${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$2, {
                name: paying.value ? "spinner" : "card",
                class: "size-5",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(paying.value ? "در حال اتصال…" : paymentMethod.value === "torobpay" ? "ادامه با ترب‌پی" : "پرداخت آنلاین")}</button>`);
              if (paymentError.value) {
                _push2(`<p class="checkout-error payment-error" role="alert" data-v-6f534259${_scopeId}>${ssrInterpolate(paymentError.value)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><!--]-->`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</aside></div>`);
          } else {
            return [
              __props.unavailable ? (openBlock(), createBlock("p", {
                key: 0,
                class: "checkout-notice mb-3"
              }, [
                createVNode("span", null, toDisplayString(__props.unavailable), 1),
                createVNode(unref(Pe), {
                  href: _ctx.route("dashboard.orders.show", { order_id: order.value.id }),
                  class: "checkout-text-link"
                }, {
                  default: withCtx(() => [
                    createTextVNode("پیگیری این سفارش")
                  ]),
                  _: 1
                }, 8, ["href"])
              ])) : createCommentVNode("", true),
              createVNode("div", { class: "checkout-grid" }, [
                createVNode("div", { class: "checkout-stack" }, [
                  createVNode("section", {
                    class: "checkout-card",
                    "aria-labelledby": "order-items-heading"
                  }, [
                    createVNode("div", { class: "checkout-section-head" }, [
                      createVNode("h2", { id: "order-items-heading" }, "اقلام سفارش"),
                      createVNode("span", { class: "checkout-muted" }, "سفارش " + toDisplayString(unref(number).format(__props.orderCode)), 1)
                    ]),
                    createVNode("ul", { class: "review-items" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(order.value.items, (item) => {
                        return openBlock(), createBlock("li", {
                          key: item.id
                        }, [
                          createVNode("img", {
                            src: item.image || "/images/default/product.png",
                            alt: "",
                            width: "50",
                            height: "50",
                            loading: "lazy"
                          }, null, 8, ["src"]),
                          createVNode("div", null, [
                            createVNode("strong", null, toDisplayString(item.name), 1),
                            createVNode("span", { class: "checkout-muted" }, toDisplayString(item.value ? item.value + " · " : "") + toDisplayString(unref(number).format(item.quantity)) + " عدد", 1)
                          ]),
                          createVNode("span", { class: "checkout-amount" }, toDisplayString(money(item.price)), 1)
                        ]);
                      }), 128))
                    ])
                  ]),
                  __props.shippingAddress ? (openBlock(), createBlock("section", {
                    key: 0,
                    class: "checkout-card",
                    "aria-labelledby": "delivery-heading"
                  }, [
                    createVNode("h2", { id: "delivery-heading" }, "نشانی تحویل"),
                    createVNode("address", { class: "checkout-address" }, [
                      createVNode("strong", null, toDisplayString(__props.shippingAddress.province) + "، " + toDisplayString(__props.shippingAddress.city), 1),
                      createVNode("span", null, toDisplayString(__props.shippingAddress.address), 1),
                      createVNode("span", { class: "checkout-muted" }, [
                        createTextVNode("کد پستی "),
                        createVNode("bdi", null, toDisplayString(__props.shippingAddress.postcode), 1)
                      ])
                    ])
                  ])) : createCommentVNode("", true),
                  canUseCoupon.value || couponApplied.value ? (openBlock(), createBlock("section", {
                    key: 1,
                    class: "checkout-card",
                    "aria-labelledby": "coupon-heading"
                  }, [
                    createVNode("h2", { id: "coupon-heading" }, "کد تخفیف"),
                    couponApplied.value ? (openBlock(), createBlock("p", {
                      key: 0,
                      role: "status",
                      class: "checkout-muted mt-2"
                    }, "کد تخفیف اعمال شد و مبلغ سفارش به‌روز شد.")) : (openBlock(), createBlock("form", {
                      key: 1,
                      class: "checkout-form",
                      onSubmit: withModifiers(applyCoupon, ["prevent"])
                    }, [
                      createVNode("label", {
                        for: "checkout-coupon",
                        class: "sr-only"
                      }, "کد تخفیف"),
                      createVNode("div", { class: "coupon-entry" }, [
                        withDirectives(createVNode("input", {
                          id: "checkout-coupon",
                          "onUpdate:modelValue": ($event) => coupon.value = $event,
                          type: "text",
                          dir: "ltr",
                          spellcheck: "false",
                          placeholder: "کد تخفیف",
                          required: "",
                          minlength: "5",
                          maxlength: "15",
                          disabled: couponBusy.value || paying.value
                        }, null, 8, ["onUpdate:modelValue", "disabled"]), [
                          [vModelText, coupon.value]
                        ]),
                        createVNode("button", {
                          type: "submit",
                          class: "checkout-btn checkout-secondary",
                          disabled: couponBusy.value || paying.value || coupon.value.trim().length < 5
                        }, toDisplayString(couponBusy.value ? "در حال بررسی…" : "اعمال کد"), 9, ["disabled"])
                      ]),
                      couponError.value ? (openBlock(), createBlock("p", {
                        key: 0,
                        class: "checkout-error",
                        role: "alert"
                      }, toDisplayString(couponError.value), 1)) : createCommentVNode("", true)
                    ], 32))
                  ])) : createCommentVNode("", true)
                ]),
                createVNode("aside", {
                  class: "checkout-card checkout-summary",
                  "aria-labelledby": "payment-summary-heading"
                }, [
                  createVNode("h2", { id: "payment-summary-heading" }, "خلاصهٔ پرداخت"),
                  createVNode("dl", {
                    class: "checkout-totals",
                    "aria-live": "polite"
                  }, [
                    createVNode("div", null, [
                      createVNode("dt", null, "جمع کالاها"),
                      createVNode("dd", { class: "checkout-amount" }, toDisplayString(money(order.value.price)), 1)
                    ]),
                    createVNode("div", null, [
                      createVNode("dt", null, "هزینهٔ ارسال"),
                      createVNode("dd", { class: "checkout-amount" }, toDisplayString(money(order.value.delivery_amount)), 1)
                    ]),
                    createVNode("div", null, [
                      createVNode("dt", null, "مالیات"),
                      createVNode("dd", { class: "checkout-amount" }, toDisplayString(money(order.value.VAT)), 1)
                    ]),
                    order.value.coupon_amount > 0 ? (openBlock(), createBlock("div", { key: 0 }, [
                      createVNode("dt", null, "تخفیف"),
                      createVNode("dd", { class: "checkout-amount" }, toDisplayString(money(order.value.coupon_amount)), 1)
                    ])) : createCommentVNode("", true),
                    createVNode("div", { class: "checkout-total" }, [
                      createVNode("dt", null, "مبلغ قابل پرداخت"),
                      createVNode("dd", { class: "checkout-amount" }, toDisplayString(money(order.value.paying_amount)), 1)
                    ])
                  ]),
                  !__props.unavailable ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                    __props.pendingGateway === "torobpay" ? (openBlock(), createBlock("p", {
                      key: 0,
                      class: "checkout-muted mt-2"
                    }, "پرداخت اقساطی این سفارش در جریان است.")) : __props.torobPayAvailable ? (openBlock(), createBlock("fieldset", {
                      key: 1,
                      class: "payment-methods",
                      disabled: paying.value || couponBusy.value
                    }, [
                      createVNode("legend", null, "روش پرداخت"),
                      createVNode("label", null, [
                        withDirectives(createVNode("input", {
                          "onUpdate:modelValue": ($event) => paymentMethod.value = $event,
                          type: "radio",
                          name: "payment-method",
                          value: "zibal"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelRadio, paymentMethod.value]
                        ]),
                        createTextVNode(" پرداخت آنلاین با زیبال ")
                      ]),
                      createVNode("label", null, [
                        withDirectives(createVNode("input", {
                          "onUpdate:modelValue": ($event) => paymentMethod.value = $event,
                          type: "radio",
                          name: "payment-method",
                          value: "torobpay"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelRadio, paymentMethod.value]
                        ]),
                        createTextVNode(" خرید اقساطی با ترب‌پی ")
                      ])
                    ], 8, ["disabled"])) : (openBlock(), createBlock("p", {
                      key: 2,
                      class: "checkout-muted mt-2"
                    }, "برای پرداخت به درگاه زیبال منتقل می‌شوید.")),
                    createVNode("div", { class: "checkout-action" }, [
                      createVNode("div", { class: "checkout-action-value" }, [
                        createVNode("span", null, "مبلغ قابل پرداخت"),
                        createVNode("strong", { class: "checkout-amount" }, toDisplayString(money(order.value.paying_amount)), 1)
                      ]),
                      createVNode("button", {
                        type: "button",
                        class: "checkout-btn checkout-primary",
                        disabled: paying.value || couponBusy.value || !canPay.value,
                        onClick: pay
                      }, [
                        createVNode(_sfc_main$2, {
                          name: paying.value ? "spinner" : "card",
                          class: "size-5",
                          "aria-hidden": "true"
                        }, null, 8, ["name"]),
                        createTextVNode(" " + toDisplayString(paying.value ? "در حال اتصال…" : paymentMethod.value === "torobpay" ? "ادامه با ترب‌پی" : "پرداخت آنلاین"), 1)
                      ], 8, ["disabled"]),
                      paymentError.value ? (openBlock(), createBlock("p", {
                        key: 0,
                        class: "checkout-error payment-error",
                        role: "alert"
                      }, toDisplayString(paymentError.value), 1)) : createCommentVNode("", true)
                    ])
                  ], 64)) : createCommentVNode("", true)
                ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/ContinueToPayment.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ContinueToPayment = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-6f534259"]]);
export {
  ContinueToPayment as default
};
