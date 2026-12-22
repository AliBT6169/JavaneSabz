import { ref, withCtx, unref, createVNode, withModifiers, openBlock, createBlock, withDirectives, vModelText, vModelCheckbox, createTextVNode, createCommentVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrInterpolate } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$4 from "./AdminInput-B_6PSwEv.js";
import _sfc_main$8 from "./Admin-Button-BJNHb7jI.js";
import { P as Pe, c as useToast } from "../ssr.js";
import _sfc_main$9 from "./ToastWarning-kOxz3Ro_.js";
import _sfc_main$6 from "./AdminOrderItemsModal-D7hNibk8.js";
import _sfc_main$3 from "./Admin-Address-DKbBU7uZ.js";
import _sfc_main$7 from "./SelectOrderUserModal-DlbVcRy8.js";
import _sfc_main$5 from "./adminCheckBoxInput-DG_eZgs3.js";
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
import "axios";
import "./AdminSideBar-CP-7sOni.js";
import "./AdminSidbarItem-BL4pCIjw.js";
import "./AdminOrderProductSelectItem-C7Hx4mLw.js";
const _sfc_main = {
  __name: "create",
  __ssrInlineRender: true,
  setup(__props) {
    const form = ref({
      manual_payment_confirmed: false,
      payment_reference: "",
      status: -1,
      coupon_amount: 0,
      address: null,
      delivery_methode: "pishtaz",
      city: 126,
      postal_code: null,
      user: null
    });
    const total_amount = ref(0);
    const loading = ref(false);
    const VAT = ref(0);
    const delivery_amount = ref(0);
    ref(0);
    const paying_amount = ref(0);
    const products = ref([]);
    let quoteSequence = 0;
    const payAmountChanged = () => productSelection(null);
    const productSelection = async (items) => {
      var _a, _b;
      products.value = items === null ? products.value : items;
      const sequence = ++quoteSequence;
      if (!products.value.length) {
        total_amount.value = delivery_amount.value = VAT.value = paying_amount.value = 0;
        return;
      }
      try {
        const { data } = await axios.post(route("admin.orders.quote"), {
          city: form.value.city,
          coupon_amount: Math.trunc(Number(form.value.coupon_amount) || 0),
          items: products.value.map((item) => ({ id: item.id, order_quantity: Number(item.order_quantity) }))
        });
        if (sequence !== quoteSequence) return;
        total_amount.value = data.total_amount;
        delivery_amount.value = data.delivery_amount;
        VAT.value = data.VAT;
        paying_amount.value = data.paying_amount;
      } catch (error) {
        useToast().error(((_b = (_a = error.response) == null ? void 0 : _a.data) == null ? void 0 : _b.message) || "محاسبه مبلغ انجام نشد.");
      }
    };
    const sendData = async () => {
      const content = {
        component: _sfc_main$9,
        props: {
          message: "آیا مطمعن به ذخیره این سفارش هستید؟"
        },
        listeners: {
          set: async () => {
            loading.value = true;
            const filteredProducts = ref(products.value.map(({
              images,
              name,
              value,
              weight,
              price,
              quantity,
              sale_price,
              order_item_id,
              delivery_amount: delivery_amount2,
              off_sale,
              ...rest
            }) => rest));
            const data = ref(form.value);
            data.value.items = filteredProducts.value;
            await axios.post(route("admin.orders.store"), data.value).then((res) => {
              loading.value = false;
              useToast().success(res.data);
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
            if (form.value.status >= 0) {
              _push2(`<div class="p-4 space-y-3"${_scopeId}><p${_scopeId}>در صورت ثبت پرداخت دستی، شناسه رسید و تأیید دریافت واقعی وجه لازم است.</p><input${ssrRenderAttr("value", form.value.payment_reference)} placeholder="شناسه رسید پرداخت" maxlength="100" class="text-black"${_scopeId}><label class="block"${_scopeId}><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(form.value.manual_payment_confirmed) ? ssrLooseContain(form.value.manual_payment_confirmed, null) : form.value.manual_payment_confirmed) ? " checked" : ""}${_scopeId}> دریافت وجه را بررسی و تأیید می‌کنم.</label></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="space-y-6 py-4 *:w-full *:h-fit md:space-y-0 md:flex md:flex-wrap md:items-center md:justify-center md:gap-5 *:md:w-[45%]"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$3, {
              modelValue: form.value.city,
              "onUpdate:modelValue": [($event) => form.value.city = $event, ($event) => productSelection(null)]
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$4, {
              modelValue: form.value.address,
              "onUpdate:modelValue": ($event) => form.value.address = $event,
              name: "آدرس"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$4, {
              modelValue: form.value.postal_code,
              "onUpdate:modelValue": ($event) => form.value.postal_code = $event,
              name: "کد پستی"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$5, {
              modelValue: form.value.delivery_methode,
              "onUpdate:modelValue": ($event) => form.value.delivery_methode = $event
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$4, {
              onInput: payAmountChanged,
              type: "number",
              modelValue: form.value.coupon_amount,
              "onUpdate:modelValue": ($event) => form.value.coupon_amount = $event,
              name: "تخفیف"
            }, null, _parent2, _scopeId));
            _push2(`<div class="border-2 pr-2 rounded-xl border-adminColor3 h-fit items-center flex justify-between w-full"${_scopeId}><div class=""${_scopeId}>وضعیت:</div><select class="adminOrderEditItems w-60 text-center cursor-pointer bg-adminColor2 dark:bg-adminColor4" name="" id=""${_scopeId}><option${ssrIncludeBooleanAttr(form.value.status === -1) ? " selected" : ""} value="-1"${_scopeId}>در انتظار پرداخت </option><option${ssrIncludeBooleanAttr(form.value.status === 0) ? " selected" : ""} value="0"${_scopeId}>در انتظار تایید</option><option${ssrIncludeBooleanAttr(form.value.status === 1) ? " selected" : ""} value="1"${_scopeId}>در انتظار آماده سازی</option><option${ssrIncludeBooleanAttr(form.value.status === 2) ? " selected" : ""} value="2"${_scopeId}>ارسال شده</option></select></div><div class="adminOrderEditItems"${_scopeId}><div class=""${_scopeId}>هزینه ارسال:</div><div class=""${_scopeId}>${ssrInterpolate(delivery_amount.value.toLocaleString("fa-IR"))}</div></div><div class="adminOrderEditItems"${_scopeId}><div class=""${_scopeId}>مالیات:</div><div class=""${_scopeId}>${ssrInterpolate(VAT.value.toLocaleString("fa-IR"))}</div></div><div class="adminOrderEditItems"${_scopeId}><div class=""${_scopeId}>جمع کل:</div><div class=""${_scopeId}>${ssrInterpolate(total_amount.value.toLocaleString("fa-IR"))}</div></div><div class="adminOrderEditItems"${_scopeId}><div class=""${_scopeId}>مبلغ پرداختی:</div><div class=""${_scopeId}>${ssrInterpolate(paying_amount.value.toLocaleString("fa-IR"))}</div></div><div class="space-y-6 py-4 !h-fit *:w-full md:space-y-0 md:flex md:flex-wrap md:justify-center md:gap-5 *:md:w-[45%]"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$6, {
              onDataSend: ($event) => productSelection($event)
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$7, {
              modelValue: form.value.user,
              "onUpdate:modelValue": ($event) => form.value.user = $event
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="space-y-2 md:space-y-0 md:flex md:gap-4 md:justify-end md:!w-[90%]"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$8, {
              type: "submit",
              text: "ثبت"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Pe), {
              class: "block",
              href: _ctx.route("admin.orders.index")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$8, {
                    type: "cancel",
                    text: "لغو"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$8, {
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
                form.value.status >= 0 ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "p-4 space-y-3"
                }, [
                  createVNode("p", null, "در صورت ثبت پرداخت دستی، شناسه رسید و تأیید دریافت واقعی وجه لازم است."),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => form.value.payment_reference = $event,
                    placeholder: "شناسه رسید پرداخت",
                    maxlength: "100",
                    class: "text-black"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, form.value.payment_reference]
                  ]),
                  createVNode("label", { class: "block" }, [
                    withDirectives(createVNode("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": ($event) => form.value.manual_payment_confirmed = $event
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelCheckbox, form.value.manual_payment_confirmed]
                    ]),
                    createTextVNode(" دریافت وجه را بررسی و تأیید می‌کنم.")
                  ])
                ])) : createCommentVNode("", true),
                createVNode("div", { class: "space-y-6 py-4 *:w-full *:h-fit md:space-y-0 md:flex md:flex-wrap md:items-center md:justify-center md:gap-5 *:md:w-[45%]" }, [
                  createVNode(_sfc_main$3, {
                    modelValue: form.value.city,
                    "onUpdate:modelValue": [($event) => form.value.city = $event, ($event) => productSelection(null)]
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(_sfc_main$4, {
                    modelValue: form.value.address,
                    "onUpdate:modelValue": ($event) => form.value.address = $event,
                    name: "آدرس"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(_sfc_main$4, {
                    modelValue: form.value.postal_code,
                    "onUpdate:modelValue": ($event) => form.value.postal_code = $event,
                    name: "کد پستی"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(_sfc_main$5, {
                    modelValue: form.value.delivery_methode,
                    "onUpdate:modelValue": ($event) => form.value.delivery_methode = $event
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(_sfc_main$4, {
                    onInput: payAmountChanged,
                    type: "number",
                    modelValue: form.value.coupon_amount,
                    "onUpdate:modelValue": ($event) => form.value.coupon_amount = $event,
                    name: "تخفیف"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode("div", { class: "border-2 pr-2 rounded-xl border-adminColor3 h-fit items-center flex justify-between w-full" }, [
                    createVNode("div", { class: "" }, "وضعیت:"),
                    createVNode("select", {
                      onChange: ($event) => form.value.status = Number($event.target.value),
                      class: "adminOrderEditItems w-60 text-center cursor-pointer bg-adminColor2 dark:bg-adminColor4",
                      name: "",
                      id: ""
                    }, [
                      createVNode("option", {
                        selected: form.value.status === -1,
                        value: "-1"
                      }, "در انتظار پرداخت ", 8, ["selected"]),
                      createVNode("option", {
                        selected: form.value.status === 0,
                        value: "0"
                      }, "در انتظار تایید", 8, ["selected"]),
                      createVNode("option", {
                        selected: form.value.status === 1,
                        value: "1"
                      }, "در انتظار آماده سازی", 8, ["selected"]),
                      createVNode("option", {
                        selected: form.value.status === 2,
                        value: "2"
                      }, "ارسال شده", 8, ["selected"])
                    ], 40, ["onChange"])
                  ]),
                  createVNode("div", { class: "adminOrderEditItems" }, [
                    createVNode("div", { class: "" }, "هزینه ارسال:"),
                    createVNode("div", { class: "" }, toDisplayString(delivery_amount.value.toLocaleString("fa-IR")), 1)
                  ]),
                  createVNode("div", { class: "adminOrderEditItems" }, [
                    createVNode("div", { class: "" }, "مالیات:"),
                    createVNode("div", { class: "" }, toDisplayString(VAT.value.toLocaleString("fa-IR")), 1)
                  ]),
                  createVNode("div", { class: "adminOrderEditItems" }, [
                    createVNode("div", { class: "" }, "جمع کل:"),
                    createVNode("div", { class: "" }, toDisplayString(total_amount.value.toLocaleString("fa-IR")), 1)
                  ]),
                  createVNode("div", { class: "adminOrderEditItems" }, [
                    createVNode("div", { class: "" }, "مبلغ پرداختی:"),
                    createVNode("div", { class: "" }, toDisplayString(paying_amount.value.toLocaleString("fa-IR")), 1)
                  ]),
                  createVNode("div", { class: "space-y-6 py-4 !h-fit *:w-full md:space-y-0 md:flex md:flex-wrap md:justify-center md:gap-5 *:md:w-[45%]" }, [
                    createVNode(_sfc_main$6, {
                      onDataSend: ($event) => productSelection($event)
                    }, null, 8, ["onDataSend"]),
                    createVNode(_sfc_main$7, {
                      modelValue: form.value.user,
                      "onUpdate:modelValue": ($event) => form.value.user = $event
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", { class: "space-y-2 md:space-y-0 md:flex md:gap-4 md:justify-end md:!w-[90%]" }, [
                    createVNode(_sfc_main$8, {
                      type: "submit",
                      text: "ثبت"
                    }),
                    createVNode(unref(Pe), {
                      class: "block",
                      href: _ctx.route("admin.orders.index")
                    }, {
                      default: withCtx(() => [
                        createVNode(_sfc_main$8, {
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Order/create.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
