import { ref, withCtx, createVNode, openBlock, createBlock, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$3 from "./AdminTransactionItem-pXGla2Nq.js";
import "./AdminCreateButton-Dd0r4X3q.js";
import _sfc_main$2 from "./AdminPageShower-B1D20jaV.js";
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
import "./AdminTransactionProductShowModal-DmTn4u6Y.js";
import "./AdminTransactionOrderItem-Buv0137I.js";
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  props: {
    transaction_data: {
      type: Object,
      required: true
    }
  },
  setup(__props) {
    const props = __props;
    const transactions = ref(props.transaction_data.data);
    const pageCount = ref({
      currentPage: props.transaction_data.meta.current_page,
      from: props.transaction_data.meta.last_page
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, {
              PageName: "تراکنش ها",
              PageCount: pageCount.value
            }, null, _parent2, _scopeId));
            if (transactions.value.length > 0) {
              _push2(`<!--[-->`);
              ssrRenderList(transactions.value, (item) => {
                _push2(ssrRenderComponent(_sfc_main$3, { transaction: item }, null, _parent2, _scopeId));
              });
              _push2(`<!--]-->`);
            } else {
              _push2(`<div class="text-center text-xl font-bold"${_scopeId}>تراکنشی انجام نشده!</div>`);
            }
          } else {
            return [
              createVNode(_sfc_main$2, {
                PageName: "تراکنش ها",
                PageCount: pageCount.value
              }, null, 8, ["PageCount"]),
              transactions.value.length > 0 ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(transactions.value, (item) => {
                return openBlock(), createBlock(_sfc_main$3, { transaction: item }, null, 8, ["transaction"]);
              }), 256)) : (openBlock(), createBlock("div", {
                key: 1,
                class: "text-center text-xl font-bold"
              }, "تراکنشی انجام نشده!"))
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Transactions/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
