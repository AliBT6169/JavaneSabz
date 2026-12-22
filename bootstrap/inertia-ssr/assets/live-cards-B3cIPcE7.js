import { ref, unref, mergeProps, withCtx, createVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "live-cards",
  __ssrInlineRender: true,
  props: {
    banner: {
      type: Object,
      required: true
    }
  },
  setup(__props) {
    const pointer_X = ref(0);
    const pointer_Y = ref(0);
    const mouse_Moving = (e) => {
      pointer_X.value = (e.offsetX - e.target.width / 2) / 40;
      pointer_Y.value = (e.offsetY - e.target.height / 2) / 20;
    };
    const mouse_Leaving = () => {
      pointer_X.value = 0;
      pointer_Y.value = 0;
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(Pe), mergeProps({
        href: _ctx.route("attributes.show", { id: __props.banner.id, slug: __props.banner.slug }),
        class: "flex size-full justify-center duration-100 relative items-center cursor-pointer rounded-xl overflow-hidden",
        onMousemove: mouse_Moving,
        onMouseleave: mouse_Leaving,
        style: `transform: perspective(1000px) rotateY(${pointer_X.value}deg) rotateX(${pointer_Y.value}deg)`
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img class="size-full"${ssrRenderAttr("src", __props.banner.icon)}${ssrRenderAttr("alt", __props.banner.title)}${_scopeId}><div class="bg-gray-50/80 absolute p-2 rounded-xl w-60 text-center bottom-10 dark:bg-gray-900/80"${_scopeId}>${ssrInterpolate(__props.banner.title)}</div>`);
          } else {
            return [
              createVNode("img", {
                class: "size-full",
                src: __props.banner.icon,
                alt: __props.banner.title
              }, null, 8, ["src", "alt"]),
              createVNode("div", { class: "bg-gray-50/80 absolute p-2 rounded-xl w-60 text-center bottom-10 dark:bg-gray-900/80" }, toDisplayString(__props.banner.title), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/live-cards.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
