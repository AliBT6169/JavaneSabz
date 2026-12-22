import { ref, withCtx, createVNode, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$4 from "./AdminInput-B_6PSwEv.js";
import _sfc_main$5 from "./AdminCommentItem-BJ4j6wAF.js";
import _sfc_main$6 from "./Pagination-DewzfALJ.js";
import _sfc_main$3 from "./AdminPageShower-B1D20jaV.js";
import _sfc_main$2 from "./LoadingComponent-DA78cC7l.js";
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
import "./AdminSideBar-CP-7sOni.js";
import "./AdminSidbarItem-BL4pCIjw.js";
import "./ToastWarning-kOxz3Ro_.js";
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  props: {
    commentsData: Object
  },
  setup(__props) {
    const props = __props;
    const filteredData = ref(props.commentsData.data);
    const loading = ref(false);
    const filterData = async (e) => {
      loading.value = true;
      await axios.get(route("admin.comments.search", { text: e === "" ? "***" : e })).then((res) => {
        loading.value = false;
        filteredData.value = res.data;
      }).catch((err) => {
        loading.value = false;
      });
    };
    const pageCount = ref({
      currentPage: props.commentsData.meta.current_page,
      from: props.commentsData.meta.last_page
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, { loading: loading.value }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$3, {
              PageName: "نظرات",
              PageCount: pageCount.value
            }, null, _parent2, _scopeId));
            if (filteredData.value.length > 0) {
              _push2(ssrRenderComponent(_sfc_main$4, {
                "onUpdate:modelValue": ($event) => filterData($event),
                name: "جستجو"
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (filteredData.value.length > 0) {
              _push2(`<div class="flex flex-wrap gap-5 justify-center lg:block lg:space-y-5"${_scopeId}><!--[-->`);
              ssrRenderList(filteredData.value, (item) => {
                _push2(ssrRenderComponent(_sfc_main$5, { comment: item }, null, _parent2, _scopeId));
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<div class="text-center text-xl font-bold"${_scopeId}>هنوز نظری در مورد محصولات داده نشده!</div>`);
            }
            _push2(ssrRenderComponent(_sfc_main$6, {
              links: __props.commentsData.links,
              meta: __props.commentsData.meta
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_sfc_main$2, { loading: loading.value }, null, 8, ["loading"]),
              createVNode(_sfc_main$3, {
                PageName: "نظرات",
                PageCount: pageCount.value
              }, null, 8, ["PageCount"]),
              filteredData.value.length > 0 ? (openBlock(), createBlock(_sfc_main$4, {
                key: 0,
                "onUpdate:modelValue": ($event) => filterData($event),
                name: "جستجو"
              }, null, 8, ["onUpdate:modelValue"])) : createCommentVNode("", true),
              filteredData.value.length > 0 ? (openBlock(), createBlock("div", {
                key: 1,
                class: "flex flex-wrap gap-5 justify-center lg:block lg:space-y-5"
              }, [
                (openBlock(true), createBlock(Fragment, null, renderList(filteredData.value, (item) => {
                  return openBlock(), createBlock(_sfc_main$5, { comment: item }, null, 8, ["comment"]);
                }), 256))
              ])) : (openBlock(), createBlock("div", {
                key: 2,
                class: "text-center text-xl font-bold"
              }, "هنوز نظری در مورد محصولات داده نشده!")),
              createVNode(_sfc_main$6, {
                links: __props.commentsData.links,
                meta: __props.commentsData.meta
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Comments/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
