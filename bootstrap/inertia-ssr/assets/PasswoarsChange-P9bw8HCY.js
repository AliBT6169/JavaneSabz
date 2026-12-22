import { ssrRenderComponent, ssrRenderClass } from "vue/server-renderer";
import { ref, useSSRContext } from "vue";
import _sfc_main$2 from "./Admin-Button-BJNHb7jI.js";
import _sfc_main$3 from "./AdminInput-B_6PSwEv.js";
import "./ToastWarning-kOxz3Ro_.js";
import { c as useToast } from "../ssr.js";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
import "./svg-component-D8Gz7d17.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "PasswoarsChange",
  __ssrInlineRender: true,
  props: {
    is_active: Boolean
  },
  setup(__props) {
    const form = ref({
      code: null,
      oldPassword: null,
      password: null,
      password_confirmation: null
    });
    const status = ref(0);
    const loading = ref(false);
    const sendRequest = async () => {
      loading.value = true;
      await axios.post(route("admin.passwordChange.sendVerification")).then((res) => {
        status.value = 1;
        loading.value = false;
      }).catch((err) => {
        useToast().error(err.response.data.message);
        loading.value = false;
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="${ssrRenderClass([{ "opacity-0 top-[-1000px] invisible": !__props.is_active }, "adminSettingPagesDesign"])}">`);
      _push(ssrRenderComponent(_sfc_main$2, {
        class: ["m-auto block translate-y-60 opacity-0 invisible duration-300", { " !translate-y-0 !opacity-100 !visible": status.value === 0 }],
        onClick: sendRequest,
        disabled: loading.value,
        text: "درخواست تغییر رمز عبور"
      }, null, _parent));
      _push(`<form class="${ssrRenderClass([{ "!visible !translate-y-0 !opacity-100": status.value === 1 }, "pb-20 translate-y-60 opacity-0 duration-300 invisible"])}"><div class="space-y-5 md:flex md:flex-wrap md:gap-5 md:*:w-[45%] md:space-y-0 md:justify-center">`);
      _push(ssrRenderComponent(_sfc_main$3, {
        name: "کد ارسال شده",
        modelValue: form.value.code,
        "onUpdate:modelValue": ($event) => form.value.code = $event
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$3, {
        type: "password",
        name: "گذرواژه فعلی",
        modelValue: form.value.oldPassword,
        "onUpdate:modelValue": ($event) => form.value.oldPassword = $event
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$3, {
        type: "password",
        name: "گذرواژه جدید",
        modelValue: form.value.password,
        "onUpdate:modelValue": ($event) => form.value.password = $event
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$3, {
        type: "password",
        name: "تایید گذرواژه جدید",
        modelValue: form.value.password_confirmation,
        "onUpdate:modelValue": ($event) => form.value.password_confirmation = $event
      }, null, _parent));
      _push(`<div class="space-y-5 justify-end !w-full md:flex md:gap-5 *:md:w-48 md:space-y-0">`);
      _push(ssrRenderComponent(_sfc_main$2, {
        type: "submit",
        text: "ثبت اطلاعات"
      }, null, _parent));
      _push(`</div></div></form></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Settings/PasswoarsChange.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
