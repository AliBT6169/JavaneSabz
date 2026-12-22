import { ssrRenderComponent, ssrRenderClass, ssrInterpolate } from "vue/server-renderer";
import _sfc_main$3 from "./svg-component-D8Gz7d17.js";
import _sfc_main$4 from "./AdminActiveDeActiveInput-CpPYXX90.js";
import { ref, useSSRContext } from "vue";
import { c as useToast } from "../ssr.js";
import _sfc_main$2 from "./NavItemSelectionModal-Ce-MKP70.js";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./AttributeItem-DHh9wNyM.js";
import "./ToastWarning-kOxz3Ro_.js";
const _sfc_main = {
  __name: "NavSettingItem",
  __ssrInlineRender: true,
  props: {
    setting: Object,
    myKey: ""
  },
  emits: {
    move: Number
  },
  setup(__props, { emit: __emit }) {
    const props = __props;
    const loading = ref(false);
    const emit = __emit;
    const is_active = ref(props.setting.is_active);
    const is_activeChanged = async () => {
      loading.value = true;
      await axios.patch(route("admin.navSetting.toggle", props.setting.id)).then((res) => {
        loading.value = false;
        useToast().success(res.data);
      }).catch((err) => {
        loading.value = false;
        useToast().error(err.response.data.message);
      });
    };
    const queueChanged = async (e) => {
      loading.value = true;
      await axios.patch(route("admin.navSetting.queueToggle"), {
        id: props.setting.id,
        state: e
      }).then((res) => {
        loading.value = false;
        emit("move", res.data.data);
        useToast().success(res.data.message);
      }).catch((err) => {
        loading.value = false;
        useToast().error(err.response.data.message);
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="border-2 border-adminColor2 p-2 rounded-xl space-y-1"><div class="${ssrRenderClass({ "flex gap-2 items-center justify-center": __props.setting.title === "محصولات" })}"><div class="${ssrRenderClass([{ "!m-0": __props.setting.title === "محصولات" }, "size-6 text-center border-2 border-current rounded-full m-auto"])}">${ssrInterpolate(__props.setting.queue)}</div>`);
      if (__props.setting.title === "محصولات") {
        _push(ssrRenderComponent(_sfc_main$2, {
          "item-id": __props.setting.id,
          "model-name": "تنظیمات"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="flex justify-between items-center"><div class="w-5">`);
      if (__props.setting.queue > 0) {
        _push(ssrRenderComponent(_sfc_main$3, {
          name: "next",
          onClick: ($event) => queueChanged(-1),
          class: "cursor-pointer size-5 rotate-180 duration-300 hover:text-adminColor2 hover:scale-110"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="flex items-center gap-2 border-2 rounded-xl p-2 border-adminColor2">`);
      _push(ssrRenderComponent(_sfc_main$3, {
        name: __props.setting.icon,
        class: "size-7"
      }, null, _parent));
      _push(`<div class="">${ssrInterpolate(__props.setting.title)}</div></div><div class="w-5">`);
      if (__props.setting.queue < 5) {
        _push(ssrRenderComponent(_sfc_main$3, {
          name: "next",
          onClick: ($event) => queueChanged(1),
          class: "cursor-pointer size-5 duration-300 hover:text-adminColor2 hover:scale-110"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
      _push(ssrRenderComponent(_sfc_main$4, {
        class: "text-nowrap",
        modelValue: is_active.value,
        "onUpdate:modelValue": [($event) => is_active.value = $event, is_activeChanged],
        "my-key": __props.myKey
      }, null, _parent));
      _push(`</div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Settings/NavSettingItem.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
