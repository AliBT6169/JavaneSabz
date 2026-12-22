import { ref, withCtx, createVNode, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$4 from "./AttributeItem-DHh9wNyM.js";
import _sfc_main$3 from "./AdminInput-B_6PSwEv.js";
import _sfc_main$5 from "./AdminCreateButton-Dd0r4X3q.js";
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
import "./ToastWarning-kOxz3Ro_.js";
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  props: {
    Attributes: {
      required: true
    }
  },
  setup(__props) {
    const props = __props;
    const filteredAttributes = ref(props.Attributes.data);
    const attributeDeleted = (id) => {
      props.Attributes.data = props.Attributes.data.filter((item) => item.id !== id);
      filteredAttributes.value = props.Attributes.data.filter((item) => item.id !== id);
    };
    const searchKeyWord = ref("");
    const searchKeyWordChanged = (e) => {
      filteredAttributes.value = props.Attributes.data.filter((item) => item.name.includes(e));
    };
    const pageCount = ref({
      currentPage: props.Attributes.meta.current_page,
      from: props.Attributes.meta.last_page
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, {
              PageName: "خصوصیت ها",
              PageCount: pageCount.value
            }, null, _parent2, _scopeId));
            _push2(`<div class="space-y-4"${_scopeId}>`);
            if (filteredAttributes.value.length > 0) {
              _push2(ssrRenderComponent(_sfc_main$3, {
                modelValue: searchKeyWord.value,
                "onUpdate:modelValue": [($event) => searchKeyWord.value = $event, ($event) => searchKeyWordChanged($event)],
                class: "!m-auto md:w-1/2",
                name: "جستجو"
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (filteredAttributes.value.length > 0) {
              _push2(`<!--[-->`);
              ssrRenderList(filteredAttributes.value, (item) => {
                _push2(ssrRenderComponent(_sfc_main$4, {
                  Attribute: item,
                  onDeleted: ($event) => attributeDeleted($event)
                }, null, _parent2, _scopeId));
              });
              _push2(`<!--]-->`);
            } else {
              _push2(`<div class="text-center text-xl font-bold"${_scopeId}>هنوز خصوصیتی نساختید!</div>`);
            }
            _push2(`<div class="flex justify-center"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$5, { "table-name": "attributes" }, null, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else {
            return [
              createVNode(_sfc_main$2, {
                PageName: "خصوصیت ها",
                PageCount: pageCount.value
              }, null, 8, ["PageCount"]),
              createVNode("div", { class: "space-y-4" }, [
                filteredAttributes.value.length > 0 ? (openBlock(), createBlock(_sfc_main$3, {
                  key: 0,
                  modelValue: searchKeyWord.value,
                  "onUpdate:modelValue": [($event) => searchKeyWord.value = $event, ($event) => searchKeyWordChanged($event)],
                  class: "!m-auto md:w-1/2",
                  name: "جستجو"
                }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
                filteredAttributes.value.length > 0 ? (openBlock(true), createBlock(Fragment, { key: 1 }, renderList(filteredAttributes.value, (item) => {
                  return openBlock(), createBlock(_sfc_main$4, {
                    Attribute: item,
                    onDeleted: ($event) => attributeDeleted($event)
                  }, null, 8, ["Attribute", "onDeleted"]);
                }), 256)) : (openBlock(), createBlock("div", {
                  key: 2,
                  class: "text-center text-xl font-bold"
                }, "هنوز خصوصیتی نساختید!")),
                createVNode("div", { class: "flex justify-center" }, [
                  createVNode(_sfc_main$5, { "table-name": "attributes" })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Attributes/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
