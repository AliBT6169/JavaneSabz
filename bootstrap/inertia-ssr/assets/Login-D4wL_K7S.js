import { ref, computed, onBeforeUnmount, mergeProps, withCtx, unref, openBlock, createBlock, toDisplayString, createCommentVNode, createVNode, withModifiers, Fragment, useSSRContext, nextTick } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr } from "vue/server-renderer";
import axios from "axios";
import { C, e as errorMessage } from "../ssr.js";
import StoreSignInLayout from "./StoreSignInLayout-CKOr-wnM.js";
import SignInField from "./SignInField-PfGuRzu6.js";
import { router } from "@inertiajs/core";
import "node:http";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "./svg-component-D8Gz7d17.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "Login",
  __ssrInlineRender: true,
  props: { status: String },
  setup(__props) {
    const step = ref("mobile");
    const mobile = ref("");
    const mobileError = ref("");
    const sending = ref(false);
    const remaining = ref(0);
    const verification = C({ mobile: "", code: "", name: "", full_name: "" });
    const number = new Intl.NumberFormat("fa-IR", { useGrouping: false });
    let clock;
    let otpRequest;
    const smsRequest = new AbortController();
    const title = computed(() => step.value === "register" ? "ساخت حساب کاربری" : "ورود به حساب کاربری");
    const description = computed(() => step.value === "mobile" ? "شمارهٔ همراهتان را وارد کنید تا کد ورود را برایتان بفرستیم." : "کد پنج‌رقمی ارسال‌شده به شمارهٔ " + verification.mobile.replace(/[0-9]/g, (digit) => number.format(Number(digit))) + " را وارد کنید.");
    function asciiDigits(value) {
      const digits = "۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩";
      return value.replace(/[۰-۹٠-٩]/g, (digit) => String(digits.indexOf(digit) % 10));
    }
    function startTimer() {
      clearInterval(clock);
      const expiresAt = Date.now() + 12e4;
      remaining.value = 120;
      clock = setInterval(() => {
        remaining.value = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1e3));
        if (!remaining.value) clearInterval(clock);
      }, 1e3);
    }
    async function listenForCode() {
      otpRequest == null ? void 0 : otpRequest.abort();
      if (!("OTPCredential" in window)) return;
      otpRequest = new AbortController();
      try {
        const credential = await navigator.credentials.get({ otp: { transport: ["sms"] }, signal: otpRequest.signal });
        if ((credential == null ? void 0 : credential.code) && !verification.code) verification.code = credential.code;
      } catch {
      }
    }
    async function sendCode() {
      if (sending.value || verification.processing) return;
      const phone = step.value === "mobile" ? asciiDigits(mobile.value.trim()) : verification.mobile;
      mobileError.value = "";
      if (!/^09[0-9]{9}$/.test(phone)) {
        mobileError.value = "شمارهٔ همراه را با ۰۹ و به‌صورت ۱۱ رقمی وارد کنید.";
        return;
      }
      sending.value = true;
      try {
        const { data } = await axios.post(route("sendLoginSMSCode"), { mobile: phone }, { signal: smsRequest.signal });
        if (data.status === 50) {
          router.visit(route("adminLogin"));
          return;
        }
        verification.mobile = data.mobile;
        verification.reset("code");
        verification.clearErrors();
        step.value = data.user_exists ? "verify" : "register";
        startTimer();
        nextTick(() => {
          var _a;
          return (_a = document.getElementById(step.value === "register" ? "login-name" : "login-code")) == null ? void 0 : _a.focus();
        });
        listenForCode();
      } catch (error) {
        if (!smsRequest.signal.aborted) mobileError.value = errorMessage(error);
      } finally {
        sending.value = false;
      }
    }
    function editMobile() {
      otpRequest == null ? void 0 : otpRequest.abort();
      verification.reset();
      verification.clearErrors();
      mobileError.value = "";
      step.value = "mobile";
      nextTick(() => {
        var _a;
        return (_a = document.getElementById("login-mobile")) == null ? void 0 : _a.focus();
      });
    }
    function submit() {
      if (step.value === "mobile") {
        sendCode();
        return;
      }
      if (sending.value || verification.processing) return;
      verification.code = asciiDigits(verification.code.trim());
      if (!/^[0-9]{5}$/.test(verification.code)) {
        verification.setError("code", "کد ورود باید پنج‌رقمی باشد.");
        return;
      }
      verification.post(route("sendVerificationCode"));
    }
    onBeforeUnmount(() => {
      clearInterval(clock);
      smsRequest.abort();
      otpRequest == null ? void 0 : otpRequest.abort();
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(StoreSignInLayout, mergeProps({
        title: title.value,
        description: description.value
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (__props.status) {
              _push2(`<p class="signin-link" role="status"${_scopeId}>${ssrInterpolate(__props.status)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<form class="signin-form"${ssrRenderAttr("aria-busy", sending.value || unref(verification).processing)}${_scopeId}>`);
            if (step.value === "mobile") {
              _push2(ssrRenderComponent(SignInField, {
                id: "login-mobile",
                name: "mobile",
                modelValue: mobile.value,
                "onUpdate:modelValue": ($event) => mobile.value = $event,
                label: "شمارهٔ همراه",
                type: "tel",
                inputmode: "numeric",
                autocomplete: "tel-national",
                maxlength: "11",
                dir: "ltr",
                placeholder: "۰۹۱۲۳۴۵۶۷۸۹",
                error: mobileError.value,
                required: ""
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!--[-->`);
              if (mobileError.value || unref(verification).errors.mobile) {
                _push2(`<p class="signin-error" role="alert"${_scopeId}>${ssrInterpolate(mobileError.value || unref(verification).errors.mobile)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              if (step.value === "register") {
                _push2(`<!--[-->`);
                _push2(ssrRenderComponent(SignInField, {
                  id: "login-name",
                  name: "name",
                  modelValue: unref(verification).name,
                  "onUpdate:modelValue": ($event) => unref(verification).name = $event,
                  label: "نام کاربری به انگلیسی",
                  autocomplete: "username",
                  maxlength: "20",
                  dir: "ltr",
                  error: unref(verification).errors.name,
                  required: ""
                }, null, _parent2, _scopeId));
                _push2(ssrRenderComponent(SignInField, {
                  id: "login-full-name",
                  name: "full_name",
                  modelValue: unref(verification).full_name,
                  "onUpdate:modelValue": ($event) => unref(verification).full_name = $event,
                  label: "نام و نام خانوادگی",
                  autocomplete: "name",
                  maxlength: "60",
                  error: unref(verification).errors.full_name,
                  required: ""
                }, null, _parent2, _scopeId));
                _push2(`<!--]-->`);
              } else {
                _push2(`<!---->`);
              }
              _push2(ssrRenderComponent(SignInField, {
                id: "login-code",
                name: "code",
                modelValue: unref(verification).code,
                "onUpdate:modelValue": ($event) => unref(verification).code = $event,
                label: "کد یک‌بار مصرف",
                inputmode: "numeric",
                autocomplete: "one-time-code",
                maxlength: "5",
                dir: "ltr",
                error: unref(verification).errors.code,
                required: ""
              }, null, _parent2, _scopeId));
              _push2(`<div class="flex flex-wrap items-center justify-between gap-x-3"${_scopeId}><button type="button" class="signin-link"${ssrIncludeBooleanAttr(sending.value || unref(verification).processing) ? " disabled" : ""}${_scopeId}>ویرایش شماره</button>`);
              if (remaining.value) {
                _push2(`<span class="text-sm text-[var(--signin-muted)]"${_scopeId}>${ssrInterpolate(unref(number).format(remaining.value))} ثانیه تا ارسال دوباره </span>`);
              } else {
                _push2(`<button type="button" class="signin-link"${ssrIncludeBooleanAttr(sending.value || unref(verification).processing) ? " disabled" : ""}${_scopeId}>ارسال دوبارهٔ کد</button>`);
              }
              _push2(`</div><!--]-->`);
            }
            _push2(`<button type="submit" class="signin-submit"${ssrIncludeBooleanAttr(sending.value || unref(verification).processing) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(sending.value ? "در حال ارسال کد…" : unref(verification).processing ? "در حال بررسی…" : step.value === "mobile" ? "دریافت کد ورود" : step.value === "register" ? "ساخت حساب" : "ورود به حساب")}</button></form>`);
          } else {
            return [
              __props.status ? (openBlock(), createBlock("p", {
                key: 0,
                class: "signin-link",
                role: "status"
              }, toDisplayString(__props.status), 1)) : createCommentVNode("", true),
              createVNode("form", {
                class: "signin-form",
                "aria-busy": sending.value || unref(verification).processing,
                onSubmit: withModifiers(submit, ["prevent"])
              }, [
                step.value === "mobile" ? (openBlock(), createBlock(SignInField, {
                  key: 0,
                  id: "login-mobile",
                  name: "mobile",
                  modelValue: mobile.value,
                  "onUpdate:modelValue": ($event) => mobile.value = $event,
                  label: "شمارهٔ همراه",
                  type: "tel",
                  inputmode: "numeric",
                  autocomplete: "tel-national",
                  maxlength: "11",
                  dir: "ltr",
                  placeholder: "۰۹۱۲۳۴۵۶۷۸۹",
                  error: mobileError.value,
                  required: ""
                }, null, 8, ["modelValue", "onUpdate:modelValue", "error"])) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                  mobileError.value || unref(verification).errors.mobile ? (openBlock(), createBlock("p", {
                    key: 0,
                    class: "signin-error",
                    role: "alert"
                  }, toDisplayString(mobileError.value || unref(verification).errors.mobile), 1)) : createCommentVNode("", true),
                  step.value === "register" ? (openBlock(), createBlock(Fragment, { key: 1 }, [
                    createVNode(SignInField, {
                      id: "login-name",
                      name: "name",
                      modelValue: unref(verification).name,
                      "onUpdate:modelValue": ($event) => unref(verification).name = $event,
                      label: "نام کاربری به انگلیسی",
                      autocomplete: "username",
                      maxlength: "20",
                      dir: "ltr",
                      error: unref(verification).errors.name,
                      required: ""
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "error"]),
                    createVNode(SignInField, {
                      id: "login-full-name",
                      name: "full_name",
                      modelValue: unref(verification).full_name,
                      "onUpdate:modelValue": ($event) => unref(verification).full_name = $event,
                      label: "نام و نام خانوادگی",
                      autocomplete: "name",
                      maxlength: "60",
                      error: unref(verification).errors.full_name,
                      required: ""
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "error"])
                  ], 64)) : createCommentVNode("", true),
                  createVNode(SignInField, {
                    id: "login-code",
                    name: "code",
                    modelValue: unref(verification).code,
                    "onUpdate:modelValue": ($event) => unref(verification).code = $event,
                    label: "کد یک‌بار مصرف",
                    inputmode: "numeric",
                    autocomplete: "one-time-code",
                    maxlength: "5",
                    dir: "ltr",
                    error: unref(verification).errors.code,
                    required: ""
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "error"]),
                  createVNode("div", { class: "flex flex-wrap items-center justify-between gap-x-3" }, [
                    createVNode("button", {
                      type: "button",
                      class: "signin-link",
                      disabled: sending.value || unref(verification).processing,
                      onClick: editMobile
                    }, "ویرایش شماره", 8, ["disabled"]),
                    remaining.value ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: "text-sm text-[var(--signin-muted)]"
                    }, toDisplayString(unref(number).format(remaining.value)) + " ثانیه تا ارسال دوباره ", 1)) : (openBlock(), createBlock("button", {
                      key: 1,
                      type: "button",
                      class: "signin-link",
                      disabled: sending.value || unref(verification).processing,
                      onClick: sendCode
                    }, "ارسال دوبارهٔ کد", 8, ["disabled"]))
                  ])
                ], 64)),
                createVNode("button", {
                  type: "submit",
                  class: "signin-submit",
                  disabled: sending.value || unref(verification).processing
                }, toDisplayString(sending.value ? "در حال ارسال کد…" : unref(verification).processing ? "در حال بررسی…" : step.value === "mobile" ? "دریافت کد ورود" : step.value === "register" ? "ساخت حساب" : "ورود به حساب"), 9, ["disabled"])
              ], 40, ["aria-busy"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Auth/Login.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
