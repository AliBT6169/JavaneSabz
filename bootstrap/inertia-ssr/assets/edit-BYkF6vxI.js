import { ref, withCtx, unref, createVNode, withModifiers, useSSRContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$3 from "./AdminPictureInput-CGXGd8j2.js";
import _sfc_main$4 from "./AdminInput-B_6PSwEv.js";
import _sfc_main$5 from "./AdminActiveDeActiveInput-CpPYXX90.js";
import _sfc_main$7 from "./Admin-Button-BJNHb7jI.js";
import { P as Pe, c as useToast } from "../ssr.js";
import { toFormData } from "axios";
import _sfc_main$9 from "./ToastWarning-kOxz3Ro_.js";
import _sfc_main$6 from "./AdminTextArea-BptYrQik.js";
import _sfc_main$8 from "./AttributeConnectionItem-egIslnOF.js";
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
import "./AttributeProductVariationItem-q4LFK_Lk.js";
import "./AttributeProductItem-BEbuIW3_.js";
import "./AttributeCategoryItem-B-cl3_NN.js";
import "./AttributeBrandItem-CYqIvYXJ.js";
const _sfc_main = {
  __name: "edit",
  __ssrInlineRender: true,
  props: {
    attributeData: null
  },
  setup(__props) {
    const props = __props;
    const picture = ref(props.attributeData.data.icon);
    const loading = ref(false);
    const form = ref({
      id: props.attributeData.data.id,
      name: props.attributeData.data.name,
      description: props.attributeData.data.description,
      is_active: props.attributeData.data.is_active
    });
    ({
      brands: props.attributeData.data.brands,
      categories: props.attributeData.data.categories,
      products: props.attributeData.data.products,
      products_variations: props.attributeData.data.product_variations
    });
    const connections = ref({
      brands: props.attributeData.data.brands,
      categories: props.attributeData.data.categories,
      products: props.attributeData.data.products,
      products_variations: props.attributeData.data.product_variations
    });
    const sendData = async () => {
      const content = {
        component: _sfc_main$9,
        props: {
          message: "آیا مطمعن به ذخیره این خصوصیت هستید؟"
        },
        listeners: {
          set: async () => {
            loading.value = true;
            const formData = new FormData();
            toFormData(form.value, formData);
            if (typeof picture.value !== "string")
              formData.append("image", picture.value.get("image"));
            else
              formData.append("image", picture.value);
            connections.value.brands.map((item, index) => {
              formData.append("brand[" + index + "]", item);
            });
            connections.value.categories.map((item, index) => {
              formData.append("category[" + index + "]", item);
            });
            connections.value.products.map((item, index) => {
              formData.append("product[" + index + "]", item);
            });
            connections.value.products_variations.map((item, index) => {
              formData.append("product_variation[" + index + "]", item);
            });
            await axios.post(route("admin.attributes.update"), formData, {
              headers: {
                "Content-Type": "multipart/form-data",
                "X-HTTP-Method-Override": "PUT"
              }
            }).then((res) => {
              loading.value = false;
              useToast().success("عملیات بروزرسانی خصوصیت موفقیت آمیز بود");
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
            _push2(`<form${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$3, {
              modelValue: picture.value,
              "onUpdate:modelValue": ($event) => picture.value = $event
            }, null, _parent2, _scopeId));
            _push2(`<div class="space-y-6"${_scopeId}><div class="space-y-6 md:space-y-0 md:flex md:gap-4 md:justify-between"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$4, {
              name: "نام",
              modelValue: form.value.name,
              "onUpdate:modelValue": ($event) => form.value.name = $event
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$5, {
              modelValue: form.value.is_active,
              "onUpdate:modelValue": ($event) => form.value.is_active = $event
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
            _push2(ssrRenderComponent(_sfc_main$6, {
              modelValue: form.value.description,
              "onUpdate:modelValue": ($event) => form.value.description = $event
            }, null, _parent2, _scopeId));
            _push2(`<div class="space-y-2 md:space-y-0 md:flex md:gap-4 md:justify-end"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$7, {
              type: "submit",
              text: "ثبت"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Pe), {
              class: "block",
              href: _ctx.route("admin.attributes.index")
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
            _push2(`</div><div class="flex justify-center items-center flex-wrap gap-6 lg:justify-between"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$8, {
              "model-href": "admin.brands.show",
              modelValue: connections.value.brands,
              "onUpdate:modelValue": ($event) => connections.value.brands = $event,
              "model-name": "برند"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$8, {
              "model-href": "admin.categories.show",
              modelValue: connections.value.categories,
              "onUpdate:modelValue": ($event) => connections.value.categories = $event,
              "model-name": "دسته بندی"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$8, {
              "model-href": "admin.products.show",
              modelValue: connections.value.products,
              "onUpdate:modelValue": ($event) => connections.value.products = $event,
              "model-name": "محصول"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$8, {
              "model-href": "admin.productVariations.show",
              modelValue: connections.value.products_variations,
              "onUpdate:modelValue": ($event) => connections.value.products_variations = $event,
              "model-name": "موجودیت محصول"
            }, null, _parent2, _scopeId));
            _push2(`</div></div></form>`);
          } else {
            return [
              createVNode(_sfc_main$2, { loading: loading.value }, null, 8, ["loading"]),
              createVNode("form", {
                onSubmit: withModifiers(sendData, ["prevent"])
              }, [
                createVNode(_sfc_main$3, {
                  modelValue: picture.value,
                  "onUpdate:modelValue": ($event) => picture.value = $event
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                createVNode("div", { class: "space-y-6" }, [
                  createVNode("div", { class: "space-y-6 md:space-y-0 md:flex md:gap-4 md:justify-between" }, [
                    createVNode(_sfc_main$4, {
                      name: "نام",
                      modelValue: form.value.name,
                      "onUpdate:modelValue": ($event) => form.value.name = $event
                    }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                    createVNode(_sfc_main$5, {
                      modelValue: form.value.is_active,
                      "onUpdate:modelValue": ($event) => form.value.is_active = $event
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode(_sfc_main$6, {
                    modelValue: form.value.description,
                    "onUpdate:modelValue": ($event) => form.value.description = $event
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode("div", { class: "space-y-2 md:space-y-0 md:flex md:gap-4 md:justify-end" }, [
                    createVNode(_sfc_main$7, {
                      type: "submit",
                      text: "ثبت"
                    }),
                    createVNode(unref(Pe), {
                      class: "block",
                      href: _ctx.route("admin.attributes.index")
                    }, {
                      default: withCtx(() => [
                        createVNode(_sfc_main$7, {
                          type: "cancel",
                          text: "لغو"
                        })
                      ]),
                      _: 1
                    }, 8, ["href"])
                  ]),
                  createVNode("div", { class: "flex justify-center items-center flex-wrap gap-6 lg:justify-between" }, [
                    createVNode(_sfc_main$8, {
                      "model-href": "admin.brands.show",
                      modelValue: connections.value.brands,
                      "onUpdate:modelValue": ($event) => connections.value.brands = $event,
                      "model-name": "برند"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                    createVNode(_sfc_main$8, {
                      "model-href": "admin.categories.show",
                      modelValue: connections.value.categories,
                      "onUpdate:modelValue": ($event) => connections.value.categories = $event,
                      "model-name": "دسته بندی"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                    createVNode(_sfc_main$8, {
                      "model-href": "admin.products.show",
                      modelValue: connections.value.products,
                      "onUpdate:modelValue": ($event) => connections.value.products = $event,
                      "model-name": "محصول"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                    createVNode(_sfc_main$8, {
                      "model-href": "admin.productVariations.show",
                      modelValue: connections.value.products_variations,
                      "onUpdate:modelValue": ($event) => connections.value.products_variations = $event,
                      "model-name": "موجودیت محصول"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Attributes/edit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
