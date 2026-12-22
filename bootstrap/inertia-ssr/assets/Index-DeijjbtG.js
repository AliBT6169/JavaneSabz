import { ref, withCtx, openBlock, createBlock, Fragment, renderList, createVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrRenderList } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$3 from "./AdminOrderItem-CpmF8Y0j.js";
import _sfc_main$2 from "./DashboardItemsLyout-CAM7IkeF.js";
import _sfc_main$4 from "./AdminProductShow-DRKFWghj.js";
import _sfc_main$5 from "./AdminCommentItem-BJ4j6wAF.js";
import _sfc_main$6 from "./AdminTransactionItem-pXGla2Nq.js";
import AdminUserTable from "./AdminUserTable-DTxvQr-j.js";
import _sfc_main$7 from "./AdminUserTableItems-Bm16V6tP.js";
import { a as useAuthStore, b as useAdminStore } from "../ssr.js";
import "./AdminHeader-BQnq3nTG.js";
import "./DarkLight-D4LHBIHJ.js";
import "./svg-component-D8Gz7d17.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./MailModal-CkkIlOmP.js";
import "./LoadingComponent-DA78cC7l.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./AdminSideBar-CP-7sOni.js";
import "./AdminSidbarItem-BL4pCIjw.js";
import "./ToastWarning-kOxz3Ro_.js";
import "./AdminTransactionProductShowModal-DmTn4u6Y.js";
import "./AdminTransactionOrderItem-Buv0137I.js";
const _sfc_main = {
  __name: "Index",
  __ssrInlineRender: true,
  props: {
    dashboardData: Object
  },
  setup(__props) {
    const props = __props;
    const waitOrders = ref(props.dashboardData.waitOrders.data);
    const niceSaleProducts = ref(props.dashboardData.niceSaleProducts.data);
    const noQuantityProducts = ref(props.dashboardData.noQuantityProducts.data);
    const newComments = ref(props.dashboardData.newComments.data);
    const newTransactions = ref(props.dashboardData.newTransactions.data);
    const mostBuyerUsers = ref(props.dashboardData.mostBuyerUsers.data);
    useAuthStore().setUser(props.dashboardData.selfData.data);
    useAdminStore().setNotifications(props.dashboardData.unSeenNotifications);
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<a${ssrRenderAttr("href", _ctx.route("admin.finance.index"))} class="block p-4 underline"${_scopeId}>پیگیری پرداخت و بازپرداخت</a>`);
            _push2(ssrRenderComponent(_sfc_main$2, { title: "سفارشات در انتظار تایید:" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  if (waitOrders.value.length > 0) {
                    _push3(`<!--[-->`);
                    ssrRenderList(waitOrders.value, (item) => {
                      _push3(ssrRenderComponent(_sfc_main$3, { order: item }, null, _parent3, _scopeId2));
                    });
                    _push3(`<!--]-->`);
                  } else {
                    _push3(`<div class="text-2xl font-bold"${_scopeId2}>هنوز سفارشی موجود نیست!</div>`);
                  }
                } else {
                  return [
                    waitOrders.value.length > 0 ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(waitOrders.value, (item) => {
                      return openBlock(), createBlock(_sfc_main$3, { order: item }, null, 8, ["order"]);
                    }), 256)) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "text-2xl font-bold"
                    }, "هنوز سفارشی موجود نیست!"))
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, { title: "محصولات پرفروش:" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  if (niceSaleProducts.value.length > 0) {
                    _push3(`<!--[-->`);
                    ssrRenderList(niceSaleProducts.value, (item) => {
                      _push3(ssrRenderComponent(_sfc_main$4, { product: item }, null, _parent3, _scopeId2));
                    });
                    _push3(`<!--]-->`);
                  } else {
                    _push3(`<div class="text-2xl font-bold"${_scopeId2}>هنوز محصولی فروخته نشده است!</div>`);
                  }
                } else {
                  return [
                    niceSaleProducts.value.length > 0 ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(niceSaleProducts.value, (item) => {
                      return openBlock(), createBlock(_sfc_main$4, { product: item }, null, 8, ["product"]);
                    }), 256)) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "text-2xl font-bold"
                    }, "هنوز محصولی فروخته نشده است!"))
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, { title: "اتمام موجودی ها:" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  if (noQuantityProducts.value.length > 0) {
                    _push3(`<!--[-->`);
                    ssrRenderList(noQuantityProducts.value, (item) => {
                      _push3(ssrRenderComponent(_sfc_main$4, { product: item }, null, _parent3, _scopeId2));
                    });
                    _push3(`<!--]-->`);
                  } else {
                    _push3(`<div class="text-2xl font-bold"${_scopeId2}>فعلا محصول بدون موجودی موجود نیست!</div>`);
                  }
                } else {
                  return [
                    noQuantityProducts.value.length > 0 ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(noQuantityProducts.value, (item) => {
                      return openBlock(), createBlock(_sfc_main$4, { product: item }, null, 8, ["product"]);
                    }), 256)) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "text-2xl font-bold"
                    }, "فعلا محصول بدون موجودی موجود نیست!"))
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="space-y-5 p-5 rounded-xl border-4 border-adminColor2"${_scopeId}><div class="text-lg font-bold"${_scopeId}>نظرات جدید:</div><div class="flex flex-wrap gap-5 justify-center lg:block lg:space-y-5"${_scopeId}>`);
            if (newComments.value.length > 0) {
              _push2(`<!--[-->`);
              ssrRenderList(newComments.value, (item) => {
                _push2(ssrRenderComponent(_sfc_main$5, { comment: item }, null, _parent2, _scopeId));
              });
              _push2(`<!--]-->`);
            } else {
              _push2(`<div class="text-2xl font-bold"${_scopeId}>نظر جدیدی موجود نیست!</div>`);
            }
            _push2(`</div></div><div class="space-y-5 p-5 rounded-xl border-4 border-adminColor2"${_scopeId}><div class="text-lg font-bold"${_scopeId}>آخرین تراکنش ها:</div><div class="flex flex-wrap gap-5 justify-center lg:block lg:space-y-5"${_scopeId}>`);
            if (newTransactions.value.length > 0) {
              _push2(`<!--[-->`);
              ssrRenderList(newTransactions.value, (item) => {
                _push2(ssrRenderComponent(_sfc_main$6, { transaction: item }, null, _parent2, _scopeId));
              });
              _push2(`<!--]-->`);
            } else {
              _push2(`<div class="text-2xl font-bold"${_scopeId}>هنوز تراکنشی انجام نشده!</div>`);
            }
            _push2(`</div></div><div class="space-y-5 p-5 rounded-xl border-4 border-adminColor2"${_scopeId}><div class="text-lg font-bold"${_scopeId}>پرخرید ترین کاربران:</div><div class="flex flex-wrap gap-5 justify-center lg:block lg:space-y-5"${_scopeId}>`);
            if (mostBuyerUsers.value.length > 0) {
              _push2(ssrRenderComponent(AdminUserTable, null, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<!--[-->`);
                    ssrRenderList(mostBuyerUsers.value, (item) => {
                      _push3(ssrRenderComponent(_sfc_main$7, { user: item }, null, _parent3, _scopeId2));
                    });
                    _push3(`<!--]-->`);
                  } else {
                    return [
                      (openBlock(true), createBlock(Fragment, null, renderList(mostBuyerUsers.value, (item) => {
                        return openBlock(), createBlock(_sfc_main$7, { user: item }, null, 8, ["user"]);
                      }), 256))
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<div class="text-2xl font-bold text-center"${_scopeId}>هنوز کاربری موجود نیست!</div>`);
            }
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("a", {
                href: _ctx.route("admin.finance.index"),
                class: "block p-4 underline"
              }, "پیگیری پرداخت و بازپرداخت", 8, ["href"]),
              createVNode(_sfc_main$2, { title: "سفارشات در انتظار تایید:" }, {
                default: withCtx(() => [
                  waitOrders.value.length > 0 ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(waitOrders.value, (item) => {
                    return openBlock(), createBlock(_sfc_main$3, { order: item }, null, 8, ["order"]);
                  }), 256)) : (openBlock(), createBlock("div", {
                    key: 1,
                    class: "text-2xl font-bold"
                  }, "هنوز سفارشی موجود نیست!"))
                ]),
                _: 1
              }),
              createVNode(_sfc_main$2, { title: "محصولات پرفروش:" }, {
                default: withCtx(() => [
                  niceSaleProducts.value.length > 0 ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(niceSaleProducts.value, (item) => {
                    return openBlock(), createBlock(_sfc_main$4, { product: item }, null, 8, ["product"]);
                  }), 256)) : (openBlock(), createBlock("div", {
                    key: 1,
                    class: "text-2xl font-bold"
                  }, "هنوز محصولی فروخته نشده است!"))
                ]),
                _: 1
              }),
              createVNode(_sfc_main$2, { title: "اتمام موجودی ها:" }, {
                default: withCtx(() => [
                  noQuantityProducts.value.length > 0 ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(noQuantityProducts.value, (item) => {
                    return openBlock(), createBlock(_sfc_main$4, { product: item }, null, 8, ["product"]);
                  }), 256)) : (openBlock(), createBlock("div", {
                    key: 1,
                    class: "text-2xl font-bold"
                  }, "فعلا محصول بدون موجودی موجود نیست!"))
                ]),
                _: 1
              }),
              createVNode("div", { class: "space-y-5 p-5 rounded-xl border-4 border-adminColor2" }, [
                createVNode("div", { class: "text-lg font-bold" }, "نظرات جدید:"),
                createVNode("div", { class: "flex flex-wrap gap-5 justify-center lg:block lg:space-y-5" }, [
                  newComments.value.length > 0 ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(newComments.value, (item) => {
                    return openBlock(), createBlock(_sfc_main$5, { comment: item }, null, 8, ["comment"]);
                  }), 256)) : (openBlock(), createBlock("div", {
                    key: 1,
                    class: "text-2xl font-bold"
                  }, "نظر جدیدی موجود نیست!"))
                ])
              ]),
              createVNode("div", { class: "space-y-5 p-5 rounded-xl border-4 border-adminColor2" }, [
                createVNode("div", { class: "text-lg font-bold" }, "آخرین تراکنش ها:"),
                createVNode("div", { class: "flex flex-wrap gap-5 justify-center lg:block lg:space-y-5" }, [
                  newTransactions.value.length > 0 ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(newTransactions.value, (item) => {
                    return openBlock(), createBlock(_sfc_main$6, { transaction: item }, null, 8, ["transaction"]);
                  }), 256)) : (openBlock(), createBlock("div", {
                    key: 1,
                    class: "text-2xl font-bold"
                  }, "هنوز تراکنشی انجام نشده!"))
                ])
              ]),
              createVNode("div", { class: "space-y-5 p-5 rounded-xl border-4 border-adminColor2" }, [
                createVNode("div", { class: "text-lg font-bold" }, "پرخرید ترین کاربران:"),
                createVNode("div", { class: "flex flex-wrap gap-5 justify-center lg:block lg:space-y-5" }, [
                  mostBuyerUsers.value.length > 0 ? (openBlock(), createBlock(AdminUserTable, { key: 0 }, {
                    default: withCtx(() => [
                      (openBlock(true), createBlock(Fragment, null, renderList(mostBuyerUsers.value, (item) => {
                        return openBlock(), createBlock(_sfc_main$7, { user: item }, null, 8, ["user"]);
                      }), 256))
                    ]),
                    _: 1
                  })) : (openBlock(), createBlock("div", {
                    key: 1,
                    class: "text-2xl font-bold text-center"
                  }, "هنوز کاربری موجود نیست!"))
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
