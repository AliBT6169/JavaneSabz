import { ref, onMounted, withCtx, unref, createVNode, withModifiers, openBlock, createBlock, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrRenderList } from "vue/server-renderer";
import _sfc_main$7 from "./Admin-Button-BJNHb7jI.js";
import { P as Pe, c as useToast } from "../ssr.js";
import _sfc_main$3 from "./AdminInput-B_6PSwEv.js";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$8 from "./ToastWarning-kOxz3Ro_.js";
import axios, { toFormData } from "axios";
import _sfc_main$5 from "./AdminDataList-Bgb17DEx.js";
import _sfc_main$6 from "./ProductVariationModal-CSg3Wshl.js";
import _sfc_main$4 from "./AdminActiveDeActiveInput-CpPYXX90.js";
import TipTapInput from "./TipTapInput-BNmlc__b.js";
import "./svg-component-D8Gz7d17.js";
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
  props: {
    Product: null
  },
  setup(__props) {
    const props = __props;
    const VariationsData = ref(props.Product.data.variations);
    const loading = ref(false);
    const equipments = ref([]);
    const equipmentSelected = ref(props.Product.data.equipments ?? []);
    const productImage = ref(props.Product.data.image);
    const form = ref({
      id: props.Product.data.id,
      name: props.Product.data.name,
      brand: props.Product.data.brand,
      category: props.Product.data.category,
      description: props.Product.data.description,
      is_active: props.Product.data.is_active
    });
    const imageToSend = ref(props.Product.data.image);
    const onFileChange = async (event) => {
      loading.value = true;
      const file = await checkIfItsHEIC(event.target.files[0]);
      productImage.value = event.target.files[0];
      imageToSend.value = file;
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
    onMounted(async () => {
      await axios.get(route("admin.equipments.getAll")).then((res) => {
        console.log(res.data.equipments);
        equipments.value = res.data.equipments;
      }).catch((err) => {
        console.log(err);
      });
    });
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
              formData.append("image", imageToSend.value);
            const filteredData = VariationsData.value.filter((item) => item.data !== void 0);
            for (let i = 0; i < equipmentSelected.value.length; i++) {
              formData.append("equipments[" + i + "]", equipmentSelected.value[i].id);
            }
            filteredData.map((item, index) => {
              if (item.data !== void 0) {
                formData.append("variation[" + index + "][id]", item.data.id ?? -1);
                formData.append("variation[" + index + "][size]", item.data.size);
                formData.append("variation[" + index + "][weight]", item.data.weight);
                formData.append("variation[" + index + "][price]", item.data.price);
                formData.append("variation[" + index + "][quantity]", item.data.quantity);
                formData.append("variation[" + index + "][off_sale]", item.data.off_sale);
                formData.append("variation[" + index + "][is_active]", item.data.is_active);
                formData.append("variation[" + index + "][is_special]", item.data.is_special === true ? 1 : 0);
                if (typeof item.data.passedImages !== "string")
                  item.data.passedImages.map((passedImage, passed_index) => {
                    formData.append("variation[" + index + "][passed_image][" + passed_index + "][id]", passedImage.id);
                    formData.append("variation[" + index + "][passed_image][" + passed_index + "][image]", passedImage.image);
                  });
                item.images.forEach((imageItem, imageIndex) => {
                  formData.append("variation[" + index + "][image][" + imageIndex + "]", imageItem);
                });
              }
            });
            console.log(formData);
            await axios.post(route("admin.products.update"), formData, {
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
    const VariationDataChanged = (index, value) => {
      VariationsData.value[index] = value;
    };
    const VariationDelete = (index) => {
      const content = {
        component: _sfc_main$8,
        props: {
          message: "آیا مطمعن به حذف این سایز از محصول هستید؟"
        },
        listeners: {
          set: () => {
            document.getElementById("product_variation_modal" + index).style.display = "none";
            VariationsData.value[index].data = void 0;
          }
        }
      };
      useToast().warning(content);
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, { loading: loading.value }, null, _parent2, _scopeId));
            _push2(`<form class="pb-20" data-v-a1a11465${_scopeId}><label for="image" class="mb-4 cursor-pointer m-auto duration-300 size-40 rounded-full border-4 border-adminColor2 dark:border-adminColor3 hover:scale-95 block overflow-hidden" data-v-a1a11465${_scopeId}><input type="file" id="image" accept="
    .jpg,.jpeg,.png,.gif,.webp,.svg,.bmp,.tif,.tiff,
    .ico,.heic,.heif,.avif,.jfif,.pjpeg,.pjp,
    .raw,.arw,.cr2,.cr3,.nef,.orf,.raf,.rw2,.sr2,.dng" class="invisible absolute" data-v-a1a11465${_scopeId}><img${ssrRenderAttr("src", productImage.value === "" ? "/images/default/product.png" : productImage.value)} class="size-full" alt="" data-v-a1a11465${_scopeId}></label><div class="space-y-6 *:space-y-6 *:md:space-y-0 *:md:flex *:md:justify-between *:md:items-center *:md:gap-6" data-v-a1a11465${_scopeId}><div class="" data-v-a1a11465${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$3, {
              name: "نام محصول",
              modelValue: form.value.name,
              "onUpdate:modelValue": ($event) => form.value.name = $event
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$4, {
              modelValue: form.value.is_active,
              "onUpdate:modelValue": ($event) => form.value.is_active = $event
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="" data-v-a1a11465${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$5, {
              onSelected: ($event) => form.value.category = $event,
              default_value: form.value.category,
              label: "دسته بندی",
              route: _ctx.route("admin.categories.show")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$5, {
              onSelected: ($event) => form.value.brand = $event,
              default_value: form.value.brand,
              label: "برند",
              route: _ctx.route("admin.brands.show")
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="" data-v-a1a11465${_scopeId}>`);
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
            _push2(`<div class="w-full" data-v-a1a11465${_scopeId}></div></div><div class="!block !space-y-0" data-v-a1a11465${_scopeId}><div class="pr-3" data-v-a1a11465${_scopeId}>توضیحات :</div>`);
            _push2(ssrRenderComponent(TipTapInput, {
              content: form.value.description,
              "onUpdate:content": ($event) => form.value.description = $event,
              label: "توضیحات محصول",
              "media-upload": false
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="flex !justify-center flex-wrap gap-5 !space-y-0" data-v-a1a11465${_scopeId}><!--[-->`);
            ssrRenderList(VariationsData.value, (item, index) => {
              _push2(ssrRenderComponent(_sfc_main$6, {
                id: "product_variation_modal" + index,
                variation_data: item,
                onDelete: ($event) => VariationDelete(index),
                key: index,
                onDataSend: ($event) => VariationDataChanged(index, $event),
                component_index: index
              }, null, _parent2, _scopeId));
            });
            _push2(`<!--]--><div class="py-10 px-12 rounded-xl cursor-pointer bg-black/30 text-5xl" data-v-a1a11465${_scopeId}>+ </div></div><div class="*:text-center md:!justify-end *:my-2" data-v-a1a11465${_scopeId}>`);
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
              createVNode("form", {
                onSubmit: withModifiers(saveChanges, ["prevent"]),
                class: "pb-20"
              }, [
                createVNode("label", {
                  for: "image",
                  class: "mb-4 cursor-pointer m-auto duration-300 size-40 rounded-full border-4 border-adminColor2 dark:border-adminColor3 hover:scale-95 block overflow-hidden"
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
                    class: "size-full",
                    alt: ""
                  }, null, 8, ["src"])
                ]),
                createVNode("div", { class: "space-y-6 *:space-y-6 *:md:space-y-0 *:md:flex *:md:justify-between *:md:items-center *:md:gap-6" }, [
                  createVNode("div", { class: "" }, [
                    createVNode(_sfc_main$3, {
                      name: "نام محصول",
                      modelValue: form.value.name,
                      "onUpdate:modelValue": ($event) => form.value.name = $event
                    }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                    createVNode(_sfc_main$4, {
                      modelValue: form.value.is_active,
                      "onUpdate:modelValue": ($event) => form.value.is_active = $event
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "" }, [
                    createVNode(_sfc_main$5, {
                      onSelected: ($event) => form.value.category = $event,
                      default_value: form.value.category,
                      label: "دسته بندی",
                      route: _ctx.route("admin.categories.show")
                    }, null, 8, ["onSelected", "default_value", "route"]),
                    createVNode(_sfc_main$5, {
                      onSelected: ($event) => form.value.brand = $event,
                      default_value: form.value.brand,
                      label: "برند",
                      route: _ctx.route("admin.brands.show")
                    }, null, 8, ["onSelected", "default_value", "route"])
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
                        id: "product_variation_modal" + index,
                        variation_data: item,
                        onDelete: ($event) => VariationDelete(index),
                        key: index,
                        onDataSend: ($event) => VariationDataChanged(index, $event),
                        component_index: index
                      }, null, 8, ["id", "variation_data", "onDelete", "onDataSend", "component_index"]);
                    }), 128)),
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Products/edit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const edit = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a1a11465"]]);
export {
  edit as default
};
