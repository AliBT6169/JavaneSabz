import { unref, withCtx, createTextVNode, createVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderSlot } from "vue/server-renderer";
import { d as de, P as Pe } from "../ssr.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "StoreSignInLayout",
  __ssrInlineRender: true,
  props: {
    title: { type: String, required: true },
    description: { type: String, required: true },
    icon: { type: String, default: "person" }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(de), { title: __props.title }, null, _parent));
      _push(`<main class="signin-page" aria-labelledby="signin-title" data-v-6d5695e8><div class="signin-shell" data-v-6d5695e8><div class="signin-toolbar" data-v-6d5695e8><span class="signin-brand" data-v-6d5695e8>جوانه سبز</span>`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("index"),
        class: "signin-back"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` بازگشت به فروشگاه `);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "arrow-left",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createTextVNode(" بازگشت به فروشگاه "),
              createVNode(_sfc_main$1, {
                name: "arrow-left",
                "aria-hidden": "true"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><section class="signin-panel" data-v-6d5695e8><header class="signin-heading" data-v-6d5695e8><span class="signin-mark" aria-hidden="true" data-v-6d5695e8>`);
      _push(ssrRenderComponent(_sfc_main$1, { name: __props.icon }, null, _parent));
      _push(`</span><h1 id="signin-title" data-v-6d5695e8>${ssrInterpolate(__props.title)}</h1><p data-v-6d5695e8>${ssrInterpolate(__props.description)}</p></header><div class="signin-content" data-v-6d5695e8>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div></section><nav class="signin-footer" aria-label="حریم خصوصی و شرایط استفاده" data-v-6d5695e8>`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("privacy-policy")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`حریم خصوصی و امنیت`);
          } else {
            return [
              createTextVNode("حریم خصوصی و امنیت")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("terms-conditions")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`شرایط و خدمات`);
          } else {
            return [
              createTextVNode("شرایط و خدمات")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</nav></div></main><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Auth/StoreSignInLayout.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const StoreSignInLayout = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-6d5695e8"]]);
export {
  StoreSignInLayout as default
};
