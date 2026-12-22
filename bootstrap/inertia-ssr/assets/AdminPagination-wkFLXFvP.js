import { defineComponent, mergeProps, unref, withCtx, createVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AdminPagination",
  __ssrInlineRender: true,
  props: {
    pagination: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex items-center justify-start gap-5 *:p-2 text-sm sm:text-base sm:justify-center *:rounded-xl *:border *:border-gray-700/50 *:bg-adminColor1 *:dark:bg-adminColor3 md:*:px-10" }, _attrs))}>`);
      if (_ctx.pagination.firstPageLink !== null) {
        _push(ssrRenderComponent(unref(Pe), {
          href: _ctx.pagination.firstPageLink
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "d-arrow-left",
                class: "size-4 sm:size-5 rotate-180"
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_sfc_main$1, {
                  name: "d-arrow-left",
                  class: "size-4 sm:size-5 rotate-180"
                })
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      if (_ctx.pagination.previousPageLink !== null) {
        _push(ssrRenderComponent(unref(Pe), {
          href: _ctx.pagination.previousPageLink
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "arrow-left",
                class: "size-4 sm:size-5 rotate-180"
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_sfc_main$1, {
                  name: "arrow-left",
                  class: "size-4 sm:size-5 rotate-180"
                })
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`<div class=""><span class="">صفحه </span><span class="">${ssrInterpolate(_ctx.pagination.currentPage)}</span><span class=""> از </span><span class="">${ssrInterpolate(_ctx.pagination.totalPage)}</span></div>`);
      if (_ctx.pagination.nextPageLink !== null) {
        _push(ssrRenderComponent(unref(Pe), {
          href: _ctx.pagination.nextPageLink
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "arrow-left",
                class: "size-4 sm:size-5"
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_sfc_main$1, {
                  name: "arrow-left",
                  class: "size-4 sm:size-5"
                })
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      if (_ctx.pagination.lastPageLink !== null) {
        _push(ssrRenderComponent(unref(Pe), {
          href: _ctx.pagination.lastPageLink
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "d-arrow-left",
                class: "size-4 sm:size-5"
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_sfc_main$1, {
                  name: "d-arrow-left",
                  class: "size-4 sm:size-5"
                })
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/AdminPagination.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
