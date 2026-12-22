import { ref, withCtx, createVNode, openBlock, createBlock, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$3 from "./AdminUserMailItem-D6PUmCKj.js";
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
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  props: {
    mails: {
      type: Object,
      required: true
    }
  },
  setup(__props) {
    const props = __props;
    const pageCount = ref({
      currentPage: props.mails.meta.current_page,
      from: props.mails.meta.last_page
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, {
              PageName: "پیام ها",
              PageCount: pageCount.value
            }, null, _parent2, _scopeId));
            _push2(`<div class="flex flex-wrap justify-center items-center gap-5"${_scopeId}>`);
            if (__props.mails.data.length > 0) {
              _push2(`<!--[-->`);
              ssrRenderList(__props.mails.data, (item) => {
                _push2(ssrRenderComponent(_sfc_main$3, { mail: item }, null, _parent2, _scopeId));
              });
              _push2(`<!--]-->`);
            } else {
              _push2(`<div class="text-center text-xl font-bold"${_scopeId}>هیچ پیامی از سوی کاربران موجود نیست!</div>`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode(_sfc_main$2, {
                PageName: "پیام ها",
                PageCount: pageCount.value
              }, null, 8, ["PageCount"]),
              createVNode("div", { class: "flex flex-wrap justify-center items-center gap-5" }, [
                __props.mails.data.length > 0 ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(__props.mails.data, (item) => {
                  return openBlock(), createBlock(_sfc_main$3, { mail: item }, null, 8, ["mail"]);
                }), 256)) : (openBlock(), createBlock("div", {
                  key: 1,
                  class: "text-center text-xl font-bold"
                }, "هیچ پیامی از سوی کاربران موجود نیست!"))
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/UserMails/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
