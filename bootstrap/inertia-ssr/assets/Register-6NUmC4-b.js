import { unref, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderStyle, ssrRenderAttr, ssrRenderClass } from "vue/server-renderer";
import { C, d as de, u as useIndexStore, P as Pe } from "../ssr.js";
import _sfc_main$2 from "./Input-BT2-Bbv0TTV3.js";
import ButtonBT2 from "./ButtonBT2-DlW6E_nf.js";
import "./CheckBoxBT-B3FfvkFe.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "Register",
  __ssrInlineRender: true,
  setup(__props) {
    const form = C({
      name: "",
      cellphone: "",
      email: "",
      password: "",
      password_confirmation: ""
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(de), { title: "Register" }, null, _parent));
      _push(`<div class="w-screen h-screen bg-cover bg-center" style="${ssrRenderStyle({ "background-image": "url('../../../../images/slider/slider%20(6).jpeg')" })}"><div class="mx-auto flex flex-col gap-10 h-full justify-center items-center w-[20rem] sm:w-[30rem] md:w-[40rem] lg:w-[60rem] xl:w-[80rem]">`);
      _push(ssrRenderComponent(unref(de), { title: "Log in" }, null, _parent));
      _push(`<form class="w-full lg:w-1/2"><div class="w-full bg-defaultColor5 bg-opacity-70 rounded-3xl text-defaultColor7 grid gap-5 pb-6"><div class="flex flex-col items-center border-b-2 border-defaultColor"><div class="upComingAnimation"><img${ssrRenderAttr("src", unref(useIndexStore)().Settings.settings.data.icon)} class="w-28 scale-125" alt=""></div><span class="text-2xl font-black">به خانواده جوانه سبز بپیوندید `);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "like",
        class: "size-5 inline"
      }, null, _parent));
      _push(`</span></div>`);
      _push(ssrRenderComponent(_sfc_main$2, {
        Label: "نام کاربری:",
        type: "text",
        modelValue: unref(form).name,
        "onUpdate:modelValue": ($event) => unref(form).name = $event,
        required: ""
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$2, {
        Label: "شماره همراه:",
        type: "text",
        modelValue: unref(form).cellphone,
        "onUpdate:modelValue": ($event) => unref(form).cellphone = $event,
        required: ""
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$2, {
        Label: "ایمیل:",
        type: "email",
        modelValue: unref(form).email,
        "onUpdate:modelValue": ($event) => unref(form).email = $event,
        required: ""
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$2, {
        Label: "رمز عبور:",
        type: "password",
        modelValue: unref(form).password,
        "onUpdate:modelValue": ($event) => unref(form).password = $event,
        required: ""
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$2, {
        Label: "تائید رمز عبور:",
        type: "password",
        modelValue: unref(form).password_confirmation,
        "onUpdate:modelValue": ($event) => unref(form).password_confirmation = $event,
        required: ""
      }, null, _parent));
      _push(`<div class="px-5 lg:flex gap-5 justify-between w-full items-center"><div class="grid gap-2">`);
      _push(ssrRenderComponent(unref(Pe), { href: "/login" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="${ssrRenderClass([{ "opacity-25": unref(form).processing }, "text-defaultColor7 duration-300 cursor-pointer hover:text-defaultColor underline"])}"${_scopeId}> حساب کاربری دارید؟ </div>`);
          } else {
            return [
              createVNode("div", {
                class: ["text-defaultColor7 duration-300 cursor-pointer hover:text-defaultColor underline", { "opacity-25": unref(form).processing }]
              }, " حساب کاربری دارید؟ ", 2)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="flex justify-center lg:justify-start">`);
      _push(ssrRenderComponent(ButtonBT2, {
        class: ["ms-4 text-defaultColor7", { "opacity-25": unref(form).processing }],
        disabled: unref(form).processing
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` ثبت نام `);
          } else {
            return [
              createTextVNode(" ثبت نام ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></form></div></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Auth/Register.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
