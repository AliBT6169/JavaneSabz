import { defineComponent, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "LoadingComponent",
  __ssrInlineRender: true,
  props: {
    loading: {
      type: Boolean,
      required: true
    }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["fixed hidden items-center justify-center w-screen h-screen left-0 top-0 z-50 bg-gray-900/20", { "!flex": __props.loading }]
      }, _attrs))}>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "spinner",
        class: "size-20"
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/LoadingComponent.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
