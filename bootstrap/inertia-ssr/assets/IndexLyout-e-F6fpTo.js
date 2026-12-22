import { computed, watchEffect, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot } from "vue/server-renderer";
import { n as ne, u as useIndexStore } from "../ssr.js";
import Header from "./Header-B2Y0ZlVF.js";
import Navigation from "./navigation-d6MrSvr1.js";
import { F as Footer } from "./Footer-B3--rxBc.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./svg-component-D8Gz7d17.js";
import "./DarkLight-D4LHBIHJ.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./Helper-DTz5p_aX.js";
import "./Favorite-CTF2i9D1.js";
import "./LandingProductCard-oB2myEtF.js";
import "./useProductFavorites-bB469Xhp.js";
import "./searchResultBox-DOSKBbma.js";
import "./connect-modal-C2j4Kryx.js";
const _sfc_main = {
  __name: "IndexLyout",
  __ssrInlineRender: true,
  props: { landing: Boolean, purchaseDock: Boolean, hideHeaderSearch: Boolean, conversation: Boolean },
  setup(__props) {
    const page = ne();
    const settings = computed(() => {
      var _a, _b;
      return ((_b = (_a = page.props.site) == null ? void 0 : _a.settings) == null ? void 0 : _b.data) ?? {};
    });
    const index = useIndexStore();
    watchEffect(() => {
      if (page.props.site) index.setSetting(page.props.site);
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["storefront-frame", { "landing-frame": __props.landing, "with-purchase-dock": __props.purchaseDock, "conversation-frame": __props.conversation }]
      }, _attrs))} data-v-1dccc11f>`);
      if (!__props.conversation) {
        _push(ssrRenderComponent(Header, {
          settings: settings.value,
          "hide-search": __props.hideHeaderSearch
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if (!__props.conversation) {
        _push(ssrRenderComponent(Navigation, null, null, _parent));
      } else {
        _push(`<!---->`);
      }
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      if (!__props.conversation) {
        _push(ssrRenderComponent(Footer, { settings: settings.value }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/IndexLyout.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const IndexLayout = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-1dccc11f"]]);
export {
  IndexLayout as default
};
