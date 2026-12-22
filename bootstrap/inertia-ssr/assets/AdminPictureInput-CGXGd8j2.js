import { ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { ref, useSSRContext } from "vue";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
import "./svg-component-D8Gz7d17.js";
const _sfc_main = {
  __name: "AdminPictureInput",
  __ssrInlineRender: true,
  props: {
    modelValue: "",
    myKey: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const loading = ref(false);
    const showingImage = ref(props.modelValue === "" ? "/images/default/product.png" : props.modelValue);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<label${ssrRenderAttr("for", "image" + __props.myKey)} class="mb-4 cursor-pointer m-auto duration-300 size-40 rounded-full border-4 border-adminColor2 dark:border-adminColor3 hover:scale-95 block overflow-hidden"><input type="file"${ssrRenderAttr("id", "image" + __props.myKey)} accept="image/*" class="invisible absolute"><img${ssrRenderAttr("src", showingImage.value)} class="size-full" alt=""></label><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/AdminPictureInput.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
