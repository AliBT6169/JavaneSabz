import { ref, onUnmounted, onMounted, mergeProps, unref, withCtx, createVNode, withModifiers, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "Categories",
  __ssrInlineRender: true,
  props: ["categoriesData"],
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
      slider.value = document.querySelector("#categories");
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        id: "categories",
        class: "mx-auto overflow-x-scroll"
      }, _attrs))}><div class="flex w-fit text-xs gap-4 mt-4 py-5"><!--[-->`);
      ssrRenderList(__props.categoriesData, (item) => {
        _push(ssrRenderComponent(unref(Pe), {
          href: _ctx.route("categories.products.show", { id: item.id, slug: item.slug }),
          class: "brand-list"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<img${ssrRenderAttr("src", item.icon)} alt="" class="brands-image"${_scopeId}><h3 class="text-sm p-1 bg-gray-600/30 absolute"${_scopeId}></h3>`);
            } else {
              return [
                createVNode("img", {
                  src: item.icon,
                  alt: "",
                  class: "brands-image",
                  onDragstart: withModifiers(() => {
                  }, ["prevent"])
                }, null, 40, ["src", "onDragstart"]),
                createVNode("h3", { class: "text-sm p-1 bg-gray-600/30 absolute" })
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/Categories.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
