import { mergeProps, unref, withCtx, createVNode, openBlock, createBlock, toDisplayString, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from "vue/server-renderer";
import DarkLight from "./DarkLight-D4LHBIHJ.js";
import { P as Pe, b as useAdminStore, a as useAuthStore } from "../ssr.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import _sfc_main$2 from "./MailModal-CkkIlOmP.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./LoadingComponent-DA78cC7l.js";
const _sfc_main = {
  __name: "AdminHeader",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "fixed top-0 right-0 px-1 z-30 sm:px-5 bg-adminColor1 w-screen h-16 border-b border-b-gray-700/50 flex items-center justify-between after:shadow-inner after:shadow-gray-500/40 after:absolute after:top-16 after:w-screen after:-mr-5 after:h-2 dark:bg-adminColor3/60" }, _attrs))}><div class="flex gap-2 sm:gap-5 items-center *:select-none *:cursor-pointer text-adminColor3 dark:text-adminColor2"><div>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "admin-menu",
        class: "size-7 sm:size-10"
      }, null, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("admin.notifications.index"),
        class: "relative cursor-pointer"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "bell",
              class: "size-7 sm:size-10"
            }, null, _parent2, _scopeId));
            if (unref(useAdminStore)().Notifications) {
              _push2(`<div class="absolute size-5 -bottom-1 -left-1 rounded-full bg-red-500 text-center text-xs py-1"${_scopeId}>${ssrInterpolate(unref(useAdminStore)().Notifications)}</div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode(_sfc_main$1, {
                name: "bell",
                class: "size-7 sm:size-10"
              }),
              unref(useAdminStore)().Notifications ? (openBlock(), createBlock("div", {
                key: 0,
                class: "absolute size-5 -bottom-1 -left-1 rounded-full bg-red-500 text-center text-xs py-1"
              }, toDisplayString(unref(useAdminStore)().Notifications), 1)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="flex items-center gap-2">`);
      _push(ssrRenderComponent(DarkLight, null, null, _parent));
      _push(`<div class="relative group"><div class="rounded-full flex justify-center items-center bg-defaultColor size-12 overflow-hidden"><img${ssrRenderAttr("src", unref(useAuthStore)().user.image)} class="scale-105" alt=""></div><div class="invisible z-10 opacity-0 absolute duration-300 pt-4 top-28 left-0 group-hover:visible group-hover:opacity-100 group-hover:top-10"><div class="rounded-lg w-48 border-2 bg-adminColor1 p-4 grid gap-4 dark:bg-adminColor3">`);
      _push(ssrRenderComponent(unref(Pe), {
        href: "/",
        class: ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex justify-between py-2 cursor-pointer duration-500 items-center border-b hover:text-slate-600 dark:hover:text-gray-300 hover:px-1"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "home",
              class: "size-7"
            }, null, _parent2, _scopeId));
            _push2(`<div class=""${_scopeId}>صفحه اصلی</div></div>`);
          } else {
            return [
              createVNode("div", { class: "flex justify-between py-2 cursor-pointer duration-500 items-center border-b hover:text-slate-600 dark:hover:text-gray-300 hover:px-1" }, [
                createVNode(_sfc_main$1, {
                  name: "home",
                  class: "size-7"
                }),
                createVNode("div", { class: "" }, "صفحه اصلی")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("logout"),
        method: "post",
        class: ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex justify-between py-2 cursor-pointer duration-500 items-center border-b hover:text-slate-600 dark:hover:text-gray-300 hover:px-1"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "logout",
              class: "size-6"
            }, null, _parent2, _scopeId));
            _push2(`<div class=""${_scopeId}>خروج از حساب</div></div>`);
          } else {
            return [
              createVNode("div", {
                onClick: ($event) => unref(useAuthStore)().logout(),
                class: "flex justify-between py-2 cursor-pointer duration-500 items-center border-b hover:text-slate-600 dark:hover:text-gray-300 hover:px-1"
              }, [
                createVNode(_sfc_main$1, {
                  name: "logout",
                  class: "size-6"
                }),
                createVNode("div", { class: "" }, "خروج از حساب")
              ], 8, ["onClick"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/AdminHeader.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
