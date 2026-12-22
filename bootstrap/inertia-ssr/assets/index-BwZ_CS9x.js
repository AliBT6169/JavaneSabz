import { ref, withCtx, createVNode, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$5 from "./BrandItem-C7xeQHaS.js";
import _sfc_main$4 from "./AdminInput-B_6PSwEv.js";
import _sfc_main$6 from "./AdminCreateButton-Dd0r4X3q.js";
import _sfc_main$2 from "./AdminPageShower-B1D20jaV.js";
import _sfc_main$3 from "./Pagination-DewzfALJ.js";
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
    brands: null
  },
  setup(__props) {
    const props = __props;
    const brandData = ref(props.brands.data);
    const filteredBrands = ref(props.brands.data);
    const brandDeleted = (id) => {
      brandData.value = brandData.value.filter((item) => item.id !== id);
      filteredBrands.value = brandData.value.filter((item) => item.id !== id);
    };
    const searchKeyWord = ref("");
    const searchKeyWordChanged = (e) => {
      filteredBrands.value = brandData.value.filter((item) => item.name.includes(e));
    };
    const pageCount = ref({
      currentPage: props.brands.meta.current_page,
      from: props.brands.meta.last_page
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, {
              PageName: "برند ها",
              PageCount: pageCount.value
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$3, {
              links: __props.brands.links,
              meta: __props.brands.meta,
              "create-link": "admin.brands.create"
            }, null, _parent2, _scopeId));
            if (filteredBrands.value.length > 0) {
              _push2(ssrRenderComponent(_sfc_main$4, {
                modelValue: searchKeyWord.value,
                "onUpdate:modelValue": [($event) => searchKeyWord.value = $event, ($event) => searchKeyWordChanged($event)],
                class: "!m-auto md:w-1/2",
                name: "جستجو"
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (filteredBrands.value.length > 0) {
              _push2(`<div class="grid grid-cols-1 gap-5 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8"${_scopeId}><!--[-->`);
              ssrRenderList(filteredBrands.value, (item) => {
                _push2(ssrRenderComponent(_sfc_main$5, {
                  onDeleted: ($event) => brandDeleted($event),
                  "brand-data": item
                }, null, _parent2, _scopeId));
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<div class="text-center text-xl font-bold"${_scopeId}>هنوز برندی نساختید!</div>`);
            }
            _push2(ssrRenderComponent(_sfc_main$6, { "table-name": "brands" }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_sfc_main$2, {
                PageName: "برند ها",
                PageCount: pageCount.value
              }, null, 8, ["PageCount"]),
              createVNode(_sfc_main$3, {
                links: __props.brands.links,
                meta: __props.brands.meta,
                "create-link": "admin.brands.create"
              }, null, 8, ["links", "meta"]),
              filteredBrands.value.length > 0 ? (openBlock(), createBlock(_sfc_main$4, {
                key: 0,
                modelValue: searchKeyWord.value,
                "onUpdate:modelValue": [($event) => searchKeyWord.value = $event, ($event) => searchKeyWordChanged($event)],
                class: "!m-auto md:w-1/2",
                name: "جستجو"
              }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
              filteredBrands.value.length > 0 ? (openBlock(), createBlock("div", {
                key: 1,
                class: "grid grid-cols-1 gap-5 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8"
              }, [
                (openBlock(true), createBlock(Fragment, null, renderList(filteredBrands.value, (item) => {
                  return openBlock(), createBlock(_sfc_main$5, {
                    onDeleted: ($event) => brandDeleted($event),
                    "brand-data": item
                  }, null, 8, ["onDeleted", "brand-data"]);
                }), 256))
              ])) : (openBlock(), createBlock("div", {
                key: 2,
                class: "text-center text-xl font-bold"
              }, "هنوز برندی نساختید!")),
              createVNode(_sfc_main$6, { "table-name": "brands" })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Brands/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
