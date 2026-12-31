import { ref, computed, onBeforeUnmount, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, withModifiers, withDirectives, vModelText, vModelRadio, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseEqual } from "vue/server-renderer";
import { c as useToast, P as Pe, e as errorMessage } from "../ssr.js";
import axios from "axios";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$4 from "./ToastWarning-kOxz3Ro_.js";
import _sfc_main$3 from "./CKEditorInput-CJETY2lI.js";
import _sfc_main$2 from "./svg-component-D8Gz7d17.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "./AdminHeader-BQnq3nTG.js";
import "./DarkLight-D4LHBIHJ.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./MailModal-CkkIlOmP.js";
import "./LoadingComponent-DA78cC7l.js";
import "./AdminSideBar-CP-7sOni.js";
import "./AdminSidbarItem-BL4pCIjw.js";
async function appendBlogDescription(formData, description) {
  const template = document.createElement("template");
  template.innerHTML = description;
  const uploads = /* @__PURE__ */ new Map();
  for (const image of template.content.querySelectorAll("img[src]")) {
    const source = image.getAttribute("src");
    if (!/^(?:data:|blob:)/i.test(source)) continue;
    if (!uploads.has(source)) {
      const response = await fetch(source).catch(() => {
        throw new Error("یکی از تصاویر متن در دسترس نیست. آن را دوباره اضافه کنید.");
      });
      const file = await response.blob();
      if (!response.ok || !/^image\/(?:jpeg|png|gif|webp)$/i.test(file.type)) {
        throw new Error("نوع یکی از تصاویر متن قابل ذخیره نیست.");
      }
      if (file.size > 2 * 1024 * 1024) {
        throw new Error("حجم هر تصویر در متن باید حداکثر ۲ مگابایت باشد.");
      }
      const index = uploads.size;
      const extension = file.type.split("/")[1].toLowerCase();
      formData.append(`inline_images[${index}]`, file, `blog-image.${extension}`);
      uploads.set(source, `blog-inline-image:${index}`);
    }
    image.setAttribute("src", uploads.get(source));
  }
  formData.set("description", uploads.size ? template.innerHTML : description);
}
const confirmation = "blog-form-confirmation";
const _sfc_main = {
  __name: "BlogForm",
  __ssrInlineRender: true,
  props: { blog: Object },
  setup(__props) {
    var _a, _b, _c;
    const props = __props;
    const editing = Boolean(props.blog);
    const initial = {
      title: ((_a = props.blog) == null ? void 0 : _a.title) ?? "",
      status: editing ? Number(props.blog.status) === 1 : true,
      description: ((_b = props.blog) == null ? void 0 : _b.description) ?? ""
    };
    const form = ref({ ...initial });
    const savedForm = ref(initial);
    const savedCover = ref(((_c = props.blog) == null ? void 0 : _c.icon) ?? "");
    const savedPreview = ref(null);
    const coverInput = ref(null);
    const cover = ref(null);
    const savedFile = ref(null);
    const coverPreview = ref("");
    const coverBusy = ref(false);
    const coverError = ref("");
    const busy = ref(false);
    const saveError = ref("");
    const toast = useToast();
    const hasChanges = computed(() => cover.value !== savedFile.value || form.value.title !== savedForm.value.title || form.value.status !== savedForm.value.status || form.value.description !== savedForm.value.description);
    function setCover(file) {
      if (coverPreview.value) URL.revokeObjectURL(coverPreview.value);
      cover.value = file;
      coverPreview.value = file ? URL.createObjectURL(file) : "";
      coverError.value = "";
    }
    async function chooseCover(event) {
      const file = event.target.files[0];
      event.target.value = "";
      if (!file) return;
      coverError.value = "";
      coverBusy.value = true;
      try {
        let selected = file;
        if (/\.hei[cf]$/i.test(file.name)) {
          const { default: heic2any } = await import("heic2any");
          const result = await heic2any({ blob: file, toType: "image/jpeg" });
          const image = Array.isArray(result) ? result[0] : result;
          selected = new File([image], file.name.replace(/\.hei[cf]$/i, ".jpg"), { type: "image/jpeg" });
        }
        if (selected.size > 2 * 1024 * 1024) {
          coverError.value = "حجم تصویر شاخص باید حداکثر ۲ مگابایت باشد.";
          return;
        }
        if (coverInput.value) setCover(selected);
      } catch {
        coverError.value = "آماده‌سازی تصویر انجام نشد. تصویر دیگری انتخاب کنید.";
      } finally {
        coverBusy.value = false;
      }
    }
    onBeforeUnmount(() => {
      toast.dismiss(confirmation);
      if (coverPreview.value) URL.revokeObjectURL(coverPreview.value);
    });
    function submit() {
      if (busy.value || coverBusy.value) return;
      saveError.value = "";
      if (!cover.value && !savedCover.value) {
        saveError.value = "تصویر شاخص وبلاگ را انتخاب کنید.";
        return;
      }
      toast.warning({
        component: _sfc_main$4,
        props: { message: editing ? "تغییرات وبلاگ ذخیره شود؟" : "وبلاگ جدید ثبت شود؟" },
        listeners: { set: save }
      }, { id: confirmation });
    }
    async function save() {
      if (busy.value || coverBusy.value || !cover.value && !savedCover.value) return;
      busy.value = true;
      saveError.value = "";
      const submitted = { ...form.value };
      try {
        const data = new FormData();
        data.append("title", submitted.title);
        data.append("status", submitted.status ? "1" : "0");
        data.append("icon", cover.value ?? savedCover.value);
        if (editing) data.append("id", props.blog.id);
        await appendBlogDescription(data, submitted.description);
        const { data: result } = await axios.post(route(editing ? "admin.blogs.update" : "admin.blogs.store"), data);
        form.value.description = result.data;
        savedForm.value = { ...submitted, description: result.data };
        savedPreview.value = result.data;
        if (editing && result.icon) {
          savedCover.value = result.icon;
          setCover(null);
        }
        savedFile.value = cover.value;
        toast.success(result.message);
      } catch (error) {
        saveError.value = axios.isAxiosError(error) ? errorMessage(error) : error.message;
      } finally {
        busy.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<main class="mx-auto max-w-7xl pb-8 text-slate-900 dark:text-slate-100" dir="rtl" aria-labelledby="blog-form-title" data-v-b340e98e${_scopeId}><nav class="mb-3" aria-label="مسیر صفحه" data-v-b340e98e${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("admin.blogs.index"),
              class: "back-link"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$2, {
                    name: "arrow-left",
                    class: "size-4 rotate-180",
                    "aria-hidden": "true"
                  }, null, _parent3, _scopeId2));
                  _push3(` فهرست وبلاگ‌ها `);
                } else {
                  return [
                    createVNode(_sfc_main$2, {
                      name: "arrow-left",
                      class: "size-4 rotate-180",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" فهرست وبلاگ‌ها ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</nav><header class="edit-heading" data-v-b340e98e${_scopeId}><span class="heading-icon" aria-hidden="true" data-v-b340e98e${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              name: unref(editing) ? "edit" : "plus",
              class: "size-5 sm:size-6"
            }, null, _parent2, _scopeId));
            _push2(`</span><div class="min-w-0" data-v-b340e98e${_scopeId}><h1 id="blog-form-title" class="text-xl font-extrabold sm:text-3xl" data-v-b340e98e${_scopeId}>${ssrInterpolate(unref(editing) ? "ویرایش وبلاگ" : "ساخت وبلاگ")}</h1>`);
            if (unref(editing)) {
              _push2(`<p class="mt-1 truncate text-sm text-teal-100"${ssrRenderAttr("title", savedForm.value.title)} data-v-b340e98e${_scopeId}>${ssrInterpolate(savedForm.value.title)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></header><form class="mt-4 space-y-4"${ssrRenderAttr("aria-busy", busy.value)} data-v-b340e98e${_scopeId}><div class="edit-grid" data-v-b340e98e${_scopeId}><div class="min-w-0 space-y-4" data-v-b340e98e${_scopeId}><section class="edit-panel" aria-labelledby="blog-details-title" data-v-b340e98e${_scopeId}><h2 id="blog-details-title" class="panel-title mb-4" data-v-b340e98e${_scopeId}>اطلاعات وبلاگ</h2><label class="field" data-v-b340e98e${_scopeId}> عنوان وبلاگ <input${ssrRenderAttr("value", form.value.title)} name="title" required${ssrRenderAttr("minlength", unref(editing) ? 3 : 5)} maxlength="255"${ssrIncludeBooleanAttr(busy.value) ? " disabled" : ""} data-v-b340e98e${_scopeId}></label></section><section class="edit-panel" aria-labelledby="blog-content-title" data-v-b340e98e${_scopeId}><h2 id="blog-content-title" class="panel-title mb-4" data-v-b340e98e${_scopeId}>متن وبلاگ</h2>`);
            _push2(ssrRenderComponent(_sfc_main$3, {
              modelValue: form.value.description,
              "onUpdate:modelValue": ($event) => form.value.description = $event,
              disabled: busy.value
            }, null, _parent2, _scopeId));
            _push2(`</section>`);
            if (savedPreview.value !== null) {
              _push2(`<details class="edit-panel" data-v-b340e98e${_scopeId}><summary class="cursor-pointer text-sm font-extrabold" data-v-b340e98e${_scopeId}>پیش‌نمایش متن ذخیره‌شده</summary><div class="saved-preview mt-4 border-t border-slate-200 pt-4 leading-8 dark:border-slate-700" data-v-b340e98e${_scopeId}>${savedPreview.value ?? ""}</div></details>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="min-w-0 space-y-4" data-v-b340e98e${_scopeId}><section class="edit-panel" aria-labelledby="blog-status-title" data-v-b340e98e${_scopeId}><h2 id="blog-status-title" class="panel-title mb-4" data-v-b340e98e${_scopeId}>وضعیت انتشار</h2><div class="grid grid-cols-2 gap-2" role="group" aria-labelledby="blog-status-title" data-v-b340e98e${_scopeId}><label class="status-option" data-v-b340e98e${_scopeId}><input${ssrIncludeBooleanAttr(ssrLooseEqual(form.value.status, true)) ? " checked" : ""} type="radio" name="status"${ssrRenderAttr("value", true)}${ssrIncludeBooleanAttr(busy.value) ? " disabled" : ""} data-v-b340e98e${_scopeId}> فعال </label><label class="status-option" data-v-b340e98e${_scopeId}><input${ssrIncludeBooleanAttr(ssrLooseEqual(form.value.status, false)) ? " checked" : ""} type="radio" name="status"${ssrRenderAttr("value", false)}${ssrIncludeBooleanAttr(busy.value) ? " disabled" : ""} data-v-b340e98e${_scopeId}> غیرفعال </label></div></section><section class="edit-panel" aria-labelledby="blog-cover-title" data-v-b340e98e${_scopeId}><h2 id="blog-cover-title" class="panel-title mb-4" data-v-b340e98e${_scopeId}>تصویر شاخص</h2><div class="cover-preview" data-v-b340e98e${_scopeId}>`);
            if (coverPreview.value || savedCover.value) {
              _push2(`<img${ssrRenderAttr("src", coverPreview.value || savedCover.value)}${ssrRenderAttr("alt", cover.value ? "پیش‌نمایش تصویر جدید" : "تصویر فعلی وبلاگ")} data-v-b340e98e${_scopeId}>`);
            } else {
              _push2(`<div class="absolute inset-0 grid place-content-center justify-items-center gap-2 px-2 text-center text-xs text-slate-600 dark:text-slate-300" data-v-b340e98e${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$2, {
                name: "picture",
                class: "size-7 text-teal-700 dark:text-teal-300",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(` تصویر شاخص را انتخاب کنید </div>`);
            }
            _push2(`</div><input type="file" accept="image/*,.heic,.heif" hidden data-v-b340e98e${_scopeId}><button type="button" class="secondary-action mt-4 w-full"${ssrIncludeBooleanAttr(busy.value || coverBusy.value) ? " disabled" : ""} aria-describedby="blog-cover-help" data-v-b340e98e${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              name: "picture",
              class: "size-4 shrink-0",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(coverBusy.value ? "در حال آماده‌سازی تصویر…" : "انتخاب تصویر")}</button><p id="blog-cover-help" class="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-300" data-v-b340e98e${_scopeId}>حداکثر ۲ مگابایت</p>`);
            if (coverError.value) {
              _push2(`<p class="mt-2 text-xs text-rose-700 dark:text-rose-300" role="alert" data-v-b340e98e${_scopeId}>${ssrInterpolate(coverError.value)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            if (cover.value) {
              _push2(`<div class="mt-3 border-t border-slate-200 pt-3 dark:border-slate-700" data-v-b340e98e${_scopeId}><p class="truncate text-start text-xs" dir="auto"${ssrRenderAttr("title", cover.value.name)} data-v-b340e98e${_scopeId}>${ssrInterpolate(cover.value.name)}</p><button type="button" class="back-link mt-1"${ssrIncludeBooleanAttr(busy.value || coverBusy.value) ? " disabled" : ""} data-v-b340e98e${_scopeId}>${ssrInterpolate(savedCover.value ? "بازگرداندن تصویر قبلی" : "حذف تصویر انتخاب‌شده")}</button></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</section></div></div><footer class="save-bar" data-v-b340e98e${_scopeId}>`);
            if (saveError.value) {
              _push2(`<p class="mb-3 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800 dark:bg-rose-950 dark:text-rose-200" role="alert" data-v-b340e98e${_scopeId}>${ssrInterpolate(saveError.value)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2" data-v-b340e98e${_scopeId}>`);
            if (hasChanges.value) {
              _push2(`<p class="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-300" role="status" data-v-b340e98e${_scopeId}><span class="size-2 rounded-full bg-amber-500" aria-hidden="true" data-v-b340e98e${_scopeId}></span> تغییرات ذخیره نشده </p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="ms-auto flex flex-wrap items-center gap-2" data-v-b340e98e${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("admin.blogs.index"),
              class: "secondary-action"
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
            _push2(`<button type="submit" class="primary-action"${ssrIncludeBooleanAttr(busy.value || coverBusy.value) ? " disabled" : ""} data-v-b340e98e${_scopeId}>`);
            if (busy.value) {
              _push2(ssrRenderComponent(_sfc_main$2, {
                name: "spinner",
                class: "size-4 animate-spin",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
            } else {
              _push2(ssrRenderComponent(_sfc_main$2, {
                name: "check",
                class: "size-4",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
            }
            _push2(` ${ssrInterpolate(busy.value ? "در حال ذخیره…" : unref(editing) ? "ذخیرهٔ تغییرات" : "ثبت وبلاگ")}</button></div></div></footer></form></main>`);
          } else {
            return [
              createVNode("main", {
                class: "mx-auto max-w-7xl pb-8 text-slate-900 dark:text-slate-100",
                dir: "rtl",
                "aria-labelledby": "blog-form-title"
              }, [
                createVNode("nav", {
                  class: "mb-3",
                  "aria-label": "مسیر صفحه"
                }, [
                  createVNode(unref(Pe), {
                    href: _ctx.route("admin.blogs.index"),
                    class: "back-link"
                  }, {
                    default: withCtx(() => [
                      createVNode(_sfc_main$2, {
                        name: "arrow-left",
                        class: "size-4 rotate-180",
                        "aria-hidden": "true"
                      }),
                      createTextVNode(" فهرست وبلاگ‌ها ")
                    ]),
                    _: 1
                  }, 8, ["href"])
                ]),
                createVNode("header", { class: "edit-heading" }, [
                  createVNode("span", {
                    class: "heading-icon",
                    "aria-hidden": "true"
                  }, [
                    createVNode(_sfc_main$2, {
                      name: unref(editing) ? "edit" : "plus",
                      class: "size-5 sm:size-6"
                    }, null, 8, ["name"])
                  ]),
                  createVNode("div", { class: "min-w-0" }, [
                    createVNode("h1", {
                      id: "blog-form-title",
                      class: "text-xl font-extrabold sm:text-3xl"
                    }, toDisplayString(unref(editing) ? "ویرایش وبلاگ" : "ساخت وبلاگ"), 1),
                    unref(editing) ? (openBlock(), createBlock("p", {
                      key: 0,
                      class: "mt-1 truncate text-sm text-teal-100",
                      title: savedForm.value.title
                    }, toDisplayString(savedForm.value.title), 9, ["title"])) : createCommentVNode("", true)
                  ])
                ]),
                createVNode("form", {
                  class: "mt-4 space-y-4",
                  "aria-busy": busy.value,
                  onSubmit: withModifiers(submit, ["prevent"])
                }, [
                  createVNode("div", { class: "edit-grid" }, [
                    createVNode("div", { class: "min-w-0 space-y-4" }, [
                      createVNode("section", {
                        class: "edit-panel",
                        "aria-labelledby": "blog-details-title"
                      }, [
                        createVNode("h2", {
                          id: "blog-details-title",
                          class: "panel-title mb-4"
                        }, "اطلاعات وبلاگ"),
                        createVNode("label", { class: "field" }, [
                          createTextVNode(" عنوان وبلاگ "),
                          withDirectives(createVNode("input", {
                            "onUpdate:modelValue": ($event) => form.value.title = $event,
                            name: "title",
                            required: "",
                            minlength: unref(editing) ? 3 : 5,
                            maxlength: "255",
                            disabled: busy.value
                          }, null, 8, ["onUpdate:modelValue", "minlength", "disabled"]), [
                            [vModelText, form.value.title]
                          ])
                        ])
                      ]),
                      createVNode("section", {
                        class: "edit-panel",
                        "aria-labelledby": "blog-content-title"
                      }, [
                        createVNode("h2", {
                          id: "blog-content-title",
                          class: "panel-title mb-4"
                        }, "متن وبلاگ"),
                        createVNode(_sfc_main$3, {
                          modelValue: form.value.description,
                          "onUpdate:modelValue": ($event) => form.value.description = $event,
                          disabled: busy.value
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                      ]),
                      savedPreview.value !== null ? (openBlock(), createBlock("details", {
                        key: 0,
                        class: "edit-panel"
                      }, [
                        createVNode("summary", { class: "cursor-pointer text-sm font-extrabold" }, "پیش‌نمایش متن ذخیره‌شده"),
                        createVNode("div", {
                          class: "saved-preview mt-4 border-t border-slate-200 pt-4 leading-8 dark:border-slate-700",
                          innerHTML: savedPreview.value
                        }, null, 8, ["innerHTML"])
                      ])) : createCommentVNode("", true)
                    ]),
                    createVNode("div", { class: "min-w-0 space-y-4" }, [
                      createVNode("section", {
                        class: "edit-panel",
                        "aria-labelledby": "blog-status-title"
                      }, [
                        createVNode("h2", {
                          id: "blog-status-title",
                          class: "panel-title mb-4"
                        }, "وضعیت انتشار"),
                        createVNode("div", {
                          class: "grid grid-cols-2 gap-2",
                          role: "group",
                          "aria-labelledby": "blog-status-title"
                        }, [
                          createVNode("label", { class: "status-option" }, [
                            withDirectives(createVNode("input", {
                              "onUpdate:modelValue": ($event) => form.value.status = $event,
                              type: "radio",
                              name: "status",
                              value: true,
                              disabled: busy.value
                            }, null, 8, ["onUpdate:modelValue", "disabled"]), [
                              [vModelRadio, form.value.status]
                            ]),
                            createTextVNode(" فعال ")
                          ]),
                          createVNode("label", { class: "status-option" }, [
                            withDirectives(createVNode("input", {
                              "onUpdate:modelValue": ($event) => form.value.status = $event,
                              type: "radio",
                              name: "status",
                              value: false,
                              disabled: busy.value
                            }, null, 8, ["onUpdate:modelValue", "disabled"]), [
                              [vModelRadio, form.value.status]
                            ]),
                            createTextVNode(" غیرفعال ")
                          ])
                        ])
                      ]),
                      createVNode("section", {
                        class: "edit-panel",
                        "aria-labelledby": "blog-cover-title"
                      }, [
                        createVNode("h2", {
                          id: "blog-cover-title",
                          class: "panel-title mb-4"
                        }, "تصویر شاخص"),
                        createVNode("div", { class: "cover-preview" }, [
                          coverPreview.value || savedCover.value ? (openBlock(), createBlock("img", {
                            key: 0,
                            src: coverPreview.value || savedCover.value,
                            alt: cover.value ? "پیش‌نمایش تصویر جدید" : "تصویر فعلی وبلاگ"
                          }, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
                            key: 1,
                            class: "absolute inset-0 grid place-content-center justify-items-center gap-2 px-2 text-center text-xs text-slate-600 dark:text-slate-300"
                          }, [
                            createVNode(_sfc_main$2, {
                              name: "picture",
                              class: "size-7 text-teal-700 dark:text-teal-300",
                              "aria-hidden": "true"
                            }),
                            createTextVNode(" تصویر شاخص را انتخاب کنید ")
                          ]))
                        ]),
                        createVNode("input", {
                          ref_key: "coverInput",
                          ref: coverInput,
                          type: "file",
                          accept: "image/*,.heic,.heif",
                          hidden: "",
                          onChange: chooseCover
                        }, null, 544),
                        createVNode("button", {
                          type: "button",
                          class: "secondary-action mt-4 w-full",
                          disabled: busy.value || coverBusy.value,
                          "aria-describedby": "blog-cover-help",
                          onClick: ($event) => coverInput.value.click()
                        }, [
                          createVNode(_sfc_main$2, {
                            name: "picture",
                            class: "size-4 shrink-0",
                            "aria-hidden": "true"
                          }),
                          createTextVNode(" " + toDisplayString(coverBusy.value ? "در حال آماده‌سازی تصویر…" : "انتخاب تصویر"), 1)
                        ], 8, ["disabled", "onClick"]),
                        createVNode("p", {
                          id: "blog-cover-help",
                          class: "mt-2 text-xs leading-6 text-slate-600 dark:text-slate-300"
                        }, "حداکثر ۲ مگابایت"),
                        coverError.value ? (openBlock(), createBlock("p", {
                          key: 0,
                          class: "mt-2 text-xs text-rose-700 dark:text-rose-300",
                          role: "alert"
                        }, toDisplayString(coverError.value), 1)) : createCommentVNode("", true),
                        cover.value ? (openBlock(), createBlock("div", {
                          key: 1,
                          class: "mt-3 border-t border-slate-200 pt-3 dark:border-slate-700"
                        }, [
                          createVNode("p", {
                            class: "truncate text-start text-xs",
                            dir: "auto",
                            title: cover.value.name
                          }, toDisplayString(cover.value.name), 9, ["title"]),
                          createVNode("button", {
                            type: "button",
                            class: "back-link mt-1",
                            disabled: busy.value || coverBusy.value,
                            onClick: ($event) => setCover(null)
                          }, toDisplayString(savedCover.value ? "بازگرداندن تصویر قبلی" : "حذف تصویر انتخاب‌شده"), 9, ["disabled", "onClick"])
                        ])) : createCommentVNode("", true)
                      ])
                    ])
                  ]),
                  createVNode("footer", { class: "save-bar" }, [
                    saveError.value ? (openBlock(), createBlock("p", {
                      key: 0,
                      class: "mb-3 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800 dark:bg-rose-950 dark:text-rose-200",
                      role: "alert"
                    }, toDisplayString(saveError.value), 1)) : createCommentVNode("", true),
                    createVNode("div", { class: "flex flex-wrap items-center justify-between gap-x-4 gap-y-2" }, [
                      hasChanges.value ? (openBlock(), createBlock("p", {
                        key: 0,
                        class: "flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-300",
                        role: "status"
                      }, [
                        createVNode("span", {
                          class: "size-2 rounded-full bg-amber-500",
                          "aria-hidden": "true"
                        }),
                        createTextVNode(" تغییرات ذخیره نشده ")
                      ])) : createCommentVNode("", true),
                      createVNode("div", { class: "ms-auto flex flex-wrap items-center gap-2" }, [
                        createVNode(unref(Pe), {
                          href: _ctx.route("admin.blogs.index"),
                          class: "secondary-action"
                        }, {
                          default: withCtx(() => [
                            createTextVNode("بازگشت")
                          ]),
                          _: 1
                        }, 8, ["href"]),
                        createVNode("button", {
                          type: "submit",
                          class: "primary-action",
                          disabled: busy.value || coverBusy.value
                        }, [
                          busy.value ? (openBlock(), createBlock(_sfc_main$2, {
                            key: 0,
                            name: "spinner",
                            class: "size-4 animate-spin",
                            "aria-hidden": "true"
                          })) : (openBlock(), createBlock(_sfc_main$2, {
                            key: 1,
                            name: "check",
                            class: "size-4",
                            "aria-hidden": "true"
                          })),
                          createTextVNode(" " + toDisplayString(busy.value ? "در حال ذخیره…" : unref(editing) ? "ذخیرهٔ تغییرات" : "ثبت وبلاگ"), 1)
                        ], 8, ["disabled"])
                      ])
                    ])
                  ])
                ], 40, ["aria-busy"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/Blogs/BlogForm.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const BlogForm = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b340e98e"]]);
export {
  BlogForm as default
};
