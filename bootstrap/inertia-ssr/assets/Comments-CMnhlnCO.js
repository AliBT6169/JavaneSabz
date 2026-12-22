import { ref, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent } from "vue/server-renderer";
import { a as useAuthStore } from "../ssr.js";
import _sfc_main$1 from "./PanelCommentItem-B0QU5vZp.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "Comments",
  __ssrInlineRender: true,
  setup(__props) {
    const comments = ref(useAuthStore().user.comments);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-wrap justify-center gap-5" }, _attrs))}><!--[-->`);
      ssrRenderList(comments.value, (item) => {
        _push(ssrRenderComponent(_sfc_main$1, { "comment-data": item }, null, _parent));
      });
      _push(`<!--]--></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Profile/Pages/Comments.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
