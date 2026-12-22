import { ref, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./SliderSettingItems-BbyiTkc7.js";
import _sfc_main$2 from "./svg-component-D8Gz7d17.js";
import "axios";
import "./AttributeItem-DHh9wNyM.js";
import "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "./ToastWarning-kOxz3Ro_.js";
import "./LoadingComponent-DA78cC7l.js";
const _sfc_main = {
  __name: "SliderSettings",
  __ssrInlineRender: true,
  props: {
    settings: Object,
    is_active: Boolean
  },
  setup(__props) {
    const props = __props;
    const sliders = ref(props.settings);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: [{ "opacity-0 top-[-1000px] invisible": !__props.is_active }, "adminSettingPagesDesign"]
      }, _attrs))}><div class="flex gap-5 items-center justify-center flex-wrap"><!--[-->`);
      ssrRenderList(sliders.value, (item, index) => {
        _push(ssrRenderComponent(_sfc_main$1, {
          onCreated: ($event) => sliders.value[sliders.value.length - 1] = $event,
          slider: item,
          "item-id": item.id,
          "model-name": "اسلایدر" + (index + 1),
          key: "sliderSettingItem" + index
        }, null, _parent));
      });
      _push(`<!--]--><div class="size-40 rounded-xl cursor-pointer border-4 duration-300 border-adminColor2 dark:border-adminColor4 flex justify-center items-center hover:scale-90">`);
      _push(ssrRenderComponent(_sfc_main$2, {
        name: "plus",
        class: "size-30 text-adminColor2 dark:text-adminColor4"
      }, null, _parent));
      _push(`</div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Settings/SliderSettings.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
