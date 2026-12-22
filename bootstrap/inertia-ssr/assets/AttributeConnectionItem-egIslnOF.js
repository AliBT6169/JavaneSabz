import { ref, onMounted, onBeforeUnmount, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrRenderComponent, ssrRenderList, ssrRenderClass } from "vue/server-renderer";
import axios from "axios";
import _sfc_main$5 from "./AttributeProductVariationItem-q4LFK_Lk.js";
import _sfc_main$4 from "./AttributeProductItem-BEbuIW3_.js";
import _sfc_main$2 from "./AttributeCategoryItem-B-cl3_NN.js";
import _sfc_main$3 from "./AttributeBrandItem-CYqIvYXJ.js";
import _sfc_main$1 from "./AdminInput-B_6PSwEv.js";
import "./svg-component-D8Gz7d17.js";
const _sfc_main = {
  __name: "AttributeConnectionItem",
  __ssrInlineRender: true,
  props: {
    modelName: {
      required: true
    },
    modelValue: {
      required: true
    },
    modelHref: {
      required: true
    }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const searchKeyWord = ref("");
    const filteredData = ref();
    const modal = ref();
    const modal_status = ref(false);
    const data = ref();
    onMounted(async () => {
      document.addEventListener("click", modalCloser);
      axios.get(route(props.modelHref)).then((res) => {
        data.value = res.data;
        filteredData.value = res.data;
      }).catch((err) => {
      });
    });
    const modalCloser = (e) => {
      if (!modal.value.contains(e.target) && modal_status.value) {
        modal_status.value = false;
      }
    };
    onBeforeUnmount(() => {
      document.removeEventListener("click", modalCloser);
    });
    const updateModelValue = (id) => {
      const modelValue = ref(props.modelValue);
      if (modelValue.value.includes(id))
        modelValue.value = modelValue.value.filter((item) => item !== id);
      else
        modelValue.value.push(id);
      emit("update:modelValue", modelValue.value);
    };
    const searchKeyWordChanged = (e) => {
      filteredData.value = data.value.filter((item) => item.name.includes(e));
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["size-40 mt-10 flex !justify-center bg-adminColor2 duration-500 transition-all overflow-hidden rounded-xl border dark:bg-adminColor3", { "fixed z-50 top-20 size-5/6 py-6 overflow-scroll !bg-adminColor1 dark:!bg-adminColor3": modal_status.value }],
        ref_key: "modal",
        ref: modal
      }, _attrs))}>`);
      if (!modal_status.value) {
        _push(`<div class="size-40 rounded-xl border-2 border-current flex justify-center cursor-pointer overflow-hidden items-center">`);
        if (filteredData.value !== void 0) {
          _push(`<div class="relative flex items-center justify-center"><div class="absolute select-none cursor-pointer bg-gray-300/60 py-1 px-3 text-nowrap rounded-lg dark:bg-gray-700/60">${ssrInterpolate(__props.modelName)}</div>`);
          if (filteredData.value[0].icon !== void 0) {
            _push(`<img${ssrRenderAttr("src", filteredData.value[0].icon)} class="size-full" alt="">`);
          } else {
            _push(`<!---->`);
          }
          if (filteredData.value[0].images !== void 0) {
            _push(`<img${ssrRenderAttr("src", filteredData.value[0].images[0].image)} class="size-full" alt="">`);
          } else {
            _push(`<!---->`);
          }
          if (filteredData.value[0].image !== void 0) {
            _push(`<img${ssrRenderAttr("src", filteredData.value[0].image)} class="size-full" alt="">`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<div class="">`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "جستجو",
          modelValue: searchKeyWord.value,
          "onUpdate:modelValue": [($event) => searchKeyWord.value = $event, ($event) => searchKeyWordChanged($event)]
        }, null, _parent));
        if (__props.modelHref.includes("categories")) {
          _push(`<div class="size-full flex flex-wrap justify-center gap-6 p-2 items-center"><!--[-->`);
          ssrRenderList(filteredData.value, (item) => {
            _push(`<div class="${ssrRenderClass([{ "border-2 rounded-xl p-1 border-red-500": __props.modelValue.includes(item.id) }, "border-0 duration-300"])}">`);
            _push(ssrRenderComponent(_sfc_main$2, {
              onClick: ($event) => updateModelValue(item.id),
              category: item
            }, null, _parent));
            _push(`</div>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.modelHref.includes("brands")) {
          _push(`<div class="size-full flex flex-wrap justify-center gap-6 items-center"><!--[-->`);
          ssrRenderList(filteredData.value, (item) => {
            _push(`<div class="${ssrRenderClass([{ "border-2 rounded-xl p-1 border-red-500": __props.modelValue.includes(item.id) }, "border-0 duration-300"])}">`);
            _push(ssrRenderComponent(_sfc_main$3, {
              brand: item,
              onClick: ($event) => updateModelValue(item.id)
            }, null, _parent));
            _push(`</div>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.modelHref.includes("products")) {
          _push(`<div class="size-full flex flex-wrap justify-center gap-6 items-center"><!--[-->`);
          ssrRenderList(filteredData.value, (item) => {
            _push(`<div class="${ssrRenderClass([{ "border-2 rounded-xl p-1 border-red-500": __props.modelValue.includes(item.id) }, "border-0 duration-300"])}">`);
            _push(ssrRenderComponent(_sfc_main$4, {
              product: item,
              onClick: ($event) => updateModelValue(item.id)
            }, null, _parent));
            _push(`</div>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.modelHref.includes("productVariations")) {
          _push(`<div class="size-full flex flex-wrap justify-center gap-6 p-2 items-center"><!--[-->`);
          ssrRenderList(filteredData.value, (item) => {
            _push(`<div class="${ssrRenderClass([{ "border-2 rounded-xl p-1 border-red-500": __props.modelValue.includes(item.id) }, "border-0 duration-300"])}">`);
            _push(ssrRenderComponent(_sfc_main$5, {
              product: item,
              onClick: ($event) => updateModelValue(item.id)
            }, null, _parent));
            _push(`</div>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/AttributeConnectionItem.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
