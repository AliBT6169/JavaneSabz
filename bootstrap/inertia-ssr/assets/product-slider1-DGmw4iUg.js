import { ref, onUnmounted, onMounted, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./Product-Ca3nnyt7.js";
import "./svg-component-D8Gz7d17.js";
import "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./ProductShowModal-DlMR1uo-.js";
import "./carousel-CRceHnXD.js";
import "./LoadingComponent-DA78cC7l.js";
const _sfc_main = {
  __name: "product-slider1",
  __ssrInlineRender: true,
  props: ["products"],
  setup(__props) {
    const dragging = ref(false);
    const slider = ref();
    ref();
    const stopDragging = () => {
      dragging.value = false;
    };
    onUnmounted(() => document.removeEventListener("mouseup", stopDragging));
    onMounted(() => {
      document.addEventListener("mouseup", stopDragging);
      slider.value = document.querySelector("#product-slider");
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        id: "product-slider",
        class: "overflow-x-scroll w-full p-10 mx-auto select-none"
      }, _attrs))}><div class="text-nowrap w-fit gap-2 flex"><!--[-->`);
      ssrRenderList(__props.products, (item) => {
        _push(ssrRenderComponent(_sfc_main$1, {
          class: "w-40",
          product: item
        }, null, _parent));
      });
      _push(`<!--]--></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/product-slider1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
