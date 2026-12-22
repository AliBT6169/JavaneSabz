import { computed, unref, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderClass, ssrRenderAttr, ssrRenderList, ssrInterpolate, ssrRenderSlot } from "vue/server-renderer";
import { n as ne, d as de, P as Pe } from "../ssr.js";
import DarkLight from "./DarkLight-D4LHBIHJ.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./svg-component-D8Gz7d17.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "CheckoutLayout",
  __ssrInlineRender: true,
  props: {
    title: { type: String, required: true },
    step: { type: Number, default: null },
    hasAction: Boolean
  },
  setup(__props) {
    const props = __props;
    const page = ne();
    const logo = computed(() => {
      var _a, _b, _c;
      return ((_c = (_b = (_a = page.props.site) == null ? void 0 : _a.settings) == null ? void 0 : _b.data) == null ? void 0 : _c.icon) || "/images/default/logo.png";
    });
    const steps = [
      { label: "سبد و نشانی", number: "۱" },
      { label: "بازبینی و پرداخت", number: "۲" },
      { label: "نتیجه پرداخت", number: "۳" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(de), { title: __props.title }, null, _parent));
      _push(`<div class="${ssrRenderClass([{ "checkout-with-action": __props.hasAction }, "checkout-shell"])}"><header class="checkout-header">`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("index"),
        class: "checkout-brand"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img${ssrRenderAttr("src", logo.value)} width="40" height="40" alt=""${_scopeId}><strong${_scopeId}>جوانه سبز</strong>`);
          } else {
            return [
              createVNode("img", {
                src: logo.value,
                width: "40",
                height: "40",
                alt: ""
              }, null, 8, ["src"]),
              createVNode("strong", null, "جوانه سبز")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="checkout-header-actions">`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("products.showAll"),
        class: "checkout-text-link"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`فروشگاه`);
          } else {
            return [
              createTextVNode("فروشگاه")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(DarkLight, null, null, _parent));
      _push(`</div></header><main class="checkout-main">`);
      if (__props.step) {
        _push(`<nav aria-label="مراحل خرید" class="checkout-progress"><ol><!--[-->`);
        ssrRenderList(steps, (item, index) => {
          _push(`<li${ssrRenderAttr("aria-current", index + 1 === props.step ? "step" : void 0)}><span class="step-number" aria-hidden="true">${ssrInterpolate(item.number)}</span><span>${ssrInterpolate(item.label)}</span></li>`);
        });
        _push(`<!--]--></ol></nav>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<h1>${ssrInterpolate(__props.title)}</h1>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Checkout/CheckoutLayout.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
