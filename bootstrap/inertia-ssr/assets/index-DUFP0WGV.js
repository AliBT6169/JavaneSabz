import { defineComponent, ref, onMounted, withCtx, createVNode, openBlock, createBlock, Fragment, renderList, toDisplayString, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$2 from "./AdminPageShower-B1D20jaV.js";
import axios from "axios";
import { b as useAdminStore } from "../ssr.js";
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
import "./AdminSideBar-CP-7sOni.js";
import "./AdminSidbarItem-BL4pCIjw.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  props: {
    notifications: Object
  },
  setup(__props) {
    const props = __props;
    const pageCount = ref({
      currentPage: props.notifications.meta.current_page,
      from: props.notifications.meta.last_page
    });
    onMounted(() => {
      const ides = ref([]);
      props.notifications.data.map((item) => {
        ides.value.push(item.id);
      });
      axios.post(route("admin.notifications.seen"), ides.value).then((res) => {
        useAdminStore().Notifications = res.data.unSeen;
      }).catch((err) => {
      });
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, {
              PageName: "اعلانات",
              PageCount: pageCount.value
            }, null, _parent2, _scopeId));
            _push2(`<div class="space-y-5"${_scopeId}><!--[-->`);
            ssrRenderList(__props.notifications.data, (item, index) => {
              _push2(`<div class="p-5 flex gap-2 flex-wrap rounded-xl border-4 border-adminColor2 dark:border-adminColor4"${_scopeId}><div class="*:mx-0.5"${_scopeId}><span${_scopeId}>موضوع: </span><strong${_scopeId}>${ssrInterpolate(item.title)}</strong></div><div class=""${_scopeId}><span class=""${_scopeId}>توضیحات:</span><p class=""${_scopeId}>${ssrInterpolate(item.body)}</p></div></div>`);
            });
            _push2(`<!--]--></div>`);
          } else {
            return [
              createVNode(_sfc_main$2, {
                PageName: "اعلانات",
                PageCount: pageCount.value
              }, null, 8, ["PageCount"]),
              createVNode("div", { class: "space-y-5" }, [
                (openBlock(true), createBlock(Fragment, null, renderList(__props.notifications.data, (item, index) => {
                  return openBlock(), createBlock("div", {
                    key: "notificationItem" + index,
                    class: "p-5 flex gap-2 flex-wrap rounded-xl border-4 border-adminColor2 dark:border-adminColor4"
                  }, [
                    createVNode("div", { class: "*:mx-0.5" }, [
                      createVNode("span", null, "موضوع: "),
                      createVNode("strong", null, toDisplayString(item.title), 1)
                    ]),
                    createVNode("div", { class: "" }, [
                      createVNode("span", { class: "" }, "توضیحات:"),
                      createVNode("p", { class: "" }, toDisplayString(item.body), 1)
                    ])
                  ]);
                }), 128))
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Notifications/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
