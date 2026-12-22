import { defineComponent, ref, withCtx, unref, createVNode, openBlock, createBlock, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$2 from "./LoadingComponent-DA78cC7l.js";
import _sfc_main$4 from "./SMSCardComponent-DH5ejVUx.js";
import { P as Pe } from "../ssr.js";
import _sfc_main$3 from "./svg-component-D8Gz7d17.js";
import "./AdminHeader-BQnq3nTG.js";
import "./DarkLight-D4LHBIHJ.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./MailModal-CkkIlOmP.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./AdminSideBar-CP-7sOni.js";
import "./AdminSidbarItem-BL4pCIjw.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  props: {
    messages: {
      type: Object
    }
  },
  setup(__props) {
    const loading = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, { loading: loading.value }, null, _parent2, _scopeId));
            _push2(`<div class="space-y-5"${_scopeId}><p class="text-lg font-bold text-center"${_scopeId}> پیامک های ارسالی </p>`);
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("admin.sms.create"),
              class: "flex gap-0.5 justify-center items-center w-40 h-10 rounded-md text-center m-auto text-sm font-bold border-2 border-adminColor2 dark:border-adminColor4"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class=""${_scopeId2}>ایجاد پیام جدید</p>`);
                  _push3(ssrRenderComponent(_sfc_main$3, {
                    name: "mail",
                    class: "size-4"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode("p", { class: "" }, "ایجاد پیام جدید"),
                    createVNode(_sfc_main$3, {
                      name: "mail",
                      class: "size-4"
                    })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="space-y-2"${_scopeId}><!--[-->`);
            ssrRenderList(__props.messages.data, (item, index) => {
              _push2(ssrRenderComponent(_sfc_main$4, {
                key: index,
                sms: item
              }, null, _parent2, _scopeId));
            });
            _push2(`<!--]--></div></div>`);
          } else {
            return [
              createVNode(_sfc_main$2, { loading: loading.value }, null, 8, ["loading"]),
              createVNode("div", { class: "space-y-5" }, [
                createVNode("p", { class: "text-lg font-bold text-center" }, " پیامک های ارسالی "),
                createVNode(unref(Pe), {
                  href: _ctx.route("admin.sms.create"),
                  class: "flex gap-0.5 justify-center items-center w-40 h-10 rounded-md text-center m-auto text-sm font-bold border-2 border-adminColor2 dark:border-adminColor4"
                }, {
                  default: withCtx(() => [
                    createVNode("p", { class: "" }, "ایجاد پیام جدید"),
                    createVNode(_sfc_main$3, {
                      name: "mail",
                      class: "size-4"
                    })
                  ]),
                  _: 1
                }, 8, ["href"]),
                createVNode("div", { class: "space-y-2" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(__props.messages.data, (item, index) => {
                    return openBlock(), createBlock(_sfc_main$4, {
                      key: index,
                      sms: item
                    }, null, 8, ["sms"]);
                  }), 128))
                ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/SMS/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
