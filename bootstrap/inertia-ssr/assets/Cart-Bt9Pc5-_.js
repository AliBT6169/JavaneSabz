import { ref, watch, computed, mergeProps, withCtx, unref, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext, nextTick } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { a as useAuthStore, P as Pe } from "../ssr.js";
import _sfc_main$1 from "./CheckoutLayout-nJ63tUmz.js";
import _sfc_main$3 from "./ShippingAddressForm-BgmQPxDf.js";
import _sfc_main$2 from "./svg-component-D8Gz7d17.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import { router } from "@inertiajs/core";
import "node:http";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./DarkLight-D4LHBIHJ.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./ProvinceCityFields-Bj7969lS.js";
const _sfc_main = {
  __name: "Cart",
  __ssrInlineRender: true,
  props: {
    items: { type: Array, required: true },
    shippingAddress: { type: Object, default: null },
    provinces: { type: Array, required: true },
    pendingOrderId: { type: Number, default: null }
  },
  setup(__props) {
    const props = __props;
    const auth = useAuthStore();
    const number = new Intl.NumberFormat("fa-IR");
    const shippingAddress = ref(props.shippingAddress);
    const editing = ref(false);
    const submitting = ref(false);
    const addressSection = ref(null);
    const checkoutError = ref(null);
    watch(() => props.items, (items) => {
      auth.Products = items.map((item) => ({ ...item }));
    }, { immediate: true });
    watch(() => props.shippingAddress, (address) => {
      shippingAddress.value = address;
    });
    const count = computed(() => auth.Products.reduce((total, item) => total + Number(item.quantity), 0));
    const subtotal = computed(() => auth.Products.reduce((total, item) => total + item.quantity * (item.price ?? 0), 0));
    const invalidItems = computed(() => auth.Products.some((item) => item.price == null || item.stock < item.quantity));
    const busy = computed(() => submitting.value || Object.values(auth.cartBusy).some(Boolean));
    const showAction = computed(() => auth.Products.length > 0 && !editing.value);
    async function editAddress() {
      var _a, _b;
      editing.value = true;
      await nextTick();
      (_a = addressSection.value) == null ? void 0 : _a.focus();
      (_b = addressSection.value) == null ? void 0 : _b.scrollIntoView({ block: "nearest" });
    }
    function saveAddress(address) {
      shippingAddress.value = address;
      editing.value = false;
      auth.checkoutError = "";
      nextTick(() => {
        var _a;
        return (_a = addressSection.value) == null ? void 0 : _a.focus();
      });
    }
    async function continueToPayment() {
      var _a;
      if (busy.value || !count.value || invalidItems.value) return;
      if (!shippingAddress.value) {
        await editAddress();
        return;
      }
      submitting.value = true;
      if (await auth.orderMaker()) {
        if (auth.checkoutOrderId) {
          router.visit(route("paymentPage", { order_id: auth.checkoutOrderId }), {
            replace: true,
            onFinish: () => {
              submitting.value = false;
            }
          });
          return;
        }
        router.reload({ only: ["items", "pendingOrderId"] });
      } else {
        await nextTick();
        (_a = checkoutError.value) == null ? void 0 : _a.focus();
      }
      submitting.value = false;
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, mergeProps({
        title: "سبد خرید",
        step: 1,
        "has-action": showAction.value
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="checkout-stack" data-v-f72f74c8${_scopeId}>`);
            if (__props.pendingOrderId) {
              _push2(`<div class="checkout-notice" data-v-f72f74c8${_scopeId}><span data-v-f72f74c8${_scopeId}>یک سفارش در انتظار پرداخت دارید.</span>`);
              _push2(ssrRenderComponent(unref(Pe), {
                href: _ctx.route("paymentPage", { order_id: __props.pendingOrderId }),
                class: "checkout-text-link"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`ادامهٔ پرداخت`);
                  } else {
                    return [
                      createTextVNode("ادامهٔ پرداخت")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            if (!unref(auth).Products.length) {
              _push2(`<section class="checkout-card checkout-empty" data-v-f72f74c8${_scopeId}><span class="state-icon" data-v-f72f74c8${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$2, {
                name: "cart",
                class: "size-6",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(`</span><h2 data-v-f72f74c8${_scopeId}>سبد خرید خالی است</h2>`);
              _push2(ssrRenderComponent(unref(Pe), {
                href: _ctx.route("products.showAll"),
                class: "checkout-btn checkout-primary"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`مشاهدهٔ محصولات`);
                  } else {
                    return [
                      createTextVNode("مشاهدهٔ محصولات")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</section>`);
            } else {
              _push2(`<div class="checkout-grid" data-v-f72f74c8${_scopeId}><div class="checkout-stack" data-v-f72f74c8${_scopeId}><section class="checkout-card" aria-labelledby="cart-items-heading" data-v-f72f74c8${_scopeId}><div class="checkout-section-head" data-v-f72f74c8${_scopeId}><h2 id="cart-items-heading" data-v-f72f74c8${_scopeId}>اقلام سبد</h2><span class="checkout-muted" data-v-f72f74c8${_scopeId}>${ssrInterpolate(unref(number).format(count.value))} عدد</span></div><ul class="cart-items" data-v-f72f74c8${_scopeId}><!--[-->`);
              ssrRenderList(unref(auth).Products, (item) => {
                _push2(`<li class="cart-item" data-v-f72f74c8${_scopeId}>`);
                if (item.slug) {
                  _push2(ssrRenderComponent(unref(Pe), {
                    class: "cart-image",
                    tabindex: "-1",
                    "aria-hidden": "true",
                    href: _ctx.route("ProductShow", { id: item.variation_id, slug: item.slug })
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(`<img${ssrRenderAttr("src", item.image || "/images/default/product.png")} alt="" width="68" height="68" loading="lazy" data-v-f72f74c8${_scopeId2}>`);
                      } else {
                        return [
                          createVNode("img", {
                            src: item.image || "/images/default/product.png",
                            alt: "",
                            width: "68",
                            height: "68",
                            loading: "lazy"
                          }, null, 8, ["src"])
                        ];
                      }
                    }),
                    _: 2
                  }, _parent2, _scopeId));
                } else {
                  _push2(`<img class="cart-image"${ssrRenderAttr("src", item.image || "/images/default/product.png")} alt="" width="68" height="68" loading="lazy" data-v-f72f74c8${_scopeId}>`);
                }
                _push2(`<div class="cart-copy" data-v-f72f74c8${_scopeId}>`);
                if (item.slug) {
                  _push2(ssrRenderComponent(unref(Pe), {
                    href: _ctx.route("ProductShow", { id: item.variation_id, slug: item.slug }),
                    class: "cart-name"
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(`${ssrInterpolate(item.name)}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(item.name), 1)
                        ];
                      }
                    }),
                    _: 2
                  }, _parent2, _scopeId));
                } else {
                  _push2(`<strong class="cart-name" data-v-f72f74c8${_scopeId}>${ssrInterpolate(item.name)}</strong>`);
                }
                if (item.value) {
                  _push2(`<span class="checkout-muted" data-v-f72f74c8${_scopeId}>${ssrInterpolate(item.value)}</span>`);
                } else {
                  _push2(`<!---->`);
                }
                if (!item.stock || item.price == null) {
                  _push2(`<span class="checkout-error" data-v-f72f74c8${_scopeId}>در حال حاضر قابل خرید نیست</span>`);
                } else if (item.stock < item.quantity) {
                  _push2(`<span class="checkout-error" data-v-f72f74c8${_scopeId}>${ssrInterpolate(unref(number).format(item.stock))} عدد موجود است </span>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div><div class="cart-controls" data-v-f72f74c8${_scopeId}><div class="cart-quantity" role="group"${ssrRenderAttr("aria-label", "تعداد " + item.name)} data-v-f72f74c8${_scopeId}><button type="button"${ssrIncludeBooleanAttr(busy.value || item.stock <= item.quantity || item.quantity >= 255 || item.price == null) ? " disabled" : ""}${ssrRenderAttr("aria-label", "افزایش تعداد " + item.name)} data-v-f72f74c8${_scopeId}>+</button><output data-v-f72f74c8${_scopeId}>${ssrInterpolate(unref(number).format(item.quantity))}</output><button type="button"${ssrIncludeBooleanAttr(busy.value || item.quantity <= 1 || !item.stock) ? " disabled" : ""}${ssrRenderAttr("aria-label", "کاهش تعداد " + item.name)} data-v-f72f74c8${_scopeId}>−</button></div><button type="button" class="cart-remove"${ssrRenderAttr("aria-label", "حذف " + item.name)}${ssrIncludeBooleanAttr(busy.value) ? " disabled" : ""} data-v-f72f74c8${_scopeId}>`);
                _push2(ssrRenderComponent(_sfc_main$2, {
                  name: "delete",
                  class: "size-5",
                  "aria-hidden": "true"
                }, null, _parent2, _scopeId));
                _push2(`</button></div>`);
                if (item.price != null) {
                  _push2(`<strong class="checkout-amount cart-price" data-v-f72f74c8${_scopeId}>${ssrInterpolate(unref(number).format(item.price * item.quantity))} تومان </strong>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</li>`);
              });
              _push2(`<!--]--></ul></section><section tabindex="-1" class="checkout-card" aria-labelledby="shipping-heading" data-v-f72f74c8${_scopeId}><div class="checkout-section-head" data-v-f72f74c8${_scopeId}><h2 id="shipping-heading" data-v-f72f74c8${_scopeId}>نشانی ارسال</h2>`);
              if (!editing.value) {
                _push2(`<button type="button" class="checkout-text-link"${ssrIncludeBooleanAttr(submitting.value) ? " disabled" : ""} data-v-f72f74c8${_scopeId}>${ssrInterpolate(shippingAddress.value ? "ویرایش نشانی" : "افزودن نشانی")}</button>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
              if (editing.value) {
                _push2(ssrRenderComponent(_sfc_main$3, {
                  address: shippingAddress.value,
                  provinces: __props.provinces,
                  onSaved: saveAddress,
                  onCancel: ($event) => editing.value = false
                }, null, _parent2, _scopeId));
              } else if (shippingAddress.value) {
                _push2(`<address class="checkout-address" data-v-f72f74c8${_scopeId}><strong data-v-f72f74c8${_scopeId}>${ssrInterpolate(shippingAddress.value.province)}، ${ssrInterpolate(shippingAddress.value.city)}</strong><span data-v-f72f74c8${_scopeId}>${ssrInterpolate(shippingAddress.value.address)}</span><span class="checkout-muted" data-v-f72f74c8${_scopeId}>کد پستی <bdi data-v-f72f74c8${_scopeId}>${ssrInterpolate(shippingAddress.value.postcode)}</bdi></span></address>`);
              } else {
                _push2(`<p class="checkout-muted" data-v-f72f74c8${_scopeId}>برای ادامهٔ خرید، نشانی تحویل را وارد کنید.</p>`);
              }
              _push2(`</section></div><aside class="checkout-card checkout-summary" aria-labelledby="cart-summary-heading" data-v-f72f74c8${_scopeId}><h2 id="cart-summary-heading" data-v-f72f74c8${_scopeId}>خلاصهٔ سبد</h2><dl class="checkout-totals" data-v-f72f74c8${_scopeId}><div data-v-f72f74c8${_scopeId}><dt data-v-f72f74c8${_scopeId}>جمع کالاها</dt><dd class="checkout-amount" data-v-f72f74c8${_scopeId}>${ssrInterpolate(unref(number).format(subtotal.value))} تومان</dd></div></dl><p class="checkout-muted mt-2" data-v-f72f74c8${_scopeId}>هزینهٔ ارسال، مالیات و تخفیف در مرحلهٔ بازبینی سفارش مشخص می‌شوند.</p>`);
              if (invalidItems.value) {
                _push2(`<p class="checkout-error mt-2" data-v-f72f74c8${_scopeId}>تعداد اقلام ناموجود را اصلاح کنید یا آن‌ها را از سبد حذف کنید.</p>`);
              } else {
                _push2(`<!---->`);
              }
              if (unref(auth).checkoutError) {
                _push2(`<p tabindex="-1" role="alert" class="checkout-error mt-2" data-v-f72f74c8${_scopeId}>${ssrInterpolate(unref(auth).checkoutError)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              if (showAction.value) {
                _push2(`<div class="checkout-action" data-v-f72f74c8${_scopeId}><div class="checkout-action-value" data-v-f72f74c8${_scopeId}><span data-v-f72f74c8${_scopeId}>جمع کالاها</span><strong class="checkout-amount" data-v-f72f74c8${_scopeId}>${ssrInterpolate(unref(number).format(subtotal.value))} تومان</strong></div><button type="button" class="checkout-btn checkout-primary"${ssrIncludeBooleanAttr(busy.value || invalidItems.value) ? " disabled" : ""} data-v-f72f74c8${_scopeId}>${ssrInterpolate(submitting.value ? "در حال ثبت…" : shippingAddress.value ? "ثبت سفارش و ادامه" : "تکمیل نشانی ارسال")}</button></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</aside></div>`);
            }
            if (unref(auth).Products.length) {
              _push2(ssrRenderComponent(unref(Pe), {
                href: _ctx.route("products.showAll"),
                class: "checkout-text-link"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_sfc_main$2, {
                      name: "chev-right",
                      class: "size-3",
                      "aria-hidden": "true"
                    }, null, _parent3, _scopeId2));
                    _push3(` ادامهٔ خرید `);
                  } else {
                    return [
                      createVNode(_sfc_main$2, {
                        name: "chev-right",
                        class: "size-3",
                        "aria-hidden": "true"
                      }),
                      createTextVNode(" ادامهٔ خرید ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "checkout-stack" }, [
                __props.pendingOrderId ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "checkout-notice"
                }, [
                  createVNode("span", null, "یک سفارش در انتظار پرداخت دارید."),
                  createVNode(unref(Pe), {
                    href: _ctx.route("paymentPage", { order_id: __props.pendingOrderId }),
                    class: "checkout-text-link"
                  }, {
                    default: withCtx(() => [
                      createTextVNode("ادامهٔ پرداخت")
                    ]),
                    _: 1
                  }, 8, ["href"])
                ])) : createCommentVNode("", true),
                !unref(auth).Products.length ? (openBlock(), createBlock("section", {
                  key: 1,
                  class: "checkout-card checkout-empty"
                }, [
                  createVNode("span", { class: "state-icon" }, [
                    createVNode(_sfc_main$2, {
                      name: "cart",
                      class: "size-6",
                      "aria-hidden": "true"
                    })
                  ]),
                  createVNode("h2", null, "سبد خرید خالی است"),
                  createVNode(unref(Pe), {
                    href: _ctx.route("products.showAll"),
                    class: "checkout-btn checkout-primary"
                  }, {
                    default: withCtx(() => [
                      createTextVNode("مشاهدهٔ محصولات")
                    ]),
                    _: 1
                  }, 8, ["href"])
                ])) : (openBlock(), createBlock("div", {
                  key: 2,
                  class: "checkout-grid"
                }, [
                  createVNode("div", { class: "checkout-stack" }, [
                    createVNode("section", {
                      class: "checkout-card",
                      "aria-labelledby": "cart-items-heading"
                    }, [
                      createVNode("div", { class: "checkout-section-head" }, [
                        createVNode("h2", { id: "cart-items-heading" }, "اقلام سبد"),
                        createVNode("span", { class: "checkout-muted" }, toDisplayString(unref(number).format(count.value)) + " عدد", 1)
                      ]),
                      createVNode("ul", { class: "cart-items" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(auth).Products, (item) => {
                          return openBlock(), createBlock("li", {
                            key: item.id,
                            class: "cart-item"
                          }, [
                            item.slug ? (openBlock(), createBlock(unref(Pe), {
                              key: 0,
                              class: "cart-image",
                              tabindex: "-1",
                              "aria-hidden": "true",
                              href: _ctx.route("ProductShow", { id: item.variation_id, slug: item.slug })
                            }, {
                              default: withCtx(() => [
                                createVNode("img", {
                                  src: item.image || "/images/default/product.png",
                                  alt: "",
                                  width: "68",
                                  height: "68",
                                  loading: "lazy"
                                }, null, 8, ["src"])
                              ]),
                              _: 2
                            }, 1032, ["href"])) : (openBlock(), createBlock("img", {
                              key: 1,
                              class: "cart-image",
                              src: item.image || "/images/default/product.png",
                              alt: "",
                              width: "68",
                              height: "68",
                              loading: "lazy"
                            }, null, 8, ["src"])),
                            createVNode("div", { class: "cart-copy" }, [
                              item.slug ? (openBlock(), createBlock(unref(Pe), {
                                key: 0,
                                href: _ctx.route("ProductShow", { id: item.variation_id, slug: item.slug }),
                                class: "cart-name"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(item.name), 1)
                                ]),
                                _: 2
                              }, 1032, ["href"])) : (openBlock(), createBlock("strong", {
                                key: 1,
                                class: "cart-name"
                              }, toDisplayString(item.name), 1)),
                              item.value ? (openBlock(), createBlock("span", {
                                key: 2,
                                class: "checkout-muted"
                              }, toDisplayString(item.value), 1)) : createCommentVNode("", true),
                              !item.stock || item.price == null ? (openBlock(), createBlock("span", {
                                key: 3,
                                class: "checkout-error"
                              }, "در حال حاضر قابل خرید نیست")) : item.stock < item.quantity ? (openBlock(), createBlock("span", {
                                key: 4,
                                class: "checkout-error"
                              }, toDisplayString(unref(number).format(item.stock)) + " عدد موجود است ", 1)) : createCommentVNode("", true)
                            ]),
                            createVNode("div", { class: "cart-controls" }, [
                              createVNode("div", {
                                class: "cart-quantity",
                                role: "group",
                                "aria-label": "تعداد " + item.name
                              }, [
                                createVNode("button", {
                                  type: "button",
                                  disabled: busy.value || item.stock <= item.quantity || item.quantity >= 255 || item.price == null,
                                  "aria-label": "افزایش تعداد " + item.name,
                                  onClick: ($event) => unref(auth).changeQuantity(item.id, 1)
                                }, "+", 8, ["disabled", "aria-label", "onClick"]),
                                createVNode("output", null, toDisplayString(unref(number).format(item.quantity)), 1),
                                createVNode("button", {
                                  type: "button",
                                  disabled: busy.value || item.quantity <= 1 || !item.stock,
                                  "aria-label": "کاهش تعداد " + item.name,
                                  onClick: ($event) => unref(auth).changeQuantity(item.id, -1)
                                }, "−", 8, ["disabled", "aria-label", "onClick"])
                              ], 8, ["aria-label"]),
                              createVNode("button", {
                                type: "button",
                                class: "cart-remove",
                                "aria-label": "حذف " + item.name,
                                disabled: busy.value,
                                onClick: ($event) => unref(auth).deleteItemFromCart(null, item.id)
                              }, [
                                createVNode(_sfc_main$2, {
                                  name: "delete",
                                  class: "size-5",
                                  "aria-hidden": "true"
                                })
                              ], 8, ["aria-label", "disabled", "onClick"])
                            ]),
                            item.price != null ? (openBlock(), createBlock("strong", {
                              key: 2,
                              class: "checkout-amount cart-price"
                            }, toDisplayString(unref(number).format(item.price * item.quantity)) + " تومان ", 1)) : createCommentVNode("", true)
                          ]);
                        }), 128))
                      ])
                    ]),
                    createVNode("section", {
                      ref_key: "addressSection",
                      ref: addressSection,
                      tabindex: "-1",
                      class: "checkout-card",
                      "aria-labelledby": "shipping-heading"
                    }, [
                      createVNode("div", { class: "checkout-section-head" }, [
                        createVNode("h2", { id: "shipping-heading" }, "نشانی ارسال"),
                        !editing.value ? (openBlock(), createBlock("button", {
                          key: 0,
                          type: "button",
                          class: "checkout-text-link",
                          disabled: submitting.value,
                          onClick: editAddress
                        }, toDisplayString(shippingAddress.value ? "ویرایش نشانی" : "افزودن نشانی"), 9, ["disabled"])) : createCommentVNode("", true)
                      ]),
                      editing.value ? (openBlock(), createBlock(_sfc_main$3, {
                        key: 0,
                        address: shippingAddress.value,
                        provinces: __props.provinces,
                        onSaved: saveAddress,
                        onCancel: ($event) => editing.value = false
                      }, null, 8, ["address", "provinces", "onCancel"])) : shippingAddress.value ? (openBlock(), createBlock("address", {
                        key: 1,
                        class: "checkout-address"
                      }, [
                        createVNode("strong", null, toDisplayString(shippingAddress.value.province) + "، " + toDisplayString(shippingAddress.value.city), 1),
                        createVNode("span", null, toDisplayString(shippingAddress.value.address), 1),
                        createVNode("span", { class: "checkout-muted" }, [
                          createTextVNode("کد پستی "),
                          createVNode("bdi", null, toDisplayString(shippingAddress.value.postcode), 1)
                        ])
                      ])) : (openBlock(), createBlock("p", {
                        key: 2,
                        class: "checkout-muted"
                      }, "برای ادامهٔ خرید، نشانی تحویل را وارد کنید."))
                    ], 512)
                  ]),
                  createVNode("aside", {
                    class: "checkout-card checkout-summary",
                    "aria-labelledby": "cart-summary-heading"
                  }, [
                    createVNode("h2", { id: "cart-summary-heading" }, "خلاصهٔ سبد"),
                    createVNode("dl", { class: "checkout-totals" }, [
                      createVNode("div", null, [
                        createVNode("dt", null, "جمع کالاها"),
                        createVNode("dd", { class: "checkout-amount" }, toDisplayString(unref(number).format(subtotal.value)) + " تومان", 1)
                      ])
                    ]),
                    createVNode("p", { class: "checkout-muted mt-2" }, "هزینهٔ ارسال، مالیات و تخفیف در مرحلهٔ بازبینی سفارش مشخص می‌شوند."),
                    invalidItems.value ? (openBlock(), createBlock("p", {
                      key: 0,
                      class: "checkout-error mt-2"
                    }, "تعداد اقلام ناموجود را اصلاح کنید یا آن‌ها را از سبد حذف کنید.")) : createCommentVNode("", true),
                    unref(auth).checkoutError ? (openBlock(), createBlock("p", {
                      key: 1,
                      ref_key: "checkoutError",
                      ref: checkoutError,
                      tabindex: "-1",
                      role: "alert",
                      class: "checkout-error mt-2"
                    }, toDisplayString(unref(auth).checkoutError), 513)) : createCommentVNode("", true),
                    showAction.value ? (openBlock(), createBlock("div", {
                      key: 2,
                      class: "checkout-action"
                    }, [
                      createVNode("div", { class: "checkout-action-value" }, [
                        createVNode("span", null, "جمع کالاها"),
                        createVNode("strong", { class: "checkout-amount" }, toDisplayString(unref(number).format(subtotal.value)) + " تومان", 1)
                      ]),
                      createVNode("button", {
                        type: "button",
                        class: "checkout-btn checkout-primary",
                        disabled: busy.value || invalidItems.value,
                        onClick: continueToPayment
                      }, toDisplayString(submitting.value ? "در حال ثبت…" : shippingAddress.value ? "ثبت سفارش و ادامه" : "تکمیل نشانی ارسال"), 9, ["disabled"])
                    ])) : createCommentVNode("", true)
                  ])
                ])),
                unref(auth).Products.length ? (openBlock(), createBlock(unref(Pe), {
                  key: 3,
                  href: _ctx.route("products.showAll"),
                  class: "checkout-text-link"
                }, {
                  default: withCtx(() => [
                    createVNode(_sfc_main$2, {
                      name: "chev-right",
                      class: "size-3",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" ادامهٔ خرید ")
                  ]),
                  _: 1
                }, 8, ["href"])) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Checkout/Cart.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Cart = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f72f74c8"]]);
export {
  Cart as default
};
