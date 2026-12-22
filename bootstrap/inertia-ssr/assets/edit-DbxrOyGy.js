import { ref, withCtx, unref, createVNode, withModifiers, toDisplayString, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrIncludeBooleanAttr, ssrInterpolate } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$3 from "./AdminInput-B_6PSwEv.js";
import _sfc_main$4 from "./Admin-Address-DKbBU7uZ.js";
import _sfc_main$5 from "./Admin-Button-BJNHb7jI.js";
import { P as Pe, c as useToast } from "../ssr.js";
import _sfc_main$6 from "./ToastWarning-kOxz3Ro_.js";
import axios from "axios";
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
    user: null
  },
  setup(__props) {
    const props = __props;
    const form = new ref({
      id: props.user.data.id,
      full_name: props.user.data.full_name ?? "",
      is_admin: props.user.data.is_admin ?? "",
      baned: props.user.data.baned ?? "",
      user_name: props.user.data.user_name ?? "",
      image: props.user.data.user_image ?? "",
      gender: props.user.data.gender ?? "",
      email: props.user.data.email ?? "",
      cellphone: props.user.data.cellphone ?? "",
      post_code: props.user.data.postal_code ?? "",
      city: props.user.data.address.city_id ?? "",
      address: props.user.data.address.address ?? ""
    });
    const image = ref(null);
    const loading = ref(false);
    const onFileChange = async (event) => {
      loading.value = true;
      const file = await checkIfItsHEIC(event.target.files[0]);
      image.value = file;
      if (file) {
        const reader = new FileReader();
        reader.onloadend = (e) => {
          form.value.image = e.target.result;
        };
        reader.readAsDataURL(file);
      } else {
        form.value.image = "";
      }
      loading.value = false;
    };
    const checkIfItsHEIC = async (file) => {
      if (!file) return file;
      const converted = ref(file);
      if (file.name.toLowerCase().endsWith(".heic") || file.name.toLowerCase().endsWith(".heif")) {
        const { default: heic2any } = await import("heic2any");
        converted.value = await heic2any({
          blob: file,
          toType: "image/jpeg"
        });
      }
      return new File([converted.value], file.name.replace(/\.[^/.]+$/, ".jpg"), {
        type: "image/jpeg"
      });
    };
    const changeData = async () => {
      const content = {
        component: _sfc_main$6,
        props: {
          message: "آیا مطمعن به تغییر اطلاعات کاربر هستید؟"
        },
        listeners: {
          set: async () => {
            loading.value = true;
            const formData = new FormData();
            Object.entries(form.value).forEach(([key, value]) => {
              formData.append(key, value);
            });
            formData.append("image", image.value);
            await axios.post(route("admin.users.update"), formData, {
              headers: {
                "Content-Type": "multipart/form-data",
                "X-HTTP-Method-Override": "PUT"
              }
            }).then((res) => {
              loading.value = false;
              toast.success("عملیات موفقیت آمیز بود");
            }).catch((err) => {
              loading.value = false;
              toast.error(err.response.data.message);
            });
          }
        }
      };
      let toast = useToast();
      toast.warning(content);
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, { loading: loading.value }, null, _parent2, _scopeId));
            _push2(`<form class="pb-20"${_scopeId}><label for="image" class="mb-4 cursor-pointer m-auto duration-300 size-40 rounded-full border-4 border-adminColor2 dark:border-adminColor3 hover:scale-95 block overflow-hidden"${_scopeId}><input type="file" id="image" accept="*image/*" class="invisible absolute"${_scopeId}><img${ssrRenderAttr("src", unref(form).image === "" ? "/images/default/default.jpg" : unref(form).image)} class="size-full" alt=""${_scopeId}></label><div class="space-y-6 *:space-y-6 *:md:space-y-0 *:md:flex *:md:justify-between *:md:items-center *:md:gap-6"${_scopeId}><div class=""${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$3, {
              name: "نام و نام خانوادگی",
              modelValue: unref(form).full_name,
              "onUpdate:modelValue": ($event) => unref(form).full_name = $event
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$3, {
              name: "نام کاربری",
              modelValue: unref(form).user_name,
              "onUpdate:modelValue": ($event) => unref(form).user_name = $event
            }, null, _parent2, _scopeId));
            _push2(`</div><div class=""${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$3, {
              name: "شماره تماس",
              modelValue: unref(form).cellphone,
              "onUpdate:modelValue": ($event) => unref(form).cellphone = $event
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$3, {
              name: "ایمیل",
              modelValue: unref(form).email,
              "onUpdate:modelValue": ($event) => unref(form).email = $event
            }, null, _parent2, _scopeId));
            _push2(`</div><div class=""${_scopeId}><div class="w-full items-center flex gap-5 *:w-full"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$3, {
              name: "کد پستی",
              modelValue: unref(form).post_code,
              "onUpdate:modelValue": ($event) => unref(form).post_code = $event
            }, null, _parent2, _scopeId));
            _push2(`<div class="flex admin_inputs mt-4 items-center h-14 gap-5 *:*:mx-2"${_scopeId}><div class="*:cursor-pointer"${_scopeId}><label for="baned"${_scopeId}>بلاک</label><input type="radio" id="baned" name="ban"${ssrIncludeBooleanAttr(unref(form).baned === 1) ? " checked" : ""} class=""${_scopeId}></div><div class="*:cursor-pointer"${_scopeId}><label for="not_baned"${_scopeId}>آزاد</label><input type="radio" id="not_baned" name="ban"${ssrIncludeBooleanAttr(unref(form).baned === 0) ? " checked" : ""} class=""${_scopeId}></div></div></div><div class="w-full flex gap-5 *:w-full"${_scopeId}><div class=""${_scopeId}><div class="text-sm px-3"${_scopeId}>مقام :</div><div class="flex items-center gap-4 p-3 bg-adminColor1 rounded-lg border-adminColor2 border-2 placeholder-adminColor2 focus:ring-adminColor2 focus:border-adminColor2 dark:bg-gray-600 dark:placeholder-adminColor4"${_scopeId}><label for="admin"${_scopeId}>مدیر</label><input${ssrIncludeBooleanAttr(unref(form).is_admin === 1) ? " checked" : ""} type="radio" id="admin" name="is_admin" class="text-adminColor2 cursor-pointer focus:ring-0 dark:text-adminColor3"${_scopeId}><label for="user"${_scopeId}>کاربر</label><input${ssrIncludeBooleanAttr(unref(form).is_admin === 0) ? " checked" : ""} type="radio" id="user" name="is_admin" class="text-adminColor2 cursor-pointer focus:ring-0 dark:text-adminColor3"${_scopeId}></div></div><div class=""${_scopeId}><div class="text-sm px-3"${_scopeId}>جنسیت :</div><div class="flex items-center gap-4 p-3 bg-adminColor1 rounded-lg border-adminColor2 border-2 placeholder-adminColor2 focus:ring-adminColor2 focus:border-adminColor2 dark:bg-gray-600 dark:placeholder-adminColor4"${_scopeId}><label for="man"${_scopeId}>آقا</label><input${ssrIncludeBooleanAttr(__props.user.data.gender) ? " checked" : ""} type="radio" id="man" name="gender" class="text-adminColor2 cursor-pointer focus:ring-0 dark:text-adminColor3"${_scopeId}><label for="woman"${_scopeId}>خانم</label><input${ssrIncludeBooleanAttr(!__props.user.data.gender) ? " checked" : ""} type="radio" id="woman" name="gender" class="text-adminColor2 cursor-pointer focus:ring-0 dark:text-adminColor3"${_scopeId}></div></div></div></div>`);
            _push2(ssrRenderComponent(_sfc_main$4, {
              label: "آدرس:",
              modelValue: unref(form).city,
              "onUpdate:modelValue": ($event) => unref(form).city = $event
            }, null, _parent2, _scopeId));
            _push2(`<textarea name="" id="" class="admin_inputs"${_scopeId}>${ssrInterpolate(__props.user.data.address.address)}</textarea><div class="*:text-center md:!justify-end"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$5, {
              text: "ثبت",
              type: "submit"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("admin.users.index")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$5, {
                    text: "لغو",
                    type: "cancel"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$5, {
                      text: "لغو",
                      type: "cancel"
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
                onSubmit: withModifiers(changeData, ["prevent"]),
                class: "pb-20"
              }, [
                createVNode("label", {
                  for: "image",
                  class: "mb-4 cursor-pointer m-auto duration-300 size-40 rounded-full border-4 border-adminColor2 dark:border-adminColor3 hover:scale-95 block overflow-hidden"
                }, [
                  createVNode("input", {
                    type: "file",
                    id: "image",
                    accept: "*image/*",
                    class: "invisible absolute",
                    onChange: onFileChange,
                    onInput: (e) => unref(form).image = e.target.files[0]
                  }, null, 40, ["onInput"]),
                  createVNode("img", {
                    src: unref(form).image === "" ? "/images/default/default.jpg" : unref(form).image,
                    class: "size-full",
                    alt: ""
                  }, null, 8, ["src"])
                ]),
                createVNode("div", { class: "space-y-6 *:space-y-6 *:md:space-y-0 *:md:flex *:md:justify-between *:md:items-center *:md:gap-6" }, [
                  createVNode("div", { class: "" }, [
                    createVNode(_sfc_main$3, {
                      name: "نام و نام خانوادگی",
                      modelValue: unref(form).full_name,
                      "onUpdate:modelValue": ($event) => unref(form).full_name = $event
                    }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                    createVNode(_sfc_main$3, {
                      name: "نام کاربری",
                      modelValue: unref(form).user_name,
                      "onUpdate:modelValue": ($event) => unref(form).user_name = $event
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "" }, [
                    createVNode(_sfc_main$3, {
                      name: "شماره تماس",
                      modelValue: unref(form).cellphone,
                      "onUpdate:modelValue": ($event) => unref(form).cellphone = $event
                    }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                    createVNode(_sfc_main$3, {
                      name: "ایمیل",
                      modelValue: unref(form).email,
                      "onUpdate:modelValue": ($event) => unref(form).email = $event
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "" }, [
                    createVNode("div", { class: "w-full items-center flex gap-5 *:w-full" }, [
                      createVNode(_sfc_main$3, {
                        name: "کد پستی",
                        modelValue: unref(form).post_code,
                        "onUpdate:modelValue": ($event) => unref(form).post_code = $event
                      }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                      createVNode("div", { class: "flex admin_inputs mt-4 items-center h-14 gap-5 *:*:mx-2" }, [
                        createVNode("div", { class: "*:cursor-pointer" }, [
                          createVNode("label", { for: "baned" }, "بلاک"),
                          createVNode("input", {
                            type: "radio",
                            id: "baned",
                            name: "ban",
                            checked: unref(form).baned === 1,
                            onClick: ($event) => unref(form).baned = 1,
                            class: ""
                          }, null, 8, ["checked", "onClick"])
                        ]),
                        createVNode("div", { class: "*:cursor-pointer" }, [
                          createVNode("label", { for: "not_baned" }, "آزاد"),
                          createVNode("input", {
                            type: "radio",
                            id: "not_baned",
                            name: "ban",
                            checked: unref(form).baned === 0,
                            onClick: ($event) => unref(form).baned = 0,
                            class: ""
                          }, null, 8, ["checked", "onClick"])
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "w-full flex gap-5 *:w-full" }, [
                      createVNode("div", { class: "" }, [
                        createVNode("div", { class: "text-sm px-3" }, "مقام :"),
                        createVNode("div", { class: "flex items-center gap-4 p-3 bg-adminColor1 rounded-lg border-adminColor2 border-2 placeholder-adminColor2 focus:ring-adminColor2 focus:border-adminColor2 dark:bg-gray-600 dark:placeholder-adminColor4" }, [
                          createVNode("label", { for: "admin" }, "مدیر"),
                          createVNode("input", {
                            checked: unref(form).is_admin === 1,
                            onChange: ($event) => unref(form).is_admin = 1,
                            type: "radio",
                            id: "admin",
                            name: "is_admin",
                            class: "text-adminColor2 cursor-pointer focus:ring-0 dark:text-adminColor3"
                          }, null, 40, ["checked", "onChange"]),
                          createVNode("label", { for: "user" }, "کاربر"),
                          createVNode("input", {
                            checked: unref(form).is_admin === 0,
                            onChange: ($event) => unref(form).is_admin = 0,
                            type: "radio",
                            id: "user",
                            name: "is_admin",
                            class: "text-adminColor2 cursor-pointer focus:ring-0 dark:text-adminColor3"
                          }, null, 40, ["checked", "onChange"])
                        ])
                      ]),
                      createVNode("div", { class: "" }, [
                        createVNode("div", { class: "text-sm px-3" }, "جنسیت :"),
                        createVNode("div", { class: "flex items-center gap-4 p-3 bg-adminColor1 rounded-lg border-adminColor2 border-2 placeholder-adminColor2 focus:ring-adminColor2 focus:border-adminColor2 dark:bg-gray-600 dark:placeholder-adminColor4" }, [
                          createVNode("label", { for: "man" }, "آقا"),
                          createVNode("input", {
                            checked: __props.user.data.gender,
                            onChange: ($event) => unref(form).gender = 1,
                            type: "radio",
                            id: "man",
                            name: "gender",
                            class: "text-adminColor2 cursor-pointer focus:ring-0 dark:text-adminColor3"
                          }, null, 40, ["checked", "onChange"]),
                          createVNode("label", { for: "woman" }, "خانم"),
                          createVNode("input", {
                            checked: !__props.user.data.gender,
                            onChange: ($event) => unref(form).gender = 0,
                            type: "radio",
                            id: "woman",
                            name: "gender",
                            class: "text-adminColor2 cursor-pointer focus:ring-0 dark:text-adminColor3"
                          }, null, 40, ["checked", "onChange"])
                        ])
                      ])
                    ])
                  ]),
                  createVNode(_sfc_main$4, {
                    label: "آدرس:",
                    modelValue: unref(form).city,
                    "onUpdate:modelValue": ($event) => unref(form).city = $event
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode("textarea", {
                    name: "",
                    id: "",
                    onInput: (e) => unref(form).address = e.target.value,
                    class: "admin_inputs"
                  }, toDisplayString(__props.user.data.address.address), 41, ["onInput"]),
                  createVNode("div", { class: "*:text-center md:!justify-end" }, [
                    createVNode(_sfc_main$5, {
                      text: "ثبت",
                      type: "submit"
                    }),
                    createVNode(unref(Pe), {
                      href: _ctx.route("admin.users.index")
                    }, {
                      default: withCtx(() => [
                        createVNode(_sfc_main$5, {
                          text: "لغو",
                          type: "cancel"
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Users/edit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
