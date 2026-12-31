import { ref, withCtx, unref, createVNode, withModifiers, useSSRContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$3 from "./AdminInput-B_6PSwEv.js";
import _sfc_main$7 from "./Admin-Button-BJNHb7jI.js";
import { P as Pe, c as useToast } from "../ssr.js";
import _sfc_main$8 from "./ToastWarning-kOxz3Ro_.js";
import _sfc_main$5 from "./AdminStatusInput-NQ5OtZaO.js";
import _sfc_main$6 from "./CKEditorInput-Cp4iuiyM.js";
import { toFormData } from "axios";
import _sfc_main$4 from "./AdminPictureInput-CGXGd8j2.js";
import _sfc_main$2 from "./LoadingComponent-DA78cC7l.js";
import "./AdminHeader-BQnq3nTG.js";
import "./DarkLight-D4LHBIHJ.js";
import "./svg-component-D8Gz7d17.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./MailModal-CkkIlOmP.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "./AdminSideBar-CP-7sOni.js";
import "./AdminSidbarItem-BL4pCIjw.js";
const _sfc_main = {
  __name: "edit",
  __ssrInlineRender: true,
  props: {
    data: {
      type: Object,
      required: true
    }
  },
  setup(__props) {
    const props = __props;
    const icon = ref(props.data.data.icon);
    const form = ref({
      id: props.data.data.id,
      title: props.data.data.title,
      status: Number(props.data.data.status) === 1,
      description: props.data.data.description
    });
    const preview = ref(null);
    const loading = ref(false);
    const sendData = async () => {
      const content = {
        component: _sfc_main$8,
        props: {
          message: "آیا مطمعن به به روز رسانی این بلاگ هستید؟"
        },
        listeners: {
          set: async () => {
            var _a, _b;
            loading.value = true;
            try {
              const formData = toFormData({
                ...form.value,
                status: form.value.status ? "1" : "0"
              }, new FormData());
              const image = icon.value instanceof FormData ? icon.value.get("image") : icon.value;
              formData.append("icon", image);
              const res = await axios.post(route("admin.blogs.update"), formData);
              useToast().success(res.data.message);
              preview.value.innerHTML = res.data.data;
            } catch (err) {
              useToast().error(((_b = (_a = err.response) == null ? void 0 : _a.data) == null ? void 0 : _b.message) ?? "ذخیره تغییرات وبلاگ انجام نشد.");
            } finally {
              loading.value = false;
            }
          }
        }
      };
      const toast = useToast();
      toast.warning(content);
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, { loading: loading.value }, null, _parent2, _scopeId));
            _push2(`<form${_scopeId}><div class="space-y-6 py-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$3, {
              modelValue: form.value.title,
              "onUpdate:modelValue": ($event) => form.value.title = $event,
              class: "!w-60",
              name: "موضوع"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$4, {
              modelValue: icon.value,
              "onUpdate:modelValue": ($event) => icon.value = $event
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$5, {
              name: "وضعیت :",
              modelValue: form.value.status,
              "onUpdate:modelValue": ($event) => form.value.status = $event
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$6, {
              modelValue: form.value.description,
              "onUpdate:modelValue": ($event) => form.value.description = $event
            }, null, _parent2, _scopeId));
            _push2(`<div class="w-full border-2 rounded-xl border-adminColor1 p-4 max-w-full overflow-hidden text-wrap"${_scopeId}></div><div class="space-y-2 md:space-y-0 md:flex md:gap-4 md:justify-end md:!w-[90%]"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$7, {
              type: "submit",
              text: "ثبت"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Pe), {
              class: "block",
              href: _ctx.route("admin.blogs.index")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$7, {
                    type: "cancel",
                    text: "لغو"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$7, {
                      type: "cancel",
                      text: "لغو"
                    })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div></form>`);
          } else {
            return [
              createVNode(_sfc_main$2, { loading: loading.value }, null, 8, ["loading"]),
              createVNode("form", {
                onSubmit: withModifiers(sendData, ["prevent"])
              }, [
                createVNode("div", { class: "space-y-6 py-4" }, [
                  createVNode(_sfc_main$3, {
                    modelValue: form.value.title,
                    "onUpdate:modelValue": ($event) => form.value.title = $event,
                    class: "!w-60",
                    name: "موضوع"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(_sfc_main$4, {
                    modelValue: icon.value,
                    "onUpdate:modelValue": ($event) => icon.value = $event
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(_sfc_main$5, {
                    name: "وضعیت :",
                    modelValue: form.value.status,
                    "onUpdate:modelValue": ($event) => form.value.status = $event
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(_sfc_main$6, {
                    modelValue: form.value.description,
                    "onUpdate:modelValue": ($event) => form.value.description = $event
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode("div", {
                    ref_key: "preview",
                    ref: preview,
                    class: "w-full border-2 rounded-xl border-adminColor1 p-4 max-w-full overflow-hidden text-wrap"
                  }, null, 512),
                  createVNode("div", { class: "space-y-2 md:space-y-0 md:flex md:gap-4 md:justify-end md:!w-[90%]" }, [
                    createVNode(_sfc_main$7, {
                      type: "submit",
                      text: "ثبت"
                    }),
                    createVNode(unref(Pe), {
                      class: "block",
                      href: _ctx.route("admin.blogs.index")
                    }, {
                      default: withCtx(() => [
                        createVNode(_sfc_main$7, {
                          type: "cancel",
                          text: "لغو"
                        })
                      ]),
                      _: 1
                    }, 8, ["href"])
                  ])
                ])
              ], 32)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Blogs/edit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
