import { ref, withCtx, createVNode, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$6 from "./Product-DNoiDR9m.js";
import _sfc_main$4 from "./Pagination-DewzfALJ.js";
import _sfc_main$5 from "./AdminInput-B_6PSwEv.js";
import _sfc_main$7 from "./AdminCreateButton-Dd0r4X3q.js";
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
    products: null
  },
  setup(__props) {
    const props = __props;
    const productData = ref(props.products.data);
    const loading = ref(false);
    const productDeleted = (id) => {
      productData.value = productData.value.filter((item) => item.id !== id);
    };
    const searchKeyWordChanged = (e) => {
      loading.value = true;
      axios.get(route("admin.products.search", { name: e === "" ? "~" : e })).then((res) => {
        loading.value = false;
        productData.value = res.data;
      }).catch((err) => {
        loading.value = false;
      });
    };
    const pageCount = ref({
      currentPage: props.products.meta.current_page,
      from: props.products.meta.last_page
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, { loading: loading.value }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$3, {
              PageName: "محصولات",
              PageCount: pageCount.value
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$4, {
              links: __props.products.links,
              meta: __props.products.meta,
              "create-link": "admin.products.create"
            }, null, _parent2, _scopeId));
            if (productData.value.length > 0) {
              _push2(ssrRenderComponent(_sfc_main$5, {
                class: "!m-auto md:w-1/2",
                name: "جستجو",
                "onUpdate:modelValue": ($event) => searchKeyWordChanged($event)
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (productData.value.length > 0) {
              _push2(`<div class="flex p-4 flex-wrap gap-10 justify-center items-start"${_scopeId}><!--[-->`);
              ssrRenderList(productData.value, (item) => {
                _push2(ssrRenderComponent(_sfc_main$6, {
                  onDeleted: ($event) => productDeleted($event),
                  product: item
                }, null, _parent2, _scopeId));
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<div class="text-center text-xl font-bold"${_scopeId}>محصولی موجود نیست!</div>`);
            }
            _push2(ssrRenderComponent(_sfc_main$7, { "table-name": "products" }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_sfc_main$2, { loading: loading.value }, null, 8, ["loading"]),
              createVNode(_sfc_main$3, {
                PageName: "محصولات",
                PageCount: pageCount.value
              }, null, 8, ["PageCount"]),
              createVNode(_sfc_main$4, {
                links: __props.products.links,
                meta: __props.products.meta,
                "create-link": "admin.products.create"
              }, null, 8, ["links", "meta"]),
              productData.value.length > 0 ? (openBlock(), createBlock(_sfc_main$5, {
                key: 0,
                class: "!m-auto md:w-1/2",
                name: "جستجو",
                "onUpdate:modelValue": ($event) => searchKeyWordChanged($event)
              }, null, 8, ["onUpdate:modelValue"])) : createCommentVNode("", true),
              productData.value.length > 0 ? (openBlock(), createBlock("div", {
                key: 1,
                class: "flex p-4 flex-wrap gap-10 justify-center items-start"
              }, [
                (openBlock(true), createBlock(Fragment, null, renderList(productData.value, (item) => {
                  return openBlock(), createBlock(_sfc_main$6, {
                    onDeleted: ($event) => productDeleted($event),
                    product: item
                  }, null, 8, ["onDeleted", "product"]);
                }), 256))
              ])) : (openBlock(), createBlock("div", {
                key: 2,
                class: "text-center text-xl font-bold"
              }, "محصولی موجود نیست!")),
              createVNode(_sfc_main$7, { "table-name": "products" })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Products/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
