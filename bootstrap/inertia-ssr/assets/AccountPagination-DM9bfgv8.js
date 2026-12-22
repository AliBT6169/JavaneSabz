import { mergeProps, unref, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import { c as count } from "./accountFormat-_X8-t7u2.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "AccountPagination",
  __ssrInlineRender: true,
  props: { page: { type: Object, required: true } },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.page.last_page > 1) {
        _push(`<nav${ssrRenderAttrs(mergeProps({
          class: "account-pager",
          "aria-label": "صفحه‌های فهرست"
        }, _attrs))} data-v-5ab7bae5>`);
        if (__props.page.prev_page_url) {
          _push(ssrRenderComponent(unref(Pe), {
            href: __props.page.prev_page_url,
            class: "checkout-btn checkout-secondary",
            rel: "prev"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_sfc_main$1, {
                  name: "chev-right",
                  class: "size-3",
                  "aria-hidden": "true"
                }, null, _parent2, _scopeId));
                _push2(` قبلی `);
              } else {
                return [
                  createVNode(_sfc_main$1, {
                    name: "chev-right",
                    class: "size-3",
                    "aria-hidden": "true"
                  }),
                  createTextVNode(" قبلی ")
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`<span class="checkout-muted" data-v-5ab7bae5>صفحهٔ ${ssrInterpolate(unref(count)(__props.page.current_page))} از ${ssrInterpolate(unref(count)(__props.page.last_page))}</span>`);
        if (__props.page.next_page_url) {
          _push(ssrRenderComponent(unref(Pe), {
            href: __props.page.next_page_url,
            class: "checkout-btn checkout-secondary",
            rel: "next"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` بعدی `);
                _push2(ssrRenderComponent(_sfc_main$1, {
                  name: "chev-left",
                  class: "size-3",
                  "aria-hidden": "true"
                }, null, _parent2, _scopeId));
              } else {
                return [
                  createTextVNode(" بعدی "),
                  createVNode(_sfc_main$1, {
                    name: "chev-left",
                    class: "size-3",
                    "aria-hidden": "true"
                  })
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</nav>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Profile/Parts/AccountPagination.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const AccountPagination = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-5ab7bae5"]]);
export {
  AccountPagination as default
};
