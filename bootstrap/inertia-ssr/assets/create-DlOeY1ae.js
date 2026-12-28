import { ref, onMounted, withCtx, unref, createVNode, createTextVNode, withDirectives, vShow, withModifiers, openBlock, createBlock, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrRenderStyle, ssrRenderList } from "vue/server-renderer";
import _sfc_main$7 from "./Admin-Button-BJNHb7jI.js";
import { P as Pe, c as useToast } from "../ssr.js";
import _sfc_main$4 from "./AdminInput-B_6PSwEv.js";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$8 from "./ToastWarning-kOxz3Ro_.js";
import axios, { toFormData } from "axios";
import _sfc_main$5 from "./AdminDataList-Bgb17DEx.js";
import _sfc_main$6 from "./ProductVariationModal-CSg3Wshl.js";
import ProductAssistant from "./ProductAssistant-CsCjWfyU.js";
import TipTapInput from "./TipTapInput-BNmlc__b.js";
import _sfc_main$3 from "./svg-component-D8Gz7d17.js";
import _sfc_main$2 from "./LoadingComponent-DA78cC7l.js";
import Multiselect from "vue-multiselect";
/* empty css                                                                      */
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
import "./AdminSideBar-CP-7sOni.js";
import "./AdminSidbarItem-BL4pCIjw.js";
import "./AdminActiveDeActiveInput-CpPYXX90.js";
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
  __name: "create",
  __ssrInlineRender: true,
  setup(__props) {
    const VariationsData = ref([]);
    const productImage = ref("");
    const equipments = ref([]);
    const loading = ref(false);
    const equipmentSelected = ref([]);
    const assistantOpen = ref(false);
    onMounted(async () => {
      await axios.get(route("admin.equipments.getAll")).then((res) => {
        console.log(res.data.equipments);
        equipments.value = res.data.equipments;
      }).catch((err) => {
        console.log(err);
      });
    });
    const form = ref({
      name: "",
      brand: "",
      category: "",
      description: "",
      is_active: 1
    });
    const fileToSend = ref("");
    const onFileChange = async (event) => {
      loading.value = true;
      const file = await checkIfItsHEIC(event.target.files[0]);
      productImage.value = file;
      fileToSend.value = file;
      if (file) {
        const reader = new FileReader();
        reader.onloadend = (e) => {
          productImage.value = e.target.result;
        };
        reader.readAsDataURL(file);
      } else {
        productImage.value = "";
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
    const saveChanges = async () => {
      const content = {
        component: _sfc_main$8,
        props: {
          message: "آیا مطمعن به ساخت این محصول هستید؟"
        },
        listeners: {
          set: async () => {
            loading.value = true;
            const formData = new FormData();
            toFormData(form.value, formData);
            if (document.querySelector("#image").files[0] != null)
              formData.append("image", fileToSend.value);
            for (let i = 0; i < equipmentSelected.value.length; i++) {
              formData.append("equipments[" + i + "]", equipmentSelected.value[i].id);
            }
            VariationsData.value.map((item, index) => {
              if (item.data !== void 0) {
                formData.append("variation[" + index + "][size]", item.data.size);
                formData.append("variation[" + index + "][weight]", item.data.weight);
                formData.append("variation[" + index + "][price]", item.data.price);
                formData.append("variation[" + index + "][quantity]", item.data.quantity);
                formData.append("variation[" + index + "][off_sale]", item.data.off_sale);
                formData.append("variation[" + index + "][is_active]", item.data.is_active);
                formData.append("variation[" + index + "][is_special]", item.data.is_special === true ? 1 : 0);
                let counter = 0;
                item.images.forEach((imageItem) => {
                  formData.append("variation[" + index + "][image][" + counter + "]", imageItem);
                  counter++;
                });
              }
            });
            await axios.post(route("admin.products.store"), formData).then((res) => {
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
    const VariationDataChanged = (index, value) => {
      VariationsData.value[index] = value;
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, { loading: loading.value }, null, _parent2, _scopeId));
            _push2(`<div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3" data-v-39b95e4f${_scopeId}><div class="product-create-modes" role="group" aria-label="روش افزودن محصول" data-v-39b95e4f${_scopeId}><button type="button"${ssrRenderAttr("aria-pressed", !assistantOpen.value)} data-v-39b95e4f${_scopeId}>افزودن دستی</button><button type="button"${ssrRenderAttr("aria-pressed", assistantOpen.value)} data-v-39b95e4f${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$3, {
              name: "magic",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(` دستیار افزودن محصول </button></div>`);
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("admin.products.index"),
              class: "product-create-back"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$3, {
                    name: "chev-right",
                    "aria-hidden": "true"
                  }, null, _parent3, _scopeId2));
                  _push3(` فهرست محصولات `);
                } else {
                  return [
                    createVNode(_sfc_main$3, {
                      name: "chev-right",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" فهرست محصولات ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
            _push2(ssrRenderComponent(ProductAssistant, {
              style: assistantOpen.value ? null : { display: "none" }
            }, null, _parent2, _scopeId));
            _push2(`<form style="${ssrRenderStyle(!assistantOpen.value ? null : { display: "none" })}" class="pb-20" data-v-39b95e4f${_scopeId}><label for="image" class="mb-4 cursor-pointer w-60 m-auto flex justify-center items-center duration-300 hover:scale-95 overflow-hidden" data-v-39b95e4f${_scopeId}><input type="file" id="image" accept="
    .jpg,.jpeg,.png,.gif,.webp,.svg,.bmp,.tif,.tiff,
    .ico,.heic,.heif,.avif,.jfif,.pjpeg,.pjp,
    .raw,.arw,.cr2,.cr3,.nef,.orf,.raf,.rw2,.sr2,.dng" class="invisible absolute" data-v-39b95e4f${_scopeId}><img${ssrRenderAttr("src", productImage.value === "" ? "/images/default/product.png" : productImage.value)} class="size-40 rounded-full border-4 border-adminColor2 dark:border-adminColor3" alt="" data-v-39b95e4f${_scopeId}></label><div class="space-y-6 *:space-y-6 *:md:space-y-0 *:md:flex *:md:justify-between *:md:items-center *:md:gap-6" data-v-39b95e4f${_scopeId}><div class="" data-v-39b95e4f${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$4, {
              name: "نام محصول",
              modelValue: form.value.name,
              "onUpdate:modelValue": ($event) => form.value.name = $event
            }, null, _parent2, _scopeId));
            _push2(`<div class="w-full" data-v-39b95e4f${_scopeId}><div class="text-sm px-3" data-v-39b95e4f${_scopeId}>وضعیت :</div><div class="flex items-center gap-4 p-3 bg-adminColor1 rounded-lg border-adminColor2 border-2 placeholder-adminColor2 focus:ring-adminColor2 focus:border-adminColor2 dark:bg-gray-600 dark:placeholder-adminColor4" data-v-39b95e4f${_scopeId}><label for="active" data-v-39b95e4f${_scopeId}>فعال</label><input checked type="radio" id="active" name="is_active" class="text-adminColor2 cursor-pointer focus:ring-0 dark:text-adminColor3" data-v-39b95e4f${_scopeId}><label for="de_active" data-v-39b95e4f${_scopeId}>غیر فعال</label><input type="radio" id="de_active" name="is_active" class="text-adminColor2 cursor-pointer focus:ring-0 dark:text-adminColor3" data-v-39b95e4f${_scopeId}></div></div></div><div class="" data-v-39b95e4f${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$5, {
              onSelected: ($event) => form.value.category = $event,
              key: "brand",
              label: "دسته بندی",
              route: _ctx.route("admin.categories.show")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$5, {
              onSelected: ($event) => form.value.brand = $event,
              key: "category",
              label: "برند",
              route: _ctx.route("admin.brands.show")
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="" data-v-39b95e4f${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Multiselect), {
              "deselect-label": "برای حذف کلیک کنید",
              "select-label": "برای انتخاب کلیک کنید",
              options: equipments.value,
              modelValue: equipmentSelected.value,
              "onUpdate:modelValue": ($event) => equipmentSelected.value = $event,
              multiple: true,
              placeholder: "جزئیات محصول را انتخاب کنید",
              "track-by": "id",
              label: "name"
            }, null, _parent2, _scopeId));
            _push2(`<div class="w-full" data-v-39b95e4f${_scopeId}></div></div><div class="!block !space-y-0" data-v-39b95e4f${_scopeId}><div class="pr-3" data-v-39b95e4f${_scopeId}>توضیحات :</div>`);
            _push2(ssrRenderComponent(TipTapInput, {
              content: form.value.description,
              "onUpdate:content": ($event) => form.value.description = $event,
              label: "توضیحات محصول",
              "media-upload": false
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="flex !justify-center flex-wrap gap-5 !space-y-0" data-v-39b95e4f${_scopeId}><!--[-->`);
            ssrRenderList(VariationsData.value, (item, index) => {
              _push2(ssrRenderComponent(_sfc_main$6, {
                variation_data: "",
                onDelete: ($event) => VariationsData.value.splice(index, 1),
                onDataSend: ($event) => VariationDataChanged(index, $event),
                component_index: index
              }, null, _parent2, _scopeId));
            });
            _push2(`<!--]--><div class="py-10 px-12 rounded-xl cursor-pointer bg-black/30 text-5xl" data-v-39b95e4f${_scopeId}>+ </div></div><div class="*:text-center md:!justify-end *:my-2" data-v-39b95e4f${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$7, {
              text: "ثبت",
              type: "submit"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("admin.products.index")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$7, {
                    text: "لغو",
                    type: "cancel"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$7, {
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
              createVNode("div", { class: "mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3" }, [
                createVNode("div", {
                  class: "product-create-modes",
                  role: "group",
                  "aria-label": "روش افزودن محصول"
                }, [
                  createVNode("button", {
                    type: "button",
                    "aria-pressed": !assistantOpen.value,
                    onClick: ($event) => assistantOpen.value = false
                  }, "افزودن دستی", 8, ["aria-pressed", "onClick"]),
                  createVNode("button", {
                    type: "button",
                    "aria-pressed": assistantOpen.value,
                    onClick: ($event) => assistantOpen.value = true
                  }, [
                    createVNode(_sfc_main$3, {
                      name: "magic",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" دستیار افزودن محصول ")
                  ], 8, ["aria-pressed", "onClick"])
                ]),
                createVNode(unref(Pe), {
                  href: _ctx.route("admin.products.index"),
                  class: "product-create-back"
                }, {
                  default: withCtx(() => [
                    createVNode(_sfc_main$3, {
                      name: "chev-right",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" فهرست محصولات ")
                  ]),
                  _: 1
                }, 8, ["href"])
              ]),
              withDirectives(createVNode(ProductAssistant, null, null, 512), [
                [vShow, assistantOpen.value]
              ]),
              withDirectives(createVNode("form", {
                onSubmit: withModifiers(saveChanges, ["prevent"]),
                class: "pb-20"
              }, [
                createVNode("label", {
                  for: "image",
                  class: "mb-4 cursor-pointer w-60 m-auto flex justify-center items-center duration-300 hover:scale-95 overflow-hidden"
                }, [
                  createVNode("input", {
                    type: "file",
                    id: "image",
                    accept: "\n    .jpg,.jpeg,.png,.gif,.webp,.svg,.bmp,.tif,.tiff,\n    .ico,.heic,.heif,.avif,.jfif,.pjpeg,.pjp,\n    .raw,.arw,.cr2,.cr3,.nef,.orf,.raf,.rw2,.sr2,.dng",
                    class: "invisible absolute",
                    onChange: onFileChange
                  }, null, 32),
                  createVNode("img", {
                    src: productImage.value === "" ? "/images/default/product.png" : productImage.value,
                    class: "size-40 rounded-full border-4 border-adminColor2 dark:border-adminColor3",
                    alt: ""
                  }, null, 8, ["src"])
                ]),
                createVNode("div", { class: "space-y-6 *:space-y-6 *:md:space-y-0 *:md:flex *:md:justify-between *:md:items-center *:md:gap-6" }, [
                  createVNode("div", { class: "" }, [
                    createVNode(_sfc_main$4, {
                      name: "نام محصول",
                      modelValue: form.value.name,
                      "onUpdate:modelValue": ($event) => form.value.name = $event
                    }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                    createVNode("div", { class: "w-full" }, [
                      createVNode("div", { class: "text-sm px-3" }, "وضعیت :"),
                      createVNode("div", { class: "flex items-center gap-4 p-3 bg-adminColor1 rounded-lg border-adminColor2 border-2 placeholder-adminColor2 focus:ring-adminColor2 focus:border-adminColor2 dark:bg-gray-600 dark:placeholder-adminColor4" }, [
                        createVNode("label", { for: "active" }, "فعال"),
                        createVNode("input", {
                          checked: "",
                          onChange: ($event) => form.value.is_active = 1,
                          type: "radio",
                          id: "active",
                          name: "is_active",
                          class: "text-adminColor2 cursor-pointer focus:ring-0 dark:text-adminColor3"
                        }, null, 40, ["onChange"]),
                        createVNode("label", { for: "de_active" }, "غیر فعال"),
                        createVNode("input", {
                          onChange: ($event) => form.value.is_active = 0,
                          type: "radio",
                          id: "de_active",
                          name: "is_active",
                          class: "text-adminColor2 cursor-pointer focus:ring-0 dark:text-adminColor3"
                        }, null, 40, ["onChange"])
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "" }, [
                    createVNode(_sfc_main$5, {
                      onSelected: ($event) => form.value.category = $event,
                      key: "brand",
                      label: "دسته بندی",
                      route: _ctx.route("admin.categories.show")
                    }, null, 8, ["onSelected", "route"]),
                    createVNode(_sfc_main$5, {
                      onSelected: ($event) => form.value.brand = $event,
                      key: "category",
                      label: "برند",
                      route: _ctx.route("admin.brands.show")
                    }, null, 8, ["onSelected", "route"])
                  ]),
                  createVNode("div", { class: "" }, [
                    createVNode(unref(Multiselect), {
                      "deselect-label": "برای حذف کلیک کنید",
                      "select-label": "برای انتخاب کلیک کنید",
                      options: equipments.value,
                      modelValue: equipmentSelected.value,
                      "onUpdate:modelValue": ($event) => equipmentSelected.value = $event,
                      multiple: true,
                      placeholder: "جزئیات محصول را انتخاب کنید",
                      "track-by": "id",
                      label: "name"
                    }, null, 8, ["options", "modelValue", "onUpdate:modelValue"]),
                    createVNode("div", { class: "w-full" })
                  ]),
                  createVNode("div", { class: "!block !space-y-0" }, [
                    createVNode("div", { class: "pr-3" }, "توضیحات :"),
                    createVNode(TipTapInput, {
                      content: form.value.description,
                      "onUpdate:content": ($event) => form.value.description = $event,
                      label: "توضیحات محصول",
                      "media-upload": false
                    }, null, 8, ["content", "onUpdate:content"])
                  ]),
                  createVNode("div", { class: "flex !justify-center flex-wrap gap-5 !space-y-0" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(VariationsData.value, (item, index) => {
                      return openBlock(), createBlock(_sfc_main$6, {
                        variation_data: "",
                        onDelete: ($event) => VariationsData.value.splice(index, 1),
                        onDataSend: ($event) => VariationDataChanged(index, $event),
                        component_index: index
                      }, null, 8, ["onDelete", "onDataSend", "component_index"]);
                    }), 256)),
                    createVNode("div", {
                      class: "py-10 px-12 rounded-xl cursor-pointer bg-black/30 text-5xl",
                      onClick: () => VariationsData.value.push([])
                    }, "+ ", 8, ["onClick"])
                  ]),
                  createVNode("div", { class: "*:text-center md:!justify-end *:my-2" }, [
                    createVNode(_sfc_main$7, {
                      text: "ثبت",
                      type: "submit"
                    }),
                    createVNode(unref(Pe), {
                      href: _ctx.route("admin.products.index")
                    }, {
                      default: withCtx(() => [
                        createVNode(_sfc_main$7, {
                          text: "لغو",
                          type: "cancel"
                        })
                      ]),
                      _: 1
                    }, 8, ["href"])
                  ])
                ])
              ], 544), [
                [vShow, !assistantOpen.value]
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Products/create.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const create = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-39b95e4f"]]);
export {
  create as default
};
