import { defineComponent, ref, withCtx, unref, createVNode, useSSRContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$2 from "./LoadingComponent-DA78cC7l.js";
import TipTapInput from "./TipTapInput-BNmlc__b.js";
import { P as Pe, c as useToast } from "../ssr.js";
import _sfc_main$5 from "./Admin-Button-BJNHb7jI.js";
import _sfc_main$6 from "./ToastWarning-kOxz3Ro_.js";
import axios, { toFormData } from "axios";
import _sfc_main$4 from "./AdminInput-B_6PSwEv.js";
import _sfc_main$3 from "./AdminPictureInput-CGXGd8j2.js";
import { router } from "@inertiajs/core";
import "./AdminHeader-BQnq3nTG.js";
import "./DarkLight-D4LHBIHJ.js";
import "./svg-component-D8Gz7d17.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./MailModal-CkkIlOmP.js";
import "node:http";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "./AdminSideBar-CP-7sOni.js";
import "./AdminSidbarItem-BL4pCIjw.js";
import "@tiptap/vue-3";
import "@tiptap/starter-kit";
import "@tiptap/extension-text-style";
import "@tiptap/extension-color";
import "@tiptap/extension-highlight";
import "@tiptap/extension-table";
import "@tiptap/extension-table-row";
import "@tiptap/extension-table-header";
import "@tiptap/extension-table-cell";
import "@tiptap/extension-text-align";
import "@tiptap/extension-font-family";
import "@tiptap/extension-placeholder";
import "@tiptap/core";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "create",
  __ssrInlineRender: true,
  setup(__props) {
    const loading = ref(false);
    const picture = ref("");
    const form = ref({
      subject: "",
      title: "",
      content: ""
    });
    const saveData = () => {
      const content = {
        component: _sfc_main$6,
        props: {
          message: "آیا مطمعن به ذخیره این سفارش هستید؟"
        },
        listeners: {
          set: async () => {
            loading.value = true;
            const formData = toFormData(form.value);
            if (picture.value !== "")
              formData.append("avatar", picture.value.get("image"));
            else
              formData.append("avatar", picture.value);
            await axios.post(route("admin.courses.store"), formData).then((res) => {
              loading.value = false;
              useToast().success(res.data);
              router.get(route("admin.courses.index"));
            }).catch((err) => {
              loading.value = false;
              useToast().error(err.response.data.message);
            });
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
            _push2(ssrRenderComponent(_sfc_main$3, {
              modelValue: picture.value,
              "onUpdate:modelValue": ($event) => picture.value = $event
            }, null, _parent2, _scopeId));
            _push2(`<div class="space-y-6 py-4 *:w-full *:h-fit md:space-y-0 md:flex md:flex-wrap md:items-center md:justify-center md:gap-5 *:md:w-[45%]"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$4, {
              modelValue: form.value.subject,
              "onUpdate:modelValue": ($event) => form.value.subject = $event,
              name: "موضوع"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$4, {
              modelValue: form.value.title,
              "onUpdate:modelValue": ($event) => form.value.title = $event,
              name: "سرتیتر"
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
            _push2(ssrRenderComponent(TipTapInput, {
              content: form.value.content,
              "onUpdate:content": ($event) => form.value.content = $event
            }, null, _parent2, _scopeId));
            _push2(`<div class="space-y-2 md:space-y-0 md:flex md:gap-4 md:justify-end md:!w-[90%]"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$5, {
              type: "submit",
              onClick: saveData,
              text: "ثبت"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Pe), {
              class: "block",
              href: _ctx.route("admin.courses.index")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$5, {
                    type: "cancel",
                    text: "لغو"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$5, {
                      type: "cancel",
                      text: "لغو"
                    })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode(_sfc_main$2, { loading: loading.value }, null, 8, ["loading"]),
              createVNode(_sfc_main$3, {
                modelValue: picture.value,
                "onUpdate:modelValue": ($event) => picture.value = $event
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              createVNode("div", { class: "space-y-6 py-4 *:w-full *:h-fit md:space-y-0 md:flex md:flex-wrap md:items-center md:justify-center md:gap-5 *:md:w-[45%]" }, [
                createVNode(_sfc_main$4, {
                  modelValue: form.value.subject,
                  "onUpdate:modelValue": ($event) => form.value.subject = $event,
                  name: "موضوع"
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                createVNode(_sfc_main$4, {
                  modelValue: form.value.title,
                  "onUpdate:modelValue": ($event) => form.value.title = $event,
                  name: "سرتیتر"
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ]),
              createVNode(TipTapInput, {
                content: form.value.content,
                "onUpdate:content": ($event) => form.value.content = $event
              }, null, 8, ["content", "onUpdate:content"]),
              createVNode("div", { class: "space-y-2 md:space-y-0 md:flex md:gap-4 md:justify-end md:!w-[90%]" }, [
                createVNode(_sfc_main$5, {
                  type: "submit",
                  onClick: saveData,
                  text: "ثبت"
                }),
                createVNode(unref(Pe), {
                  class: "block",
                  href: _ctx.route("admin.courses.index")
                }, {
                  default: withCtx(() => [
                    createVNode(_sfc_main$5, {
                      type: "cancel",
                      text: "لغو"
                    })
                  ]),
                  _: 1
                }, 8, ["href"])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Courses/create.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
