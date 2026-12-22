import { ref, withCtx, unref, createTextVNode, createVNode, withModifiers, withDirectives, vModelText, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrIncludeBooleanAttr } from "vue/server-renderer";
import axios from "axios";
import { P as Pe, c as useToast, e as errorMessage } from "../ssr.js";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import TipTapInput from "./TipTapInput-BNmlc__b.js";
import { router } from "@inertiajs/core";
import "node:http";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "./AdminHeader-BQnq3nTG.js";
import "./DarkLight-D4LHBIHJ.js";
import "./svg-component-D8Gz7d17.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./MailModal-CkkIlOmP.js";
import "./LoadingComponent-DA78cC7l.js";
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
const _sfc_main = {
  __name: "edit",
  __ssrInlineRender: true,
  props: { course: Object },
  setup(__props) {
    const props = __props;
    const form = ref({ ...props.course.data });
    const avatar = ref(null);
    const busy = ref(false);
    async function save() {
      if (busy.value) return;
      busy.value = true;
      const data = new FormData();
      ["id", "title", "subject", "content"].forEach((key) => data.append(key, form.value[key]));
      data.append("_method", "PUT");
      if (avatar.value) data.append("avatar", avatar.value);
      try {
        await axios.post(route("admin.courses.update"), data);
        router.get(route("admin.courses.index"));
      } catch (error) {
        useToast().error(errorMessage(error));
      } finally {
        busy.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form class="space-y-5 p-5"${_scopeId}><label class="block"${_scopeId}>موضوع<input${ssrRenderAttr("value", form.value.subject)} required maxlength="255" class="block w-full text-black"${_scopeId}></label><label class="block"${_scopeId}>عنوان<input${ssrRenderAttr("value", form.value.title)} required maxlength="255" class="block w-full text-black"${_scopeId}></label><img${ssrRenderAttr("src", __props.course.data.avatar)} alt="تصویر آموزش" class="h-28"${_scopeId}><label class="block"${_scopeId}>تغییر تصویر<input type="file" accept="image/jpeg,image/png,image/webp,image/gif"${_scopeId}></label>`);
            _push2(ssrRenderComponent(TipTapInput, {
              content: form.value.content,
              "onUpdate:content": ($event) => form.value.content = $event
            }, null, _parent2, _scopeId));
            _push2(`<button type="submit"${ssrIncludeBooleanAttr(busy.value) ? " disabled" : ""} class="px-6 py-2 rounded bg-green-700 text-white"${_scopeId}>ذخیره</button>`);
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("admin.courses.index"),
              class: "px-5"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`بازگشت`);
                } else {
                  return [
                    createTextVNode("بازگشت")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</form>`);
          } else {
            return [
              createVNode("form", {
                onSubmit: withModifiers(save, ["prevent"]),
                class: "space-y-5 p-5"
              }, [
                createVNode("label", { class: "block" }, [
                  createTextVNode("موضوع"),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => form.value.subject = $event,
                    required: "",
                    maxlength: "255",
                    class: "block w-full text-black"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, form.value.subject]
                  ])
                ]),
                createVNode("label", { class: "block" }, [
                  createTextVNode("عنوان"),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => form.value.title = $event,
                    required: "",
                    maxlength: "255",
                    class: "block w-full text-black"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, form.value.title]
                  ])
                ]),
                createVNode("img", {
                  src: __props.course.data.avatar,
                  alt: "تصویر آموزش",
                  class: "h-28"
                }, null, 8, ["src"]),
                createVNode("label", { class: "block" }, [
                  createTextVNode("تغییر تصویر"),
                  createVNode("input", {
                    type: "file",
                    accept: "image/jpeg,image/png,image/webp,image/gif",
                    onChange: ($event) => avatar.value = $event.target.files[0]
                  }, null, 40, ["onChange"])
                ]),
                createVNode(TipTapInput, {
                  content: form.value.content,
                  "onUpdate:content": ($event) => form.value.content = $event
                }, null, 8, ["content", "onUpdate:content"]),
                createVNode("button", {
                  type: "submit",
                  disabled: busy.value,
                  class: "px-6 py-2 rounded bg-green-700 text-white"
                }, "ذخیره", 8, ["disabled"]),
                createVNode(unref(Pe), {
                  href: _ctx.route("admin.courses.index"),
                  class: "px-5"
                }, {
                  default: withCtx(() => [
                    createTextVNode("بازگشت")
                  ]),
                  _: 1
                }, 8, ["href"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Courses/edit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
