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
  __name: "AboutUsSetting",
  __ssrInlineRender: true,
  props: {
    settings: Object,
    is_active: Boolean
  },
  setup(__props) {
    const props = __props;
    const form = ref({
      owner_name: props.settings.owner_name ?? "",
      store_name: props.settings.store_name ?? "",
      description: props.settings.description ?? ""
    });
    const owner_image = ref(props.settings.owner_image);
    const store_image = ref(props.settings.store_image);
    const loading = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="${ssrRenderClass([{ "opacity-0 top-[-1000px] invisible": !__props.is_active }, "adminSettingPagesDesign"])}"><form class="pb-20"><div class="space-y-5 md:flex md:flex-wrap md:gap-5 md:*:w-[45%] md:space-y-0 md:justify-center"><div class="">`);
      _push(ssrRenderComponent(_sfc_main$2, {
        "my-key": "1",
        modelValue: store_image.value,
        "onUpdate:modelValue": ($event) => store_image.value = $event
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$3, {
        name: "نام وبسایت ",
        modelValue: form.value.store_name,
        "onUpdate:modelValue": ($event) => form.value.store_name = $event
      }, null, _parent));
      _push(`</div><div class="">`);
      _push(ssrRenderComponent(_sfc_main$2, {
        "my-key": "2",
        modelValue: owner_image.value,
        "onUpdate:modelValue": ($event) => owner_image.value = $event
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$3, {
        name: "نام صاحب وبسایت ",
        modelValue: form.value.owner_name,
        "onUpdate:modelValue": ($event) => form.value.owner_name = $event
      }, null, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_sfc_main$4, {
        label: "توضیحات :",
        modelValue: form.value.description,
        "onUpdate:modelValue": ($event) => form.value.description = $event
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Settings/AboutUsSetting.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
