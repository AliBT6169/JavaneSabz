import { ssrRenderComponent, ssrRenderClass, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from "vue/server-renderer";
import { ref, useSSRContext } from "vue";
import "./ToastWarning-kOxz3Ro_.js";
import "../ssr.js";
import _sfc_main$2 from "./svg-component-D8Gz7d17.js";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "AdminCommentItem",
  __ssrInlineRender: true,
  props: {
    comment: Object
  },
  setup(__props) {
    const props = __props;
    const loading = ref(false);
    const form = ref({
      id: props.comment.id,
      status: props.comment.approved
    });
    const commentVisibility = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="${ssrRenderClass([{ "space-y-5": commentVisibility.value }, "w-72 rounded-xl overflow-hidden border-2 p-2 border-adminColor1 duration-300 lg:w-full"])}"><div class="space-y-5 justify-between items-center lg:*:flex lg:*:gap-2 *:items-center *:text-center *:m-auto *:w-fit lg:flex lg:space-y-0 lg:*:w-60"><div class=""><img${ssrRenderAttr("src", __props.comment.user.image)} alt="" class="size-20 lg:size-14 rounded-full"><div class="">${ssrInterpolate(__props.comment.user.name)}</div></div><div class="!hidden lg:!block h-10 !w-1 rounded-full bg-gray-700"></div><div class=""><div class="">${ssrInterpolate(__props.comment.created_at)}</div></div><div class="!hidden lg:!block h-10 !w-1 rounded-full bg-gray-700"></div><div class="text-sm"><img${ssrRenderAttr("src", __props.comment.product_variation.image[0].image)} alt="" class="size-14 rounded-full"><div class="space-y-0.5"><div class="">نام محصول :${ssrInterpolate(__props.comment.product_variation.name)}</div><div class="">اندازه محصول :${ssrInterpolate(__props.comment.product_variation.value)}</div></div></div><div class="!hidden lg:!block h-10 !w-1 rounded-full bg-gray-700"></div><div class="flex justify-end select-none"><select name="" id="" class="${ssrRenderClass([{
        "bg-yellow-400": form.value.status === 0,
        "bg-green-500": form.value.status === 1,
        "bg-red-500": form.value.status === 2
      }, "rounded-xl cursor-pointer text-center"])}"><option class="cursor-pointer bg-yellow-400"${ssrIncludeBooleanAttr(form.value.status === 0) ? " selected" : ""} value="0"${ssrIncludeBooleanAttr(Array.isArray(form.value.status) ? ssrLooseContain(form.value.status, "0") : ssrLooseEqual(form.value.status, "0")) ? " selected" : ""}>در انتظار تایید </option><option class="cursor-pointer bg-green-400"${ssrIncludeBooleanAttr(form.value.status === 1) ? " selected" : ""} value="1"${ssrIncludeBooleanAttr(Array.isArray(form.value.status) ? ssrLooseContain(form.value.status, "1") : ssrLooseEqual(form.value.status, "1")) ? " selected" : ""}>تایید شده</option><option class="cursor-pointer bg-red-400"${ssrIncludeBooleanAttr(form.value.status === 2) ? " selected" : ""} value="2"${ssrIncludeBooleanAttr(Array.isArray(form.value.status) ? ssrLooseContain(form.value.status, "2") : ssrLooseEqual(form.value.status, "2")) ? " selected" : ""}>تایید نشده</option></select><div class="!w-fit pl-2">`);
      _push(ssrRenderComponent(_sfc_main$2, {
        name: "arrow-left",
        onClick: ($event) => commentVisibility.value = !commentVisibility.value,
        class: ["cursor-pointer duration-300 size-7", { "-rotate-90": commentVisibility.value }]
      }, null, _parent));
      _push(`</div></div></div><div class="${ssrRenderClass([{ "!h-0 invisible opacity-0": !commentVisibility.value }, "duration-300 h-40 lg:h-20 overflow-y-scroll no-scrollbar"])}"><div class="text-center">${ssrInterpolate(__props.comment.comment)}</div></div></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Comments/AdminCommentItem.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
