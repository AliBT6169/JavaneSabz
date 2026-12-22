import { mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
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
  __name: "CatalogCategoryLinks",
  __ssrInlineRender: true,
  props: {
    categories: { type: Array, required: true }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.categories.length) {
        _push(`<nav${ssrRenderAttrs(mergeProps({
          class: "catalog-categories",
          "aria-labelledby": "catalog-category-title"
        }, _attrs))} data-v-bb1fcadf><h2 id="catalog-category-title" data-v-bb1fcadf>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "categories",
          class: "size-4",
          "aria-hidden": "true"
        }, null, _parent));
        _push(` دسته‌بندی‌ها</h2><ul data-v-bb1fcadf><li data-v-bb1fcadf>`);
        _push(ssrRenderComponent(unref(Pe), {
          href: _ctx.route("products.showAll"),
          "aria-current": "page"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`همه`);
            } else {
              return [
                createTextVNode("همه")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li><!--[-->`);
        ssrRenderList(__props.categories, (item) => {
          _push(`<li data-v-bb1fcadf>`);
          _push(ssrRenderComponent(unref(Pe), {
            href: _ctx.route("categories.products.show", { id: item.id, slug: item.slug })
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(item.name)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(item.name), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</li>`);
        });
        _push(`<!--]--></ul></nav>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/CatalogCategoryLinks.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const CatalogCategoryLinks = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-bb1fcadf"]]);
export {
  CatalogCategoryLinks as default
};
