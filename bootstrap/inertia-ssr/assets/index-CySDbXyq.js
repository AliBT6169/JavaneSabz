import { ref, withCtx, unref, createVNode, openBlock, createBlock, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$3 from "./AdminOrderItem-CpmF8Y0j.js";
import _sfc_main$5 from "./Pagination-DewzfALJ.js";
import _sfc_main$2 from "./AdminPageShower-B1D20jaV.js";
import _sfc_main$4 from "./AdminCreateButton-Dd0r4X3q.js";
import "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./AdminHeader-BQnq3nTG.js";
import "./DarkLight-D4LHBIHJ.js";
import "./svg-component-D8Gz7d17.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./MailModal-CkkIlOmP.js";
import "./LoadingComponent-DA78cC7l.js";
import "./AdminSideBar-CP-7sOni.js";
import "./AdminSidbarItem-BL4pCIjw.js";
import "./ToastWarning-kOxz3Ro_.js";
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  props: {
    orderData: {
      required: true
    }
  },
  setup(__props) {
    const props = __props;
    const orders = props.orderData.data;
    const pageCount = ref({
      currentPage: props.orderData.meta.current_page,
      from: props.orderData.meta.last_page
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, {
              PageName: "سفارشات",
              PageCount: pageCount.value
            }, null, _parent2, _scopeId));
            if (unref(orders).length > 0) {
              _push2(`<div class="flex w-full justify-center items-center gap-6 flex-wrap"${_scopeId}><!--[-->`);
              ssrRenderList(unref(orders), (item) => {
                _push2(ssrRenderComponent(_sfc_main$3, { order: item }, null, _parent2, _scopeId));
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<div class="text-center text-xl font-bold"${_scopeId}>سفارشی موجود نیست!</div>`);
            }
            _push2(ssrRenderComponent(_sfc_main$4, { "table-name": "orders" }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$5, {
              links: __props.orderData.links,
              meta: __props.orderData.meta,
              "create-link": "admin.orders.create"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_sfc_main$2, {
                PageName: "سفارشات",
                PageCount: pageCount.value
              }, null, 8, ["PageCount"]),
              unref(orders).length > 0 ? (openBlock(), createBlock("div", {
                key: 0,
                class: "flex w-full justify-center items-center gap-6 flex-wrap"
              }, [
                (openBlock(true), createBlock(Fragment, null, renderList(unref(orders), (item) => {
                  return openBlock(), createBlock(_sfc_main$3, { order: item }, null, 8, ["order"]);
                }), 256))
              ])) : (openBlock(), createBlock("div", {
                key: 1,
                class: "text-center text-xl font-bold"
              }, "سفارشی موجود نیست!")),
              createVNode(_sfc_main$4, { "table-name": "orders" }),
              createVNode(_sfc_main$5, {
                links: __props.orderData.links,
                meta: __props.orderData.meta,
                "create-link": "admin.orders.create"
              }, null, 8, ["links", "meta"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Order/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
