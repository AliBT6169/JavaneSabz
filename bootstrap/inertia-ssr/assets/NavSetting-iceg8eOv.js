import { ssrRenderComponent, ssrRenderClass, ssrRenderList } from "vue/server-renderer";
import { ref, useSSRContext } from "vue";
import "./Admin-Button-BJNHb7jI.js";
import "./ToastWarning-kOxz3Ro_.js";
import "../ssr.js";
import _sfc_main$2 from "./NavSettingItem-5O4z1Xgt.js";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
import "./svg-component-D8Gz7d17.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./AdminActiveDeActiveInput-CpPYXX90.js";
import "./NavItemSelectionModal-Ce-MKP70.js";
import "./AttributeItem-DHh9wNyM.js";
const _sfc_main = {
  __name: "NavSetting",
  __ssrInlineRender: true,
  props: {
    settings: Object,
    is_active: Boolean
  },
  setup(__props) {
    const props = __props;
    const NavSettings = ref(props.settings);
    ref({});
    const loading = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="${ssrRenderClass([{ "opacity-0 top-[-1000px] invisible": !__props.is_active }, "adminSettingPagesDesign"])}"><form class="pb-20"><div class="flex flex-wrap gap-5 justify-center"><!--[-->`);
      ssrRenderList(NavSettings.value, (item) => {
        _push(ssrRenderComponent(_sfc_main$2, {
          "my-key": item.id,
          onMove: ($event) => NavSettings.value = $event,
          setting: item
        }, null, _parent));
      });
      _push(`<!--]--></div></form></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Settings/NavSetting.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
