import { defineComponent, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate } from "vue/server-renderer";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "SMSCardComponent",
  __ssrInlineRender: true,
  props: {
    sms: {
      type: Object
    }
  },
  setup(__props) {
    const props = __props;
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full border-2 rounded-xl border-adminColor2 dark:border-adminColor4 p-3" }, _attrs))}><p class="text-sm text-center">تاریخ: ${ssrInterpolate((_a = props.sms) == null ? void 0 : _a.created_at)}</p><p class="w-full text-center">${ssrInterpolate((_b = props.sms) == null ? void 0 : _b.message)}</p></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/SMSCardComponent.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
