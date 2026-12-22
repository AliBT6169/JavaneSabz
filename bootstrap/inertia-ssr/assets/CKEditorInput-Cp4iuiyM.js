import { defineAsyncComponent, ref, useModel, onMounted, createVNode, resolveDynamicComponent, unref, mergeProps, useSSRContext } from "vue";
import { ssrRenderVNode } from "vue/server-renderer";
const _sfc_main = {
  __name: "CKEditorInput",
  __ssrInlineRender: true,
  props: {
    "modelValue": {},
    "modelModifiers": {}
  },
  emits: ["update:modelValue"],
  setup(__props) {
    const editor = defineAsyncComponent(() => import("@mayasabha/ckeditor4-vue3").then((module) => module.component));
    const mounted = ref(false);
    const model = useModel(__props, "modelValue");
    onMounted(() => {
      mounted.value = true;
    });
    return (_ctx, _push, _parent, _attrs) => {
      if (mounted.value) {
        ssrRenderVNode(_push, createVNode(resolveDynamicComponent(unref(editor)), mergeProps({
          modelValue: model.value,
          "onUpdate:modelValue": ($event) => model.value = $event,
          config: { language: "fa" }
        }, _attrs), null), _parent);
      } else {
        _push(`<!---->`);
      }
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
