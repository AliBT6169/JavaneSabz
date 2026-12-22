import { mergeProps, unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { C, d as de, u as useIndexStore } from "../ssr.js";
import ButtonBT2 from "./ButtonBT2-DlW6E_nf.js";
import _sfc_main$1 from "./Input-BT2-Bbv0TTV3.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "ForgotPassword",
  __ssrInlineRender: true,
  props: {
    status: {
      type: String
    }
  },
  setup(__props) {
    const form = C({
      email: ""
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "w-screen h-screen bg-cover bg-center",
        style: { "background-image": "url('../../../../images/slider/slider%20(6).jpeg')" }
      }, _attrs))}><div class="mx-auto flex flex-col gap-10 h-full justify-center items-center w-[20rem] sm:w-[30rem] md:w-[40rem] lg:w-[60rem] xl:w-[80rem]">`);
      _push(ssrRenderComponent(unref(de), { title: "Log in" }, null, _parent));
      _push(`<form class="w-full lg:w-1/2"><div class="w-full bg-defaultColor5 bg-opacity-70 rounded-3xl text-defaultColor7 grid gap-5 pb-6"><div class="flex flex-col items-center border-b-2 border-defaultColor"><div class="upComingAnimation"><img${ssrRenderAttr("src", unref(useIndexStore)().Settings.settings.data.icon)} class="w-28 scale-125" alt=""></div><span class="text-2xl font-black">بازیابی رمز عبور</span></div>`);
      if (__props.status === "We have emailed your password reset link.") {
        _push(`<div class="text-center text-defaultColor upComingAnimation font-bold">ما لینک تغییر رمز عبور را برایتان ارسال کردیم</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_sfc_main$1, {
        Label: "ایمیل:",
        type: "email",
        modelValue: unref(form).email,
        "onUpdate:modelValue": ($event) => unref(form).email = $event,
        required: ""
      }, null, _parent));
      _push(`<div class="px-5 lg:flex gap-5 lg:justify-between lg:items-center"><div class="flex justify-center pt-5 lg:justify-start">`);
      _push(ssrRenderComponent(ButtonBT2, {
        class: ["ms-4 text-white", { "opacity-25": unref(form).processing }],
        disabled: unref(form).processing
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` ارسال لینک تغییر رمز عبور `);
          } else {
            return [
              createTextVNode(" ارسال لینک تغییر رمز عبور ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></form></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Auth/ForgotPassword.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
