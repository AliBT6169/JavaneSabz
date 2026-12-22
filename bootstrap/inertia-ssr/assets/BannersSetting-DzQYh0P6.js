import { ref, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./BannerItemSetting-DTVL6lIT.js";
import "axios";
import "./AttributeItem-DHh9wNyM.js";
import "./svg-component-D8Gz7d17.js";
import "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "./ToastWarning-kOxz3Ro_.js";
import "./LoadingComponent-DA78cC7l.js";
const _sfc_main = {
  __name: "BannersSetting",
  __ssrInlineRender: true,
  props: {
    settings: Object,
    is_active: Boolean
  },
  setup(__props) {
    const props = __props;
    const banners = ref(props.settings);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: [{ "opacity-0 top-[-1000px] invisible": !__props.is_active }, "adminSettingPagesDesign"]
      }, _attrs))}><div class="flex gap-5 items-center justify-center flex-wrap"><!--[-->`);
      ssrRenderList(banners.value, (item, index) => {
        _push(ssrRenderComponent(_sfc_main$1, {
          itemId: item.id,
          key: "banner" + index,
          banner: item,
          modelName: "بنر " + (index + 1)
        }, null, _parent));
      });
      _push(`<!--]--></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Settings/BannersSetting.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
