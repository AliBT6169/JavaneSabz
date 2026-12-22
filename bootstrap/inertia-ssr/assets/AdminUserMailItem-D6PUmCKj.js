import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate } from "vue/server-renderer";
const _sfc_main = {
  __name: "AdminUserMailItem",
  __ssrInlineRender: true,
  props: {
    mail: {
      type: Object,
      required: true
    }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "text-sm w-80 h-80 overflow-hidden rounded-xl border-2 border-adminColor2 bg-adminColor1 p-2 space-y-4 dark:bg-adminColor4 md:text-base md:w-96" }, _attrs))}><div class="flex gap-10 justify-between items-center pb-2 border-b"><div class="">نام: ${ssrInterpolate(__props.mail.name)}</div><div class="">شماره: ${ssrInterpolate(__props.mail.phone)}</div></div><div class="text-center">${ssrInterpolate(__props.mail.created_at)}</div><div class="border rounded-xl p-2 dark:text-white space-y-2"><div class="">پیام:</div><p class="text-center h-40 no-scrollbar overflow-y-scroll">${ssrInterpolate(__props.mail.text)}</p></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/UserMails/AdminUserMailItem.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
