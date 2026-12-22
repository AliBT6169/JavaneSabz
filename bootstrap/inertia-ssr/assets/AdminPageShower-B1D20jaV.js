import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate } from "vue/server-renderer";
const _sfc_main = {
  __name: "AdminPageShower",
  __ssrInlineRender: true,
  props: {
    PageName: {
      type: String,
      required: true
    },
    PageCount: {
      type: Object
    }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "text-xl w-full m-auto *:text-center *:py-0.5" }, _attrs))}><div class="border-b-4 border-x-4 border-adminColor2 px-6 rounded-full shadow-lg shadow-gray-600">${ssrInterpolate(__props.PageName)}</div>`);
      if (__props.PageCount !== void 0) {
        _push(`<div class="w-fit m-auto px-5 rounded-full shadow-lg shadow-gray-600 border-b-4 border-x-4 border-adminColor2"><span class="">صفحه ${ssrInterpolate(__props.PageCount.currentPage)}</span> از <span class="">${ssrInterpolate(__props.PageCount.from)}</span></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/AdminPageShower.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
