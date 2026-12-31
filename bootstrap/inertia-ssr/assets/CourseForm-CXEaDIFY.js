import { ref, computed, onBeforeUnmount, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, withModifiers, withDirectives, vModelText, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr } from "vue/server-renderer";
import axios from "axios";
import { P as Pe, c as useToast, e as errorMessage } from "../ssr.js";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$3 from "./ToastWarning-kOxz3Ro_.js";
import _sfc_main$2 from "./svg-component-D8Gz7d17.js";
import TipTapInput from "./TipTapInput-BNmlc__b.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import { router } from "@inertiajs/core";
import "node:http";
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
const avatarTypes = "image/jpeg,image/png,image/webp,image/gif";
const _sfc_main = {
  __name: "CourseForm",
  __ssrInlineRender: true,
  props: { course: Object },
  setup(__props) {
    const props = __props;
    const editing = Boolean(props.course);
    const initial = props.course ?? { title: "", subject: "", content: "" };
    const form = ref({ title: initial.title, subject: initial.subject, content: initial.content });
    const avatarInput = ref(null);
    const avatar = ref(null);
    const avatarPreview = ref(null);
    const avatarBusy = ref(false);
    const avatarError = ref("");
    const busy = ref(false);
    const saveError = ref("");
    const hasChanges = computed(() => Boolean(avatar.value) || form.value.title !== initial.title || form.value.subject !== initial.subject || form.value.content !== initial.content);
    function setAvatar(file) {
      if (avatarPreview.value) URL.revokeObjectURL(avatarPreview.value);
      avatar.value = file;
      avatarPreview.value = file ? URL.createObjectURL(file) : null;
    }
    async function chooseAvatar(event) {
      const file = event.target.files[0];
      event.target.value = "";
      if (!file) return;
      avatarError.value = "";
      if (editing || !/\.hei[cf]$/i.test(file.name)) {
        setAvatar(file);
        return;
      }
      avatarBusy.value = true;
      try {
        const { default: heic2any } = await import("heic2any");
        const result = await heic2any({ blob: file, toType: "image/jpeg" });
        const image = Array.isArray(result) ? result[0] : result;
        if (avatarInput.value) {
          setAvatar(new File([image], file.name.replace(/\.hei[cf]$/i, ".jpg"), { type: "image/jpeg" }));
        }
      } catch {
        avatarError.value = "تبدیل تصویر انجام نشد. یک تصویر دیگر انتخاب کنید.";
      } finally {
        avatarBusy.value = false;
      }
    }
    onBeforeUnmount(() => {
      if (avatarPreview.value) URL.revokeObjectURL(avatarPreview.value);
    });
    function submit() {
      if (busy.value || avatarBusy.value) return;
      saveError.value = "";
      if (!editing && !avatar.value) {
        saveError.value = "تصویر شاخص آموزش را انتخاب کنید.";
        return;
      }
      if (editing) return save();
      useToast().warning({
        component: _sfc_main$3,
        props: { message: "آموزش جدید ثبت شود؟" },
        listeners: { set: save }
      }, { id: "course-create-confirmation" });
    }
    async function save() {
      if (busy.value || avatarBusy.value || !editing && !avatar.value) return;
      busy.value = true;
      saveError.value = "";
      try {
        const data = new FormData();
        data.append("title", form.value.title);
        data.append("subject", form.value.subject);
        data.append("content", form.value.content);
        if (editing) {
          data.append("id", initial.id);
          data.append("_method", "PUT");
        }
        if (avatar.value) data.append("avatar", avatar.value);
        await axios.post(route(editing ? "admin.courses.update" : "admin.courses.store"), data);
        useToast().success(editing ? "تغییرات آموزش ذخیره شد." : "آموزش جدید ثبت شد.");
        router.get(route("admin.courses.index"));
      } catch (error) {
        saveError.value = errorMessage(error);
      } finally {
        busy.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<main class="mx-auto max-w-7xl pb-8 text-slate-900 dark:text-slate-100" dir="rtl" aria-labelledby="course-form-title" data-v-1dcc5323${_scopeId}><nav class="mb-3" aria-label="مسیر صفحه" data-v-1dcc5323${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("admin.courses.index"),
              class: "back-link"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$2, {
                    name: "arrow-left",
                    class: "size-4 rotate-180",
                    "aria-hidden": "true"
                  }, null, _parent3, _scopeId2));
                  _push3(` فهرست آموزش‌ها `);
                } else {
                  return [
                    createVNode(_sfc_main$2, {
                      name: "arrow-left",
                      class: "size-4 rotate-180",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" فهرست آموزش‌ها ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</nav><header class="edit-heading" data-v-1dcc5323${_scopeId}><span class="heading-icon" aria-hidden="true" data-v-1dcc5323${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              name: unref(editing) ? "edit" : "plus",
              class: "size-5 sm:size-6"
            }, null, _parent2, _scopeId));
            _push2(`</span><div class="min-w-0" data-v-1dcc5323${_scopeId}><h1 id="course-form-title" class="text-xl font-extrabold sm:text-3xl" data-v-1dcc5323${_scopeId}>${ssrInterpolate(unref(editing) ? "ویرایش آموزش" : "ساخت آموزش")}</h1>`);
            if (unref(editing)) {
              _push2(`<p class="mt-1 truncate text-sm text-teal-100"${ssrRenderAttr("title", unref(initial).title)} data-v-1dcc5323${_scopeId}>${ssrInterpolate(unref(initial).title)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></header><form class="mt-4 space-y-4"${ssrRenderAttr("aria-busy", busy.value)} data-v-1dcc5323${_scopeId}><div class="edit-grid" data-v-1dcc5323${_scopeId}><div class="min-w-0 space-y-4" data-v-1dcc5323${_scopeId}><section class="edit-panel" aria-labelledby="course-details-title" data-v-1dcc5323${_scopeId}><h2 id="course-details-title" class="panel-title" data-v-1dcc5323${_scopeId}>اطلاعات آموزش</h2><div class="mt-4 grid gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]" data-v-1dcc5323${_scopeId}><label class="field" data-v-1dcc5323${_scopeId}> عنوان آموزش <input${ssrRenderAttr("value", form.value.title)} name="title" required maxlength="255" data-v-1dcc5323${_scopeId}></label><label class="field" data-v-1dcc5323${_scopeId}> موضوع <input${ssrRenderAttr("value", form.value.subject)} name="subject" required maxlength="255" data-v-1dcc5323${_scopeId}></label></div></section><section class="edit-panel editor-panel" aria-labelledby="course-content-title" data-v-1dcc5323${_scopeId}><h2 id="course-content-title" class="panel-title mb-4" data-v-1dcc5323${_scopeId}>متن آموزش</h2>`);
            _push2(ssrRenderComponent(TipTapInput, {
              content: form.value.content,
              "onUpdate:content": ($event) => form.value.content = $event,
              label: "متن آموزش"
            }, null, _parent2, _scopeId));
            _push2(`</section></div><section class="edit-panel" aria-labelledby="course-avatar-title" data-v-1dcc5323${_scopeId}><h2 id="course-avatar-title" class="panel-title mb-4" data-v-1dcc5323${_scopeId}>تصویر شاخص</h2><div class="cover-preview" data-v-1dcc5323${_scopeId}>`);
            if (avatarPreview.value || unref(initial).avatar) {
              _push2(`<img${ssrRenderAttr("src", avatarPreview.value || unref(initial).avatar)}${ssrRenderAttr("alt", avatar.value ? "پیش‌نمایش تصویر جدید" : "تصویر فعلی آموزش")} data-v-1dcc5323${_scopeId}>`);
            } else {
              _push2(`<div class="absolute inset-0 grid place-content-center justify-items-center gap-2 px-2 text-center text-xs text-slate-600 dark:text-slate-300" data-v-1dcc5323${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$2, {
                name: "picture",
                class: "size-7 text-teal-700 dark:text-teal-300",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(` تصویر شاخص را انتخاب کنید </div>`);
            }
            _push2(`</div><input type="file"${ssrRenderAttr("accept", unref(editing) ? avatarTypes : avatarTypes + ",.heic,.heif")} hidden data-v-1dcc5323${_scopeId}><button type="button" class="secondary-action mt-4 w-full"${ssrIncludeBooleanAttr(avatarBusy.value || busy.value) ? " disabled" : ""} aria-describedby="course-avatar-help" data-v-1dcc5323${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              name: "picture",
              class: "size-4 shrink-0",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(avatarBusy.value ? "در حال آماده‌سازی تصویر…" : "انتخاب تصویر")}</button><p id="course-avatar-help" class="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-300" data-v-1dcc5323${_scopeId}>${ssrInterpolate(unref(editing) ? "JPEG، PNG، WebP یا GIF" : "JPEG، PNG، WebP، GIF یا HEIC/HEIF")} تا ۱۰ مگابایت </p>`);
            if (avatarError.value) {
              _push2(`<p class="mt-2 text-xs text-rose-700 dark:text-rose-300" role="alert" data-v-1dcc5323${_scopeId}>${ssrInterpolate(avatarError.value)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            if (avatar.value) {
              _push2(`<div class="mt-3 border-t border-slate-200 pt-3 dark:border-slate-700" data-v-1dcc5323${_scopeId}><p class="truncate text-start text-xs" dir="auto"${ssrRenderAttr("title", avatar.value.name)} data-v-1dcc5323${_scopeId}>${ssrInterpolate(avatar.value.name)}</p><button type="button" class="back-link mt-1"${ssrIncludeBooleanAttr(avatarBusy.value || busy.value) ? " disabled" : ""} data-v-1dcc5323${_scopeId}>${ssrInterpolate(unref(editing) ? "بازگرداندن تصویر قبلی" : "حذف تصویر انتخاب‌شده")}</button></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</section></div><footer class="save-bar" data-v-1dcc5323${_scopeId}>`);
            if (saveError.value) {
              _push2(`<p class="mb-3 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800 dark:bg-rose-950 dark:text-rose-200" role="alert" data-v-1dcc5323${_scopeId}>${ssrInterpolate(saveError.value)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2" data-v-1dcc5323${_scopeId}>`);
            if (hasChanges.value) {
              _push2(`<p class="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-300" role="status" data-v-1dcc5323${_scopeId}><span class="size-2 rounded-full bg-amber-500" aria-hidden="true" data-v-1dcc5323${_scopeId}></span> ${ssrInterpolate(unref(editing) ? "تغییرات ذخیره نشده" : "آموزش هنوز ثبت نشده")}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="ms-auto flex flex-wrap items-center gap-2" data-v-1dcc5323${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("admin.courses.index"),
              class: "secondary-action"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`انصراف`);
                } else {
                  return [
                    createTextVNode("انصراف")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<button type="submit" class="primary-action"${ssrIncludeBooleanAttr(busy.value || avatarBusy.value) ? " disabled" : ""} data-v-1dcc5323${_scopeId}>`);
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
            _push2(` ${ssrInterpolate(busy.value ? "در حال ذخیره…" : unref(editing) ? "ذخیرهٔ تغییرات" : "ثبت آموزش")}</button></div></div></footer></form></main>`);
          } else {
            return [
              createVNode("main", {
                class: "mx-auto max-w-7xl pb-8 text-slate-900 dark:text-slate-100",
                dir: "rtl",
                "aria-labelledby": "course-form-title"
              }, [
                createVNode("nav", {
                  class: "mb-3",
                  "aria-label": "مسیر صفحه"
                }, [
                  createVNode(unref(Pe), {
                    href: _ctx.route("admin.courses.index"),
                    class: "back-link"
                  }, {
                    default: withCtx(() => [
                      createVNode(_sfc_main$2, {
                        name: "arrow-left",
                        class: "size-4 rotate-180",
                        "aria-hidden": "true"
                      }),
                      createTextVNode(" فهرست آموزش‌ها ")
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
                      id: "course-form-title",
                      class: "text-xl font-extrabold sm:text-3xl"
                    }, toDisplayString(unref(editing) ? "ویرایش آموزش" : "ساخت آموزش"), 1),
                    unref(editing) ? (openBlock(), createBlock("p", {
                      key: 0,
                      class: "mt-1 truncate text-sm text-teal-100",
                      title: unref(initial).title
                    }, toDisplayString(unref(initial).title), 9, ["title"])) : createCommentVNode("", true)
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
                        "aria-labelledby": "course-details-title"
                      }, [
                        createVNode("h2", {
                          id: "course-details-title",
                          class: "panel-title"
                        }, "اطلاعات آموزش"),
                        createVNode("div", { class: "mt-4 grid gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]" }, [
                          createVNode("label", { class: "field" }, [
                            createTextVNode(" عنوان آموزش "),
                            withDirectives(createVNode("input", {
                              "onUpdate:modelValue": ($event) => form.value.title = $event,
                              name: "title",
                              required: "",
                              maxlength: "255"
                            }, null, 8, ["onUpdate:modelValue"]), [
                              [vModelText, form.value.title]
                            ])
                          ]),
                          createVNode("label", { class: "field" }, [
                            createTextVNode(" موضوع "),
                            withDirectives(createVNode("input", {
                              "onUpdate:modelValue": ($event) => form.value.subject = $event,
                              name: "subject",
                              required: "",
                              maxlength: "255"
                            }, null, 8, ["onUpdate:modelValue"]), [
                              [vModelText, form.value.subject]
                            ])
                          ])
                        ])
                      ]),
                      createVNode("section", {
                        class: "edit-panel editor-panel",
                        "aria-labelledby": "course-content-title"
                      }, [
                        createVNode("h2", {
                          id: "course-content-title",
                          class: "panel-title mb-4"
                        }, "متن آموزش"),
                        createVNode(TipTapInput, {
                          content: form.value.content,
                          "onUpdate:content": ($event) => form.value.content = $event,
                          label: "متن آموزش"
                        }, null, 8, ["content", "onUpdate:content"])
                      ])
                    ]),
                    createVNode("section", {
                      class: "edit-panel",
                      "aria-labelledby": "course-avatar-title"
                    }, [
                      createVNode("h2", {
                        id: "course-avatar-title",
                        class: "panel-title mb-4"
                      }, "تصویر شاخص"),
                      createVNode("div", { class: "cover-preview" }, [
                        avatarPreview.value || unref(initial).avatar ? (openBlock(), createBlock("img", {
                          key: 0,
                          src: avatarPreview.value || unref(initial).avatar,
                          alt: avatar.value ? "پیش‌نمایش تصویر جدید" : "تصویر فعلی آموزش"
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
                        ref_key: "avatarInput",
                        ref: avatarInput,
                        type: "file",
                        accept: unref(editing) ? avatarTypes : avatarTypes + ",.heic,.heif",
                        hidden: "",
                        onChange: chooseAvatar
                      }, null, 40, ["accept"]),
                      createVNode("button", {
                        type: "button",
                        class: "secondary-action mt-4 w-full",
                        disabled: avatarBusy.value || busy.value,
                        "aria-describedby": "course-avatar-help",
                        onClick: ($event) => avatarInput.value.click()
                      }, [
                        createVNode(_sfc_main$2, {
                          name: "picture",
                          class: "size-4 shrink-0",
                          "aria-hidden": "true"
                        }),
                        createTextVNode(" " + toDisplayString(avatarBusy.value ? "در حال آماده‌سازی تصویر…" : "انتخاب تصویر"), 1)
                      ], 8, ["disabled", "onClick"]),
                      createVNode("p", {
                        id: "course-avatar-help",
                        class: "mt-2 text-xs leading-6 text-slate-600 dark:text-slate-300"
                      }, toDisplayString(unref(editing) ? "JPEG، PNG، WebP یا GIF" : "JPEG، PNG، WebP، GIF یا HEIC/HEIF") + " تا ۱۰ مگابایت ", 1),
                      avatarError.value ? (openBlock(), createBlock("p", {
                        key: 0,
                        class: "mt-2 text-xs text-rose-700 dark:text-rose-300",
                        role: "alert"
                      }, toDisplayString(avatarError.value), 1)) : createCommentVNode("", true),
                      avatar.value ? (openBlock(), createBlock("div", {
                        key: 1,
                        class: "mt-3 border-t border-slate-200 pt-3 dark:border-slate-700"
                      }, [
                        createVNode("p", {
                          class: "truncate text-start text-xs",
                          dir: "auto",
                          title: avatar.value.name
                        }, toDisplayString(avatar.value.name), 9, ["title"]),
                        createVNode("button", {
                          type: "button",
                          class: "back-link mt-1",
                          disabled: avatarBusy.value || busy.value,
                          onClick: ($event) => setAvatar(null)
                        }, toDisplayString(unref(editing) ? "بازگرداندن تصویر قبلی" : "حذف تصویر انتخاب‌شده"), 9, ["disabled", "onClick"])
                      ])) : createCommentVNode("", true)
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
                        createTextVNode(" " + toDisplayString(unref(editing) ? "تغییرات ذخیره نشده" : "آموزش هنوز ثبت نشده"), 1)
                      ])) : createCommentVNode("", true),
                      createVNode("div", { class: "ms-auto flex flex-wrap items-center gap-2" }, [
                        createVNode(unref(Pe), {
                          href: _ctx.route("admin.courses.index"),
                          class: "secondary-action"
                        }, {
                          default: withCtx(() => [
                            createTextVNode("انصراف")
                          ]),
                          _: 1
                        }, 8, ["href"]),
                        createVNode("button", {
                          type: "submit",
                          class: "primary-action",
                          disabled: busy.value || avatarBusy.value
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
                          createTextVNode(" " + toDisplayString(busy.value ? "در حال ذخیره…" : unref(editing) ? "ذخیرهٔ تغییرات" : "ثبت آموزش"), 1)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/Courses/CourseForm.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const CourseForm = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-1dcc5323"]]);
export {
  CourseForm as default
};
