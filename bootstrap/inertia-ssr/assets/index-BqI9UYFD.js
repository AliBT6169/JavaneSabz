import { ref, withCtx, openBlock, createBlock, Fragment, renderList, createVNode, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$6 from "./Pagination-DewzfALJ.js";
import _sfc_main$4 from "./AdminInput-B_6PSwEv.js";
import AdminUserTable from "./AdminUserTable-DTxvQr-j.js";
import _sfc_main$5 from "./AdminUserTableItems-Bm16V6tP.js";
import axios from "axios";
import _sfc_main$3 from "./AdminPageShower-B1D20jaV.js";
import _sfc_main$2 from "./LoadingComponent-DA78cC7l.js";
import "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "./AdminHeader-BQnq3nTG.js";
import "./DarkLight-D4LHBIHJ.js";
import "./svg-component-D8Gz7d17.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./MailModal-CkkIlOmP.js";
import "./AdminSideBar-CP-7sOni.js";
import "./AdminSidbarItem-BL4pCIjw.js";
import "./ToastWarning-kOxz3Ro_.js";
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  props: ["userData"],
  setup(__props) {
    const props = __props;
    const loading = ref(false);
    const searchKeyWordChanged = (e) => {
      loading.value = true;
      axios.get(route("admin.users.search", { name: e === "" ? "~" : e })).then((res) => {
        loading.value = false;
        props.userData.data = res.data;
      }).catch((err) => {
        loading.value = false;
      });
    };
    const pageCount = ref({
      currentPage: props.userData.meta.current_page,
      from: props.userData.meta.last_page
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, { loading: loading.value }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$3, {
              PageName: "کاربران",
              PageCount: pageCount.value
            }, null, _parent2, _scopeId));
            if (__props.userData.data.length > 0) {
              _push2(ssrRenderComponent(_sfc_main$4, {
                class: "!m-auto md:w-1/2",
                name: "جستجو",
                "onUpdate:modelValue": ($event) => searchKeyWordChanged($event)
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(ssrRenderComponent(AdminUserTable, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<!--[-->`);
                  ssrRenderList(__props.userData.data, (user) => {
                    _push3(ssrRenderComponent(_sfc_main$5, { user }, null, _parent3, _scopeId2));
                  });
                  _push3(`<!--]-->`);
                } else {
                  return [
                    (openBlock(true), createBlock(Fragment, null, renderList(__props.userData.data, (user) => {
                      return openBlock(), createBlock(_sfc_main$5, { user }, null, 8, ["user"]);
                    }), 256))
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$6, {
              links: __props.userData.links,
              meta: __props.userData.meta,
              "create-link": "admin.users.create"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_sfc_main$2, { loading: loading.value }, null, 8, ["loading"]),
              createVNode(_sfc_main$3, {
                PageName: "کاربران",
                PageCount: pageCount.value
              }, null, 8, ["PageCount"]),
              __props.userData.data.length > 0 ? (openBlock(), createBlock(_sfc_main$4, {
                key: 0,
                class: "!m-auto md:w-1/2",
                name: "جستجو",
                "onUpdate:modelValue": ($event) => searchKeyWordChanged($event)
              }, null, 8, ["onUpdate:modelValue"])) : createCommentVNode("", true),
              createVNode(AdminUserTable, null, {
                default: withCtx(() => [
                  (openBlock(true), createBlock(Fragment, null, renderList(__props.userData.data, (user) => {
                    return openBlock(), createBlock(_sfc_main$5, { user }, null, 8, ["user"]);
                  }), 256))
                ]),
                _: 1
              }),
              createVNode(_sfc_main$6, {
                links: __props.userData.links,
                meta: __props.userData.meta,
                "create-link": "admin.users.create"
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Users/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
