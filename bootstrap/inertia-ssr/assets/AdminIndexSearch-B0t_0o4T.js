import { defineComponent, ref, onMounted, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import { b as useAdminStore } from "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AdminIndexSearch",
  __ssrInlineRender: true,
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const input = ref(null);
    onMounted(() => {
      input.value.focus();
    });
    const searchWord = ref(useAdminStore().searchWord);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-36 sm:w-48 h-8 rounded-full relative overflow-hidden border border-gray-700/40" }, _attrs))}><input${ssrRenderAttr("value", searchWord.value)} type="text" class="size-full text-sm border-none focus:ring-0 pl-8 bg-white/80 dark:bg-gray-800/50"><div class="bg-adminColor2 h-full px-2 absolute left-0 top-0 flex items-center justify-center cursor-pointer">`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "search",
        class: "size-4"
      }, null, _parent));
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/AdminIndexSearch.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
