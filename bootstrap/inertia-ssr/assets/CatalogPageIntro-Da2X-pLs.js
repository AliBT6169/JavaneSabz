import { mergeProps, unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from "vue/server-renderer";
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
  __name: "CatalogPageIntro",
  __ssrInlineRender: true,
  props: {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    image: { type: String, required: true }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "catalog-intro" }, _attrs))} data-v-a57e284f><nav class="catalog-breadcrumb" aria-label="مسیر صفحه" data-v-a57e284f><ol data-v-a57e284f><li data-v-a57e284f>`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("index")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`خانه`);
          } else {
            return [
              createTextVNode("خانه")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li data-v-a57e284f>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "chev-left",
        class: "size-3",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`<span aria-current="page" data-v-a57e284f>${ssrInterpolate(__props.title)}</span></li></ol></nav><header class="catalog-hero" data-v-a57e284f><div class="hero-copy" data-v-a57e284f><h1 id="catalog-page-title" data-v-a57e284f>${ssrInterpolate(__props.title)}</h1>`);
      if (__props.description) {
        _push(`<p data-v-a57e284f>${ssrInterpolate(__props.description)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="hero-art" data-v-a57e284f><img${ssrRenderAttr("src", __props.image)} alt="" width="420" height="200" data-v-a57e284f></div></header></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/CatalogPageIntro.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const CatalogPageIntro = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a57e284f"]]);
export {
  CatalogPageIntro as default
};
