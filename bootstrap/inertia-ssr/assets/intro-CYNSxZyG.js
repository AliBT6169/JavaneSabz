import { ref, onMounted, onUnmounted, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import { u as useIndexStore } from "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "intro",
  __ssrInlineRender: true,
  setup(__props) {
    const isVisible = ref(false);
    let timer;
    onMounted(() => {
      isVisible.value = true;
      timer = setTimeout(() => {
        isVisible.value = false;
      }, 2700);
    });
    onUnmounted(() => clearTimeout(timer));
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c;
      if (isVisible.value) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "top-0 bg-slate-800 bg-opacity-80 z-50 w-screen h-full fixed flex items-center duration-1000 ease-in introView sm:justify-center" }, _attrs))}><div class="flex items-center gap-1 justify-center text-white"><img${ssrRenderAttr("src", (_c = (_b = (_a = unref(useIndexStore)().Settings) == null ? void 0 : _a.settings) == null ? void 0 : _b.data) == null ? void 0 : _c.icon)} class="size-28 sm:size-52" alt=""><div class="w-0.5 h-10 bg-white rounded-full sm:w-2 sm:h-24"></div><div class="flex gap-1 flex-col"><div class="font-[1000] text-lg dark:text-slate-100 flex items-center justify-center sm:text-2xl"> به فروشگاه جوانه سبز خوش آمدید `);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "like",
          class: "fill-none text-red-500 size-12"
        }, null, _parent));
        _push(`</div><div class="text-slate-500 text-sm dark:text-slate-200 sm:text-xl">دوست مهربان کشاورز ها</div></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/intro.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
