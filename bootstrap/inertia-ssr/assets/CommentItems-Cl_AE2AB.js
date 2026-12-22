import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
const _sfc_main = {
  __name: "CommentItems",
  __ssrInlineRender: true,
  props: {
    comment: Object
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-2 border-4 rounded-xl p-2 border-defaultColor" }, _attrs))}><div class="flex gap-2 items-center"><div class="size-12 rounded-full overflow-hidden"><img class="size-full"${ssrRenderAttr("src", __props.comment.user_image)} alt="عکس کاربر"></div><div class="font-bold text-base">${ssrInterpolate(__props.comment.user_name)} :</div></div><div class="text-base pr-2 w-full">${ssrInterpolate(__props.comment.comment)}</div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/CommentItems.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
