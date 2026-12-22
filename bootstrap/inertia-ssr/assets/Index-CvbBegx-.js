import { watch, computed, mergeProps, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
import { a as useAuthStore, n as ne, P as Pe } from "../ssr.js";
import _sfc_main$1 from "./CheckoutLayout-nJ63tUmz.js";
import _sfc_main$2 from "./svg-component-D8Gz7d17.js";
import ShowProfile from "./ShowProfile-C_EpzZNB.js";
import _sfc_main$3 from "./Order-Ckb74NlV.js";
import OrderDetails from "./OrderDetails-Y4farjiM.js";
import _sfc_main$4 from "./Transaction-D3ySroCt.js";
import Favorite from "./Favorite-CTF2i9D1.js";
import InformationEdit from "./InformationEdit-BM_aKFED.js";
import { o as orderCode } from "./accountFormat-_X8-t7u2.js";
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
import "./OrderItem--Ya3R1aK.js";
import "./AccountStatus-Cgw1bjWq.js";
import "./AccountPagination-DM9bfgv8.js";
import "./TransactionItems-BtT1obPE.js";
import "./LandingProductCard-oB2myEtF.js";
import "./useProductFavorites-bB469Xhp.js";
import "./ProvinceCityFields-Bj7969lS.js";
const _sfc_main = {
  __name: "Index",
  __ssrInlineRender: true,
  props: {
    User: { type: Object, required: true },
    section: { type: String, required: true },
    orders: { type: Object, default: null },
    payments: { type: Object, default: null },
    selectedOrder: { type: Object, default: null },
    orderPayments: { type: Array, default: () => [] },
    shippingAddress: { type: Object, default: null },
    recentOrders: { type: Array, default: () => [] },
    provinces: { type: Array, default: () => [] },
    filter: { type: String, default: "" },
    reference: { type: String, default: "" }
  },
  setup(__props) {
    const props = __props;
    const auth = useAuthStore();
    const page = ne();
    watch(() => props.User, (user) => auth.setUser(user.data), { immediate: true });
    const sections = [
      { id: "overview", label: "حساب من", icon: "person" },
      { id: "orders", label: "سفارش‌ها", icon: "orders" },
      { id: "payments", label: "تراکنش‌ها", icon: "card" },
      { id: "favorites", label: "علاقه‌مندی‌ها", icon: "like" },
      { id: "settings", label: "اطلاعات حساب", icon: "settings" }
    ];
    const active = computed(() => props.section === "order" ? "orders" : props.section);
    const title = computed(() => {
      var _a;
      if (props.section === "order") return "سفارش " + orderCode(props.selectedOrder);
      return ((_a = sections.find((item) => item.id === active.value)) == null ? void 0 : _a.label) ?? "حساب من";
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      _push(ssrRenderComponent(_sfc_main$1, mergeProps({
        title: title.value,
        "has-action": Boolean((_a = __props.selectedOrder) == null ? void 0 : _a.can_pay)
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (unref(page).props.salesAssistantEnabled && active.value === "overview") {
              _push2(ssrRenderComponent(unref(Pe), {
                href: _ctx.route("sales-assistant.show"),
                class: "assistant-entry"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<span class="assistant-entry-icon" aria-hidden="true" data-v-82da2729${_scopeId2}>`);
                    _push3(ssrRenderComponent(_sfc_main$2, {
                      name: "comment",
                      class: "size-5"
                    }, null, _parent3, _scopeId2));
                    _push3(`</span><span class="assistant-entry-text" data-v-82da2729${_scopeId2}><strong data-v-82da2729${_scopeId2}>دستیار خرید</strong><span data-v-82da2729${_scopeId2}>برای انتخاب محصول و نگهداری گیاه سؤال بپرسید.</span></span>`);
                    _push3(ssrRenderComponent(_sfc_main$2, {
                      name: "arrow-left",
                      class: "size-4 shrink-0",
                      "aria-hidden": "true"
                    }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode("span", {
                        class: "assistant-entry-icon",
                        "aria-hidden": "true"
                      }, [
                        createVNode(_sfc_main$2, {
                          name: "comment",
                          class: "size-5"
                        })
                      ]),
                      createVNode("span", { class: "assistant-entry-text" }, [
                        createVNode("strong", null, "دستیار خرید"),
                        createVNode("span", null, "برای انتخاب محصول و نگهداری گیاه سؤال بپرسید.")
                      ]),
                      createVNode(_sfc_main$2, {
                        name: "arrow-left",
                        class: "size-4 shrink-0",
                        "aria-hidden": "true"
                      })
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="account-layout" data-v-82da2729${_scopeId}><nav class="checkout-card account-nav" aria-label="بخش‌های حساب کاربری" data-v-82da2729${_scopeId}><ul data-v-82da2729${_scopeId}><!--[-->`);
            ssrRenderList(sections, (item) => {
              _push2(`<li data-v-82da2729${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Pe), {
                href: _ctx.route("dashboard", { section: item.id === "overview" ? void 0 : item.id }),
                "aria-current": active.value === item.id ? "page" : void 0
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_sfc_main$2, {
                      name: item.icon,
                      class: "size-5",
                      "aria-hidden": "true"
                    }, null, _parent3, _scopeId2));
                    _push3(` ${ssrInterpolate(item.label)}`);
                  } else {
                    return [
                      createVNode(_sfc_main$2, {
                        name: item.icon,
                        class: "size-5",
                        "aria-hidden": "true"
                      }, null, 8, ["name"]),
                      createTextVNode(" " + toDisplayString(item.label), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`</li>`);
            });
            _push2(`<!--]--><li data-v-82da2729${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("logout"),
              method: "post",
              as: "button"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$2, {
                    name: "logout",
                    class: "size-5",
                    "aria-hidden": "true"
                  }, null, _parent3, _scopeId2));
                  _push3(` خروج `);
                } else {
                  return [
                    createVNode(_sfc_main$2, {
                      name: "logout",
                      class: "size-5",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" خروج ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</li></ul></nav><div class="account-content" data-v-82da2729${_scopeId}>`);
            if (__props.section === "orders") {
              _push2(ssrRenderComponent(_sfc_main$3, {
                orders: __props.orders,
                filter: __props.filter
              }, null, _parent2, _scopeId));
            } else if (__props.section === "order") {
              _push2(ssrRenderComponent(OrderDetails, {
                key: __props.selectedOrder.id,
                order: __props.selectedOrder,
                payments: __props.orderPayments,
                address: __props.shippingAddress
              }, null, _parent2, _scopeId));
            } else if (__props.section === "payments") {
              _push2(ssrRenderComponent(_sfc_main$4, {
                payments: __props.payments,
                filter: __props.filter,
                reference: __props.reference
              }, null, _parent2, _scopeId));
            } else if (__props.section === "favorites") {
              _push2(ssrRenderComponent(Favorite, null, null, _parent2, _scopeId));
            } else if (__props.section === "settings") {
              _push2(ssrRenderComponent(InformationEdit, { provinces: __props.provinces }, null, _parent2, _scopeId));
            } else {
              _push2(ssrRenderComponent(ShowProfile, { "recent-orders": __props.recentOrders }, null, _parent2, _scopeId));
            }
            _push2(`</div></div>`);
          } else {
            return [
              unref(page).props.salesAssistantEnabled && active.value === "overview" ? (openBlock(), createBlock(unref(Pe), {
                key: 0,
                href: _ctx.route("sales-assistant.show"),
                class: "assistant-entry"
              }, {
                default: withCtx(() => [
                  createVNode("span", {
                    class: "assistant-entry-icon",
                    "aria-hidden": "true"
                  }, [
                    createVNode(_sfc_main$2, {
                      name: "comment",
                      class: "size-5"
                    })
                  ]),
                  createVNode("span", { class: "assistant-entry-text" }, [
                    createVNode("strong", null, "دستیار خرید"),
                    createVNode("span", null, "برای انتخاب محصول و نگهداری گیاه سؤال بپرسید.")
                  ]),
                  createVNode(_sfc_main$2, {
                    name: "arrow-left",
                    class: "size-4 shrink-0",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["href"])) : createCommentVNode("", true),
              createVNode("div", { class: "account-layout" }, [
                createVNode("nav", {
                  class: "checkout-card account-nav",
                  "aria-label": "بخش‌های حساب کاربری"
                }, [
                  createVNode("ul", null, [
                    (openBlock(), createBlock(Fragment, null, renderList(sections, (item) => {
                      return createVNode("li", {
                        key: item.id
                      }, [
                        createVNode(unref(Pe), {
                          href: _ctx.route("dashboard", { section: item.id === "overview" ? void 0 : item.id }),
                          "aria-current": active.value === item.id ? "page" : void 0
                        }, {
                          default: withCtx(() => [
                            createVNode(_sfc_main$2, {
                              name: item.icon,
                              class: "size-5",
                              "aria-hidden": "true"
                            }, null, 8, ["name"]),
                            createTextVNode(" " + toDisplayString(item.label), 1)
                          ]),
                          _: 2
                        }, 1032, ["href", "aria-current"])
                      ]);
                    }), 64)),
                    createVNode("li", null, [
                      createVNode(unref(Pe), {
                        href: _ctx.route("logout"),
                        method: "post",
                        as: "button"
                      }, {
                        default: withCtx(() => [
                          createVNode(_sfc_main$2, {
                            name: "logout",
                            class: "size-5",
                            "aria-hidden": "true"
                          }),
                          createTextVNode(" خروج ")
                        ]),
                        _: 1
                      }, 8, ["href"])
                    ])
                  ])
                ]),
                createVNode("div", { class: "account-content" }, [
                  __props.section === "orders" ? (openBlock(), createBlock(_sfc_main$3, {
                    key: 0,
                    orders: __props.orders,
                    filter: __props.filter
                  }, null, 8, ["orders", "filter"])) : __props.section === "order" ? (openBlock(), createBlock(OrderDetails, {
                    key: __props.selectedOrder.id,
                    order: __props.selectedOrder,
                    payments: __props.orderPayments,
                    address: __props.shippingAddress
                  }, null, 8, ["order", "payments", "address"])) : __props.section === "payments" ? (openBlock(), createBlock(_sfc_main$4, {
                    key: 2,
                    payments: __props.payments,
                    filter: __props.filter,
                    reference: __props.reference
                  }, null, 8, ["payments", "filter", "reference"])) : __props.section === "favorites" ? (openBlock(), createBlock(Favorite, { key: 3 })) : __props.section === "settings" ? (openBlock(), createBlock(InformationEdit, {
                    key: 4,
                    provinces: __props.provinces
                  }, null, 8, ["provinces"])) : (openBlock(), createBlock(ShowProfile, {
                    key: 5,
                    "recent-orders": __props.recentOrders
                  }, null, 8, ["recent-orders"]))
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Profile/Index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-82da2729"]]);
export {
  Index as default
};
