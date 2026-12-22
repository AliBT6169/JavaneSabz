import { ref, onMounted, onBeforeUnmount, unref, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderClass, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain } from "vue/server-renderer";
import _sfc_main$3 from "./AdminInput-B_6PSwEv.js";
import _sfc_main$2 from "./svg-component-D8Gz7d17.js";
import _sfc_main$4 from "./AdminActiveDeActiveInput-CpPYXX90.js";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
const _sfc_main = {
  __name: "ProductVariationModal",
  __ssrInlineRender: true,
  props: {
    variation_data: null,
    component_index: null
  },
  emits: {
    dataSend: null,
    delete: null
  },
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const images = new FormData();
    const VariationImages = ref([]);
    const loading = ref(false);
    const variationData = ref({
      id: props.variation_data.id ?? -1,
      size: props.variation_data.value ?? "",
      passedImages: props.variation_data.images ?? [],
      weight: props.variation_data.weight ?? "",
      price: props.variation_data.price ?? "",
      quantity: props.variation_data.quantity ?? "",
      off_sale: props.variation_data.off_sale ?? "",
      is_active: props.variation_data.is_active ?? 1,
      is_special: props.variation_data.is_special !== 0
    });
    const modal = ref("");
    const modal_status = ref(false);
    const modalCloser = (e) => {
      if (!modal.value.contains(e.target) && modal_status.value) {
        modal_status.value = false;
      }
    };
    onMounted(() => {
      document.addEventListener("click", modalCloser);
      setTimeout(() => {
        emit("dataSend", {
          "images": images,
          "data": variationData.value
        });
      }, 500);
    });
    onBeforeUnmount(() => {
      document.removeEventListener("click", modalCloser);
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="${ssrRenderClass([{ "fixed z-50 top-20 size-5/6 py-6 overflow-scroll": modal_status.value }, "size-40 flex !justify-center bg-adminColor2 duration-500 overflow-hidden rounded-xl border"])}"><form class="${ssrRenderClass([{ "hidden": !modal_status.value }, "w-full"])}"><div class="flex gap-5 flex-wrap justify-center">`);
      if (typeof variationData.value.passedImages !== "string") {
        _push(`<!--[-->`);
        ssrRenderList(variationData.value.passedImages, (item, index) => {
          _push(`<label${ssrRenderAttr("for", "variation-image" + index)} class="relative cursor-pointer m-auto duration-300 size-40 rounded-xl border-4 border-adminColor2 dark:border-adminColor3 hover:scale-95 block overflow-hidden group">`);
          _push(ssrRenderComponent(_sfc_main$2, {
            onClick: ($event) => variationData.value.passedImages.splice(index, 1),
            name: "delete",
            class: "bg-black/50 duration-300 p-1 rounded-lg absolute size-7 top-[66px] -right-20 group-hover:right-16"
          }, null, _parent));
          _push(`<input type="file"${ssrRenderAttr("id", "variation-image" + index)} accept=".image/*" class="invisible absolute"><img${ssrRenderAttr("src", item.image)} class="size-full" alt=""></label>`);
        });
        _push(`<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`<!--[-->`);
      ssrRenderList(VariationImages.value, (item, index) => {
        _push(`<label${ssrRenderAttr("for", "variation-image" + index)} class="relative cursor-pointer m-auto duration-300 size-40 rounded-xl border-4 border-adminColor2 dark:border-adminColor3 hover:scale-95 block overflow-hidden group">`);
        _push(ssrRenderComponent(_sfc_main$2, {
          onClick: ($event) => (VariationImages.value.splice(index, 1), unref(images).delete("image" + index)),
          name: "delete",
          class: "bg-black/50 duration-300 p-1 rounded-lg absolute size-7 top-[66px] -right-20 group-hover:right-16"
        }, null, _parent));
        _push(`<input type="file"${ssrRenderAttr("id", "variation-image" + index)} accept="*image/*" class="invisible absolute"><img${ssrRenderAttr("src", item)} class="size-full" alt=""></label>`);
      });
      _push(`<!--]--><label${ssrRenderAttr("for", "add-variation-image" + __props.component_index)} class="relative cursor-pointer m-auto duration-300 size-32 rounded-xl border-4 bg-adminColor3 border-adminColor2 flex justify-center items-center dark:border-adminColor3 hover:scale-95 overflow-hidden"><input type="file"${ssrRenderAttr("id", "add-variation-image" + __props.component_index)} accept="*image/*" class="invisible absolute"><div class="text-6xl text-center">+</div></label></div><div class="p-2 space-y-5 *:space-y-5 md:space-y-0 md:*:space-y-0 md:*:flex *:gap-5 *:justify-center *:w-full"><div class="">`);
      _push(ssrRenderComponent(_sfc_main$3, {
        name: "اندازه",
        modelValue: variationData.value.size,
        "onUpdate:modelValue": ($event) => variationData.value.size = $event
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$3, {
        name: "وزن به KG",
        type: "number",
        modelValue: variationData.value.weight,
        "onUpdate:modelValue": ($event) => variationData.value.weight = $event
      }, null, _parent));
      _push(`</div><div class="">`);
      _push(ssrRenderComponent(_sfc_main$3, {
        name: "تعداد",
        type: "number",
        modelValue: variationData.value.quantity,
        "onUpdate:modelValue": ($event) => variationData.value.quantity = $event
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$3, {
        name: "تخفیف به %",
        modelValue: variationData.value.off_sale,
        "onUpdate:modelValue": ($event) => variationData.value.off_sale = $event
      }, null, _parent));
      _push(`</div><div class="">`);
      _push(ssrRenderComponent(_sfc_main$4, {
        modelValue: variationData.value.is_active,
        "onUpdate:modelValue": ($event) => variationData.value.is_active = $event
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$3, {
        name: "قیمت به تومان",
        type: "number",
        modelValue: variationData.value.price,
        "onUpdate:modelValue": ($event) => variationData.value.price = $event
      }, null, _parent));
      _push(`</div><div class="!block pl-2 !w-fit"><div class="space-y-0.5 text-sm"><div class="px-2">ویژه:</div><div class="admin_inputs flex items-center"><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(variationData.value.is_special) ? ssrLooseContain(variationData.value.is_special, null) : variationData.value.is_special) ? " checked" : ""}></div></div></div></div><div class="gap-5 *:text-center md:flex md:justify-end *:my-2 px-2"><div class="px-12 py-2 rounded-xl duration-300 cursor-pointer border-2 bg-adminColor1 border-adminColor2 dark:bg-adminColor3 dark:border-adminColor4 hover:scale-95 hover:shadow-inner hover:shadow-gray-500">ثبت </div><div class="px-12 w-full py-2 rounded-xl duration-300 cursor-pointer border-2 bg-red-300 border-red-600 dark:bg-red-400 dark:border-red-800 hover:scale-95 hover:shadow-inner hover:shadow-gray-500 md:w-fit"> لغو </div></div></form><div class="${ssrRenderClass([{ "hidden": modal_status.value }, "relative group cursor-pointer m-auto duration-300 size-full rounded-xl border-4 border-adminColor2 dark:border-adminColor3 hover:scale-95 block overflow-hidden"])}">`);
      _push(ssrRenderComponent(_sfc_main$2, {
        onClick: ($event) => emit("delete"),
        name: "delete",
        class: "bg-black/50 duration-300 p-1 rounded-lg absolute size-7 top-2 -left-20 group-hover:left-2"
      }, null, _parent));
      if (variationData.value.passedImages[0] !== void 0 && typeof variationData.value.passedImages[0] !== "string") {
        _push(`<img${ssrRenderAttr("src", variationData.value.passedImages[0].image)} class="size-full" alt="">`);
      } else {
        _push(`<img${ssrRenderAttr("src", VariationImages.value[0] === void 0 ? "/images/default/product.png" : VariationImages.value[0])} class="size-full" alt="">`);
      }
      _push(`</div></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Products/ProductVariationModal.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
