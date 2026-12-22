import { mergeProps, unref, withCtx, createVNode, openBlock, createBlock, renderSlot, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot } from "vue/server-renderer";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import { b as useAdminStore, P as Pe } from "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "AdminSidbarItem",
  __ssrInlineRender: true,
  props: {
    icon: "",
    href: null,
    name: "dashboard",
    methode: null
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["h-14 duration-300 hover:text-adminColor2 hover:bg-white/20", { "bg-white/20": unref(useAdminStore)().Page === __props.name }]
      }, _attrs))}>`);
      _push(ssrRenderComponent(unref(Pe), {
        href: __props.href ?? "#",
        method: __props.methode ?? "get",
        class: ["flex justify-center items-center gap-4 size-full", { "pl-4 pr-2 !justify-start": unref(useAdminStore)().SideBar }]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: __props.icon,
              class: "size-7"
            }, null, _parent2, _scopeId));
            if (unref(useAdminStore)().SideBar) {
              _push2(`<strong class=""${_scopeId}>`);
              ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
              _push2(`</strong>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode(_sfc_main$1, {
                name: __props.icon,
                class: "size-7"
              }, null, 8, ["name"]),
              unref(useAdminStore)().SideBar ? (openBlock(), createBlock("strong", {
                key: 0,
                class: ""
              }, [
                renderSlot(_ctx.$slots, "default")
              ])) : createCommentVNode("", true)
            ];
          }
        }),
        _: 3
      }, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/AdminSidbarItem.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
