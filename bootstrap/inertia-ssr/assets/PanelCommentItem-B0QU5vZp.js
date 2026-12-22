import { mergeProps, unref, withCtx, createVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "PanelCommentItem",
  __ssrInlineRender: true,
  props: {
    commentData: {
      type: Object,
      required: true
    }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-5 rounded-xl border-2 border-defaultColor p-2 *:w-60 *:m-auto dark:border-defaultColor5 h-96 no-scrollbar overflow-y-scroll" }, _attrs))}>`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("ProductShow", { id: __props.commentData.product.id, slug: __props.commentData.product.slug }),
        class: ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img${ssrRenderAttr("src", __props.commentData.product.image[0].image)}${ssrRenderAttr("alt", __props.commentData.product.name)} class="size-60 rounded-xl cursor-pointer duration-300 hover:scale-95"${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                src: __props.commentData.product.image[0].image,
                alt: __props.commentData.product.name,
                class: "size-60 rounded-xl cursor-pointer duration-300 hover:scale-95"
              }, null, 8, ["src", "alt"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="flex gap-2 justify-between items-center text-sm"><div class="">نام : ${ssrInterpolate(__props.commentData.product.name)}</div><div class="">اندازه : ${ssrInterpolate(__props.commentData.product.value)}</div></div><div class="flex text-sm justify-between gap-2 items-center"><div class="">تاریخ: </div><div class="">${ssrInterpolate(__props.commentData.created_at)}</div></div><div class="*:px-10 *:py-2 *:text-center *:rounded-xl *:border-2">`);
      if (__props.commentData.status === 0) {
        _push(`<div class="border-yellow-500 bg-yellow-500/70">در انتظار تایید</div>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.commentData.status === 1) {
        _push(`<div class="border-green-500 bg-green-500/70">تایید شده</div>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.commentData.status === 2) {
        _push(`<div class="border-red-500 bg-red-500/70">رد شده</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="space-y-2"><div class="text-xl font-bold">متن نظر:</div><div class="">${ssrInterpolate(__props.commentData.comment)}</div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Panel/PanelCommentItem.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
