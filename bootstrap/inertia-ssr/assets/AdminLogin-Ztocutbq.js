import { ref, mergeProps, withCtx, unref, createVNode, toDisplayString, createTextVNode, withModifiers, openBlock, createBlock, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { C, P as Pe } from "../ssr.js";
import StoreSignInLayout from "./StoreSignInLayout-CKOr-wnM.js";
import SignInField from "./SignInField-PfGuRzu6.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./svg-component-D8Gz7d17.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "AdminLogin",
  __ssrInlineRender: true,
  setup(__props) {
    const form = C({ userName: "", password: "" });
    const showPassword = ref(false);
    function submit() {
      if (form.processing) return;
      form.post(route("adminLoginStore"));
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(StoreSignInLayout, mergeProps({
        icon: "roles",
        title: "ورود به پنل مدیریت",
        description: "نام کاربری و رمز عبور حساب مدیریت را وارد کنید."
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form class="signin-form"${ssrRenderAttr("aria-busy", unref(form).processing)}${_scopeId}>`);
            if (unref(form).errors.message) {
              _push2(`<p class="signin-error" role="alert"${_scopeId}>${ssrInterpolate(unref(form).errors.message)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(ssrRenderComponent(SignInField, {
              id: "admin-username",
              name: "userName",
              modelValue: unref(form).userName,
              "onUpdate:modelValue": ($event) => unref(form).userName = $event,
              label: "نام کاربری",
              dir: "ltr",
              autocomplete: "username",
              maxlength: "255",
              error: unref(form).errors.userName,
              required: ""
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(SignInField, {
              id: "admin-password",
              name: "password",
              modelValue: unref(form).password,
              "onUpdate:modelValue": ($event) => unref(form).password = $event,
              label: "رمز عبور",
              dir: "ltr",
              type: showPassword.value ? "text" : "password",
              autocomplete: "current-password",
              maxlength: "255",
              error: unref(form).errors.password,
              required: ""
            }, {
              action: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<button type="button"${ssrRenderAttr("aria-pressed", showPassword.value)}${ssrRenderAttr("aria-label", showPassword.value ? "پنهان کردن رمز عبور" : "نمایش رمز عبور")}${_scopeId2}>${ssrInterpolate(showPassword.value ? "پنهان" : "نمایش")}</button>`);
                } else {
                  return [
                    createVNode("button", {
                      type: "button",
                      "aria-pressed": showPassword.value,
                      "aria-label": showPassword.value ? "پنهان کردن رمز عبور" : "نمایش رمز عبور",
                      onClick: ($event) => showPassword.value = !showPassword.value
                    }, toDisplayString(showPassword.value ? "پنهان" : "نمایش"), 9, ["aria-pressed", "aria-label", "onClick"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<button type="submit" class="signin-submit"${ssrIncludeBooleanAttr(unref(form).processing) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(unref(form).processing ? "در حال بررسی…" : "ورود به مدیریت")}</button></form>`);
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("login"),
              class: "signin-link justify-self-center"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`ورود به حساب کاربری`);
                } else {
                  return [
                    createTextVNode("ورود به حساب کاربری")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode("form", {
                class: "signin-form",
                "aria-busy": unref(form).processing,
                onSubmit: withModifiers(submit, ["prevent"])
              }, [
                unref(form).errors.message ? (openBlock(), createBlock("p", {
                  key: 0,
                  class: "signin-error",
                  role: "alert"
                }, toDisplayString(unref(form).errors.message), 1)) : createCommentVNode("", true),
                createVNode(SignInField, {
                  id: "admin-username",
                  name: "userName",
                  modelValue: unref(form).userName,
                  "onUpdate:modelValue": ($event) => unref(form).userName = $event,
                  label: "نام کاربری",
                  dir: "ltr",
                  autocomplete: "username",
                  maxlength: "255",
                  error: unref(form).errors.userName,
                  required: ""
                }, null, 8, ["modelValue", "onUpdate:modelValue", "error"]),
                createVNode(SignInField, {
                  id: "admin-password",
                  name: "password",
                  modelValue: unref(form).password,
                  "onUpdate:modelValue": ($event) => unref(form).password = $event,
                  label: "رمز عبور",
                  dir: "ltr",
                  type: showPassword.value ? "text" : "password",
                  autocomplete: "current-password",
                  maxlength: "255",
                  error: unref(form).errors.password,
                  required: ""
                }, {
                  action: withCtx(() => [
                    createVNode("button", {
                      type: "button",
                      "aria-pressed": showPassword.value,
                      "aria-label": showPassword.value ? "پنهان کردن رمز عبور" : "نمایش رمز عبور",
                      onClick: ($event) => showPassword.value = !showPassword.value
                    }, toDisplayString(showPassword.value ? "پنهان" : "نمایش"), 9, ["aria-pressed", "aria-label", "onClick"])
                  ]),
                  _: 1
                }, 8, ["modelValue", "onUpdate:modelValue", "type", "error"]),
                createVNode("button", {
                  type: "submit",
                  class: "signin-submit",
                  disabled: unref(form).processing
                }, toDisplayString(unref(form).processing ? "در حال بررسی…" : "ورود به مدیریت"), 9, ["disabled"])
              ], 40, ["aria-busy"]),
              createVNode(unref(Pe), {
                href: _ctx.route("login"),
                class: "signin-link justify-self-center"
              }, {
                default: withCtx(() => [
                  createTextVNode("ورود به حساب کاربری")
                ]),
                _: 1
              }, 8, ["href"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Auth/AdminLogin.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
