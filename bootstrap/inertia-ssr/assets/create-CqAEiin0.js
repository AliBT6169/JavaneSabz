import { ref, withCtx, createVNode, withModifiers, useSSRContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
import { c as useToast, e as errorMessage } from "../ssr.js";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$2 from "./LoadingComponent-DA78cC7l.js";
import _sfc_main$3 from "./AdminTextArea-BptYrQik.js";
import _sfc_main$4 from "./Admin-Button-BJNHb7jI.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./AdminHeader-BQnq3nTG.js";
import "./DarkLight-D4LHBIHJ.js";
import "./svg-component-D8Gz7d17.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./MailModal-CkkIlOmP.js";
import "./AdminSideBar-CP-7sOni.js";
import "./AdminSidbarItem-BL4pCIjw.js";
const _sfc_main = {
  __name: "create",
  __ssrInlineRender: true,
  setup(__props) {
    const smsForm = ref({
      message: ""
    });
    const loading = ref(false);
    const sendSMS = async () => {
      loading.value = true;
      await axios.post(route("admin.sms.store"), smsForm.value).then((response) => {
        loading.value = false;
        useToast().success("پیام برای گیرندگان دارای رضایت در صف قرار گرفت.");
      }).catch((error) => {
        loading.value = false;
        useToast().error(errorMessage(error));
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, { loading: loading.value }, null, _parent2, _scopeId));
            _push2(`<div class="space-y-5"${_scopeId}><p class="text-lg font-bold text-center"${_scopeId}>ارسال پیام برای کاربران دارای رضایت</p><form class="space-y-5"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$3, {
              label: "متن پیام :",
              modelValue: smsForm.value.message,
              "onUpdate:modelValue": ($event) => smsForm.value.message = $event
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$4, {
              type: "submit",
              text: "ارسال",
              disabled: loading.value
            }, null, _parent2, _scopeId));
            _push2(`</form></div>`);
          } else {
            return [
              createVNode(_sfc_main$2, { loading: loading.value }, null, 8, ["loading"]),
              createVNode("div", { class: "space-y-5" }, [
                createVNode("p", { class: "text-lg font-bold text-center" }, "ارسال پیام برای کاربران دارای رضایت"),
                createVNode("form", {
                  onSubmit: withModifiers(sendSMS, ["prevent"]),
                  class: "space-y-5"
                }, [
                  createVNode(_sfc_main$3, {
                    label: "متن پیام :",
                    modelValue: smsForm.value.message,
                    "onUpdate:modelValue": ($event) => smsForm.value.message = $event
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(_sfc_main$4, {
                    type: "submit",
                    text: "ارسال",
                    disabled: loading.value
                  }, null, 8, ["disabled"])
                ], 32)
              ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/SMS/create.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
