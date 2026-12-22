import { mergeProps, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "searchResultBox",
  __ssrInlineRender: true,
  props: {
    query: { type: String, required: true },
    results: { type: Array, required: true },
    searching: Boolean,
    failed: Boolean
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "search-panel" }, _attrs))} data-v-869302d5>`);
      if (__props.searching) {
        _push(`<p class="search-message" role="status" data-v-869302d5>در حال جست‌وجو…</p>`);
      } else if (__props.failed) {
        _push(`<p class="search-message" role="status" data-v-869302d5>پیشنهادها بارگیری نشدند. می‌توانید نتایج جست‌وجو را باز کنید.</p>`);
      } else if (!__props.results.length) {
        _push(`<p class="search-message" role="status" data-v-869302d5>محصولی پیدا نشد.</p>`);
      } else {
        _push(`<ul data-v-869302d5><!--[-->`);
        ssrRenderList(__props.results, (product) => {
          _push(`<li data-v-869302d5>`);
          _push(ssrRenderComponent(unref(Pe), {
            href: _ctx.route("ProductShow", { id: product.id, slug: product.slug }),
            class: "search-result"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<img${ssrRenderAttr("src", product.image || "/images/default/product.png")} width="40" height="40" alt="" data-v-869302d5${_scopeId}><span data-v-869302d5${_scopeId}><strong data-v-869302d5${_scopeId}>${ssrInterpolate(product.name)}</strong>`);
                if (product.value) {
                  _push2(`<small data-v-869302d5${_scopeId}>${ssrInterpolate(product.value)}</small>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</span>`);
                _push2(ssrRenderComponent(_sfc_main$1, {
                  name: "arrow-left",
                  class: "mr-auto size-4 shrink-0",
                  "aria-hidden": "true"
                }, null, _parent2, _scopeId));
              } else {
                return [
                  createVNode("img", {
                    src: product.image || "/images/default/product.png",
                    width: "40",
                    height: "40",
                    alt: ""
                  }, null, 8, ["src"]),
                  createVNode("span", null, [
                    createVNode("strong", null, toDisplayString(product.name), 1),
                    product.value ? (openBlock(), createBlock("small", { key: 0 }, toDisplayString(product.value), 1)) : createCommentVNode("", true)
                  ]),
                  createVNode(_sfc_main$1, {
                    name: "arrow-left",
                    class: "mr-auto size-4 shrink-0",
                    "aria-hidden": "true"
                  })
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</li>`);
        });
        _push(`<!--]--></ul>`);
      }
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("searchPage", { q: __props.query }),
        class: "search-all"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`مشاهدهٔ نتایج جست‌وجو`);
          } else {
            return [
              createTextVNode("مشاهدهٔ نتایج جست‌وجو")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/searchResultBox.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const SearchResultBox = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-869302d5"]]);
export {
  SearchResultBox as default
};
