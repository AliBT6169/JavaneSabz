import { ref, onMounted, onBeforeUnmount, mergeProps, unref, withCtx, createVNode, withModifiers, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderList, ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import { P as Pe } from "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "Slider1",
  __ssrInlineRender: true,
  props: ["slider1Data"],
  setup(__props) {
    const props = __props;
    const X = ref(0);
    const slide = ref(0);
    const translation = ref(0);
    const drag = ref(false);
    const interval = ref(5e3);
    const sliderWith = ref();
    const sliderParent = ref(null);
    const slider = ref(null);
    const timer = ref();
    onMounted(() => {
      sliderWith.value = sliderParent.value.clientWidth / 16;
      document.addEventListener("mouseup", windowMouseUp);
      if (props.slider1Data.length > 1) timer.value = setInterval(slider_show, interval.value, "forward");
    });
    const slider_show = (movement = "no") => {
      if (movement === "forward") {
        slide.value < props.slider1Data.length - 1 ? slide.value++ : slide.value = 0;
      } else if (movement === "backward") {
        slide.value > 0 ? slide.value-- : slide.value = props.slider1Data.length - 1;
      }
      translation.value = slide.value * sliderWith.value;
    };
    const windowMouseUp = (event) => {
      drag.value = false;
      if (!event.target.classList.contains("slider1")) {
        upd(event);
        slider.value.style.transform = "translateX(" + slide.value * sliderWith.value + "rem)";
      }
    };
    onBeforeUnmount(() => {
      document.removeEventListener("mouseup", windowMouseUp);
      clearInterval(timer.value);
    });
    const upd = (event) => {
      const pageX = event.changedTouches !== void 0 ? event.changedTouches[0].pageX : event.pageX;
      if (slider.value)
        slider.value.style.transitionProperty = "all";
      if (drag.value) {
        if (X.value + sliderWith.value * 16 / 10 < pageX)
          slider_show("forward");
        else if (pageX + sliderWith.value * 16 / 10 < X.value)
          slider_show("backward");
        slider.value.style.transform = "translateX(" + slide.value * sliderWith.value + "rem)";
        if (props.slider1Data.length > 1) timer.value = setInterval(slider_show, interval.value, "forward");
        drag.value = false;
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "sliderParent",
        ref: sliderParent,
        class: "slider1 mx-auto relative flex justify-center items-center mt-1 rounded-2xl w-[20rem] h-40 overflow-hidden cursor-pointer sm:w-[30rem] sm:h-48 md:w-[40rem] md:h-52 lg:w-[60rem] lg:h-80 xl:w-[80rem] xl:h-96"
      }, _attrs))}><div class="flex absolute top-0 right-0 w-fit h-96 duration-500" style="${ssrRenderStyle(`transform: translateX(${translation.value}rem)`)}"><!--[-->`);
      ssrRenderList(props.slider1Data, (item) => {
        _push(ssrRenderComponent(unref(Pe), {
          href: _ctx.route("attributes.show", { id: item.id, slug: item.slug }),
          class: "slider-pages flex relative justify-center items-center"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<img loading="lazy" class="slider1 size-full select-none"${ssrRenderAttr("src", item.image)} alt=""${_scopeId}><p class="select-none w-2/3 bottom-2 text-center text-sm text-black absolute border-2 rounded-2xl bg-gray-50/50 text-current dark:bg-gray-800/50 md:p-3 lg:bottom-16"${_scopeId}>${ssrInterpolate(item.description)}</p>`);
            } else {
              return [
                createVNode("img", {
                  loading: "lazy",
                  class: "slider1 size-full select-none",
                  src: item.image,
                  alt: "",
                  onDragstart: withModifiers(() => {
                  }, ["prevent"])
                }, null, 40, ["src", "onDragstart"]),
                createVNode("p", { class: "select-none w-2/3 bottom-2 text-center text-sm text-black absolute border-2 rounded-2xl bg-gray-50/50 text-current dark:bg-gray-800/50 md:p-3 lg:bottom-16" }, toDisplayString(item.description), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div><div class="select-none slider1 flex justify-between items-center w-full px-4 absolute top-16 sm:top-20 md:top-24 lg:top-32 xl:top-40"><div class="slider-button">`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "chev-right",
        class: "size-6 lg:size-8 xl:size-10"
      }, null, _parent));
      _push(`</div><div class="slider-button">`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "chev-left",
        class: "size-6 lg:size-8 xl:size-10"
      }, null, _parent));
      _push(`</div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/Slider1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
