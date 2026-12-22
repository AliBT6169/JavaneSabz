import { ssrRenderComponent, ssrRenderClass, ssrRenderList, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import { ref, useSSRContext } from "vue";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
import "./svg-component-D8Gz7d17.js";
const _sfc_main = {
  __name: "bestBrands",
  __ssrInlineRender: true,
  props: {
    settings: Object,
    is_active: Boolean
  },
  setup(__props) {
    const props = __props;
    const loading = ref(false);
    const bestBrands = ref(props.settings);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="${ssrRenderClass([{ "opacity-0 top-[-1000px] invisible": !__props.is_active }, "adminSettingPagesDesign"])}"><div class="flex gap-5 items-center justify-center flex-wrap"><!--[-->`);
      ssrRenderList(bestBrands.value, (item) => {
        _push(`<div class="${ssrRenderClass([{ "!border-green-500": item.is_best }, "size-[30%] md:size-60 rounded-xl overflow-hidden border-4 border-transparent duration-300 relative flex justify-center"])}"><img${ssrRenderAttr("src", item.icon)} alt="" class="size-full"><div class="w-1/2 absolute bottom-10 p-1 rounded-xl text-center bg-gray-50/50 dark:bg-gray-900/50">${ssrInterpolate(item.name)}</div></div>`);
      });
      _push(`<!--]--></div></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Settings/bestBrands.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
