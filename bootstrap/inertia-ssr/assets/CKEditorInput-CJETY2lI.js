import { mergeModels, defineAsyncComponent, ref, useModel, shallowRef, onMounted, mergeProps, createVNode, resolveDynamicComponent, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrIncludeBooleanAttr, ssrRenderComponent, ssrRenderVNode } from "vue/server-renderer";
import { c as useToast } from "../ssr.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "CKEditorInput",
  __ssrInlineRender: true,
  props: /* @__PURE__ */ mergeModels({ disabled: Boolean }, {
    "modelValue": {},
    "modelModifiers": {}
  }),
  emits: ["update:modelValue"],
  setup(__props) {
    const editor = defineAsyncComponent(() => import("@mayasabha/ckeditor4-vue3").then((module) => module.component));
    const config = { language: "fa", height: 400, title: "متن وبلاگ" };
    const mounted = ref(false);
    const model = useModel(__props, "modelValue");
    const instance = shallowRef(null);
    ref(null);
    useToast();
    onMounted(() => {
      mounted.value = true;
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-2" }, _attrs))}><input type="file" accept="image/jpeg,image/png,image/gif,image/webp" hidden><button type="button"${ssrIncludeBooleanAttr(__props.disabled || !instance.value) ? " disabled" : ""} class="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-50 sm:text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700">`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "picture",
        class: "size-4 shrink-0",
        "aria-hidden": "true"
      }, null, _parent));
      _push(` افزودن عکس به متن </button>`);
      if (mounted.value) {
        ssrRenderVNode(_push, createVNode(resolveDynamicComponent(unref(editor)), {
          modelValue: model.value,
          "onUpdate:modelValue": ($event) => model.value = $event,
          config,
          "read-only": __props.disabled,
          onReady: ($event) => instance.value = $event
        }, null), _parent);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Form/CKEditorInput.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
