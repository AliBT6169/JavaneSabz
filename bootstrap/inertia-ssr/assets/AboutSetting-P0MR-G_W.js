import { ssrRenderComponent, ssrRenderClass } from "vue/server-renderer";
import { ref, useSSRContext } from "vue";
import _sfc_main$5 from "./Admin-Button-BJNHb7jI.js";
import _sfc_main$3 from "./AdminInput-B_6PSwEv.js";
import "./ToastWarning-kOxz3Ro_.js";
import "../ssr.js";
import _sfc_main$2 from "./AdminPictureInput-CGXGd8j2.js";
import _sfc_main$4 from "./AdminTextArea-BptYrQik.js";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
import "./svg-component-D8Gz7d17.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "AboutSetting",
  __ssrInlineRender: true,
  props: {
    settings: Object,
    is_active: Boolean
  },
  setup(__props) {
    const props = __props;
    const form = ref({
      address: props.settings.address ?? "",
      phone: props.settings.phone ?? "",
      email: props.settings.email ?? "",
      about: props.settings.about ?? "",
      facebook: props.settings.facebook ?? "",
      twitter: props.settings.twitter ?? "",
      instagram: props.settings.instagram ?? "",
      youtube: props.settings.youtube ?? "",
      telegram: props.settings.telegram ?? "",
      whatsapp: props.settings.whatsapp ?? "",
      eta: props.settings.eta ?? ""
    });
    const loading = ref(false);
    const icon = ref(props.settings.icon);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="${ssrRenderClass([{ "opacity-0 top-[-1000px] invisible": !__props.is_active }, "adminSettingPagesDesign"])}"><form class="pb-20">`);
      _push(ssrRenderComponent(_sfc_main$2, {
        modelValue: icon.value,
        "onUpdate:modelValue": ($event) => icon.value = $event
      }, null, _parent));
      _push(`<div class="space-y-5 md:flex md:flex-wrap md:gap-5 md:*:w-[45%] md:space-y-0 md:justify-center">`);
      _push(ssrRenderComponent(_sfc_main$3, {
        name: "شماره تماس ",
        modelValue: form.value.phone,
        "onUpdate:modelValue": ($event) => form.value.phone = $event
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$3, {
        name: "ایمیل ",
        modelValue: form.value.email,
        "onUpdate:modelValue": ($event) => form.value.email = $event
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$3, {
        name: "ایتا ",
        modelValue: form.value.eta,
        "onUpdate:modelValue": ($event) => form.value.eta = $event
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$3, {
        name: "فیس بوک ",
        modelValue: form.value.facebook,
        "onUpdate:modelValue": ($event) => form.value.facebook = $event
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$3, {
        name: "توییتر ",
        modelValue: form.value.twitter,
        "onUpdate:modelValue": ($event) => form.value.twitter = $event
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$3, {
        name: "اینستاگرام ",
        modelValue: form.value.instagram,
        "onUpdate:modelValue": ($event) => form.value.instagram = $event
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$3, {
        name: "یوتیوب ",
        modelValue: form.value.youtube,
        "onUpdate:modelValue": ($event) => form.value.youtube = $event
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$3, {
        name: "تلگرام ",
        modelValue: form.value.telegram,
        "onUpdate:modelValue": ($event) => form.value.telegram = $event
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$3, {
        name: "واتساپ ",
        modelValue: form.value.whatsapp,
        "onUpdate:modelValue": ($event) => form.value.whatsapp = $event
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$4, {
        label: "آدرس",
        modelValue: form.value.address,
        "onUpdate:modelValue": ($event) => form.value.address = $event
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$4, {
        label: "درباره :",
        modelValue: form.value.about,
        "onUpdate:modelValue": ($event) => form.value.about = $event
      }, null, _parent));
      _push(`<div class="space-y-5 justify-end !w-full md:flex md:gap-5 *:md:w-48 md:space-y-0">`);
      _push(ssrRenderComponent(_sfc_main$5, {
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Settings/AboutSetting.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
