import { reactive, withCtx, unref, createTextVNode, createVNode, openBlock, createBlock, Fragment, renderList, withModifiers, toDisplayString, withDirectives, vModelText, vModelCheckbox, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain } from "vue/server-renderer";
import { P as Pe, c as useToast, e as errorMessage } from "../ssr.js";
import axios from "axios";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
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
const _sfc_main = {
  __name: "Finance",
  __ssrInlineRender: true,
  props: { refunds: Object, attempts: Object, pendingZibal: Object },
  setup(__props) {
    const forms = reactive({});
    function form(key) {
      return forms[key] || (forms[key] = { reference: "", confirmed: false, busy: false });
    }
    async function submit(kind, record) {
      const state = form(`${kind}-${record.id}`);
      if (state.busy || !state.confirmed) return;
      state.busy = true;
      try {
        await axios.post(route(kind === "refund" ? "admin.finance.refund" : "admin.finance.resolve", record.id), {
          reference: state.reference,
          confirmed: state.confirmed,
          resolution: record.status === 3 ? "refunded" : "not_charged"
        });
        useToast().success("نتیجه رسیدگی ثبت شد.");
        router.reload();
      } catch (error) {
        useToast().error(errorMessage(error));
      } finally {
        state.busy = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<main class="p-5 space-y-8"${_scopeId}><h1 class="text-xl font-bold"${_scopeId}>پیگیری مالی</h1><p${_scopeId}>این فرم فقط نتیجه بررسی و انتقال وجه انجام‌شده را ثبت می‌کند. ابتدا گردش واقعی درگاه یا بانک را تطبیق دهید و سپس شناسه رسید را وارد کنید. ثبت فرم، انتقال وجه بانکی انجام نمی‌دهد.</p><section class="space-y-4"${_scopeId}><h2 class="font-bold"${_scopeId}>بازپرداخت سفارش</h2><!--[-->`);
            ssrRenderList(__props.refunds.data, (item) => {
              _push2(`<form class="p-4 border rounded space-y-3"${_scopeId}><p${_scopeId}>سفارش ${ssrInterpolate(item.code)} — مبلغ ${ssrInterpolate(Number(item.refund_amount).toLocaleString("fa-IR"))} تومان</p><input${ssrRenderAttr("value", form(`refund-${item.id}`).reference)} required minlength="3" maxlength="100" placeholder="شناسه رسید بانکی" class="text-black"${_scopeId}><label class="block"${_scopeId}><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(form(`refund-${item.id}`).confirmed) ? ssrLooseContain(form(`refund-${item.id}`).confirmed, null) : form(`refund-${item.id}`).confirmed) ? " checked" : ""} required${_scopeId}> بازپرداخت انجام شده و رسید آن بررسی شده است.</label><button${ssrIncludeBooleanAttr(form(`refund-${item.id}`).busy) ? " disabled" : ""} class="px-4 py-2 bg-green-700 text-white rounded"${_scopeId}>ثبت انجام بازپرداخت</button></form>`);
            });
            _push2(`<!--]--><nav class="flex gap-5"${_scopeId}>`);
            if (__props.refunds.prev_page_url) {
              _push2(ssrRenderComponent(unref(Pe), {
                href: __props.refunds.prev_page_url
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`قبلی`);
                  } else {
                    return [
                      createTextVNode("قبلی")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (__props.refunds.next_page_url) {
              _push2(ssrRenderComponent(unref(Pe), {
                href: __props.refunds.next_page_url
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`بعدی`);
                  } else {
                    return [
                      createTextVNode("بعدی")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</nav></section><section class="space-y-4"${_scopeId}><h2 class="font-bold"${_scopeId}>پرداخت‌های نیازمند تطبیق</h2><!--[-->`);
            ssrRenderList(__props.attempts.data, (item) => {
              _push2(`<form class="p-4 border rounded space-y-3"${_scopeId}><p${_scopeId}>تراکنش ${ssrInterpolate(item.id)} — سفارش ${ssrInterpolate(item.order_id)} — ${ssrInterpolate(Number(item.amount_rial).toLocaleString("fa-IR"))} ریال</p><p${_scopeId}>${ssrInterpolate(item.status === 3 ? "پرداخت دریافت‌شده باید پس از بررسی به پرداخت‌کننده مسترد شود." : "فقط پس از تأیید عدم برداشت وجه در پنل درگاه، این تلاش را ببندید.")}</p><input${ssrRenderAttr("value", form(`attempt-${item.id}`).reference)} required minlength="3" maxlength="100" placeholder="شناسه رسید یا پیگیری درگاه" class="text-black"${_scopeId}><label class="block"${_scopeId}><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(form(`attempt-${item.id}`).confirmed) ? ssrLooseContain(form(`attempt-${item.id}`).confirmed, null) : form(`attempt-${item.id}`).confirmed) ? " checked" : ""} required${_scopeId}> نتیجه واقعی بررسی شده است.</label><button${ssrIncludeBooleanAttr(form(`attempt-${item.id}`).busy) ? " disabled" : ""} class="px-4 py-2 bg-green-700 text-white rounded"${_scopeId}>ثبت نتیجه رسیدگی</button></form>`);
            });
            _push2(`<!--]--><nav class="flex gap-5"${_scopeId}>`);
            if (__props.attempts.prev_page_url) {
              _push2(ssrRenderComponent(unref(Pe), {
                href: __props.attempts.prev_page_url
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`قبلی`);
                  } else {
                    return [
                      createTextVNode("قبلی")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (__props.attempts.next_page_url) {
              _push2(ssrRenderComponent(unref(Pe), {
                href: __props.attempts.next_page_url
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`بعدی`);
                  } else {
                    return [
                      createTextVNode("بعدی")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</nav></section>`);
            if (__props.pendingZibal.data.length) {
              _push2(`<section class="space-y-4"${_scopeId}><h2 class="font-bold"${_scopeId}>پرداخت‌های معلق زیبال</h2><p${_scopeId}>سامانه وضعیت این پرداخت‌ها را دوباره از زیبال استعلام می‌کند. برای پیگیری در پنل زیبال از شناسه پیگیری استفاده کنید.</p><ul class="space-y-2"${_scopeId}><!--[-->`);
              ssrRenderList(__props.pendingZibal.data, (item) => {
                _push2(`<li${_scopeId}> تراکنش ${ssrInterpolate(item.id)} — سفارش ${ssrInterpolate(item.order_id)} — شناسه پیگیری زیبال <bdi${_scopeId}>${ssrInterpolate(item.track_id)}</bdi></li>`);
              });
              _push2(`<!--]--></ul><nav class="flex gap-5"${_scopeId}>`);
              if (__props.pendingZibal.prev_page_url) {
                _push2(ssrRenderComponent(unref(Pe), {
                  href: __props.pendingZibal.prev_page_url
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`قبلی`);
                    } else {
                      return [
                        createTextVNode("قبلی")
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              if (__props.pendingZibal.next_page_url) {
                _push2(ssrRenderComponent(unref(Pe), {
                  href: __props.pendingZibal.next_page_url
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`بعدی`);
                    } else {
                      return [
                        createTextVNode("بعدی")
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`</nav></section>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</main>`);
          } else {
            return [
              createVNode("main", { class: "p-5 space-y-8" }, [
                createVNode("h1", { class: "text-xl font-bold" }, "پیگیری مالی"),
                createVNode("p", null, "این فرم فقط نتیجه بررسی و انتقال وجه انجام‌شده را ثبت می‌کند. ابتدا گردش واقعی درگاه یا بانک را تطبیق دهید و سپس شناسه رسید را وارد کنید. ثبت فرم، انتقال وجه بانکی انجام نمی‌دهد."),
                createVNode("section", { class: "space-y-4" }, [
                  createVNode("h2", { class: "font-bold" }, "بازپرداخت سفارش"),
                  (openBlock(true), createBlock(Fragment, null, renderList(__props.refunds.data, (item) => {
                    return openBlock(), createBlock("form", {
                      key: item.id,
                      onSubmit: withModifiers(($event) => submit("refund", item), ["prevent"]),
                      class: "p-4 border rounded space-y-3"
                    }, [
                      createVNode("p", null, "سفارش " + toDisplayString(item.code) + " — مبلغ " + toDisplayString(Number(item.refund_amount).toLocaleString("fa-IR")) + " تومان", 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => form(`refund-${item.id}`).reference = $event,
                        required: "",
                        minlength: "3",
                        maxlength: "100",
                        placeholder: "شناسه رسید بانکی",
                        class: "text-black"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, form(`refund-${item.id}`).reference]
                      ]),
                      createVNode("label", { class: "block" }, [
                        withDirectives(createVNode("input", {
                          type: "checkbox",
                          "onUpdate:modelValue": ($event) => form(`refund-${item.id}`).confirmed = $event,
                          required: ""
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelCheckbox, form(`refund-${item.id}`).confirmed]
                        ]),
                        createTextVNode(" بازپرداخت انجام شده و رسید آن بررسی شده است.")
                      ]),
                      createVNode("button", {
                        disabled: form(`refund-${item.id}`).busy,
                        class: "px-4 py-2 bg-green-700 text-white rounded"
                      }, "ثبت انجام بازپرداخت", 8, ["disabled"])
                    ], 40, ["onSubmit"]);
                  }), 128)),
                  createVNode("nav", { class: "flex gap-5" }, [
                    __props.refunds.prev_page_url ? (openBlock(), createBlock(unref(Pe), {
                      key: 0,
                      href: __props.refunds.prev_page_url
                    }, {
                      default: withCtx(() => [
                        createTextVNode("قبلی")
                      ]),
                      _: 1
                    }, 8, ["href"])) : createCommentVNode("", true),
                    __props.refunds.next_page_url ? (openBlock(), createBlock(unref(Pe), {
                      key: 1,
                      href: __props.refunds.next_page_url
                    }, {
                      default: withCtx(() => [
                        createTextVNode("بعدی")
                      ]),
                      _: 1
                    }, 8, ["href"])) : createCommentVNode("", true)
                  ])
                ]),
                createVNode("section", { class: "space-y-4" }, [
                  createVNode("h2", { class: "font-bold" }, "پرداخت‌های نیازمند تطبیق"),
                  (openBlock(true), createBlock(Fragment, null, renderList(__props.attempts.data, (item) => {
                    return openBlock(), createBlock("form", {
                      key: item.id,
                      onSubmit: withModifiers(($event) => submit("attempt", item), ["prevent"]),
                      class: "p-4 border rounded space-y-3"
                    }, [
                      createVNode("p", null, "تراکنش " + toDisplayString(item.id) + " — سفارش " + toDisplayString(item.order_id) + " — " + toDisplayString(Number(item.amount_rial).toLocaleString("fa-IR")) + " ریال", 1),
                      createVNode("p", null, toDisplayString(item.status === 3 ? "پرداخت دریافت‌شده باید پس از بررسی به پرداخت‌کننده مسترد شود." : "فقط پس از تأیید عدم برداشت وجه در پنل درگاه، این تلاش را ببندید."), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => form(`attempt-${item.id}`).reference = $event,
                        required: "",
                        minlength: "3",
                        maxlength: "100",
                        placeholder: "شناسه رسید یا پیگیری درگاه",
                        class: "text-black"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, form(`attempt-${item.id}`).reference]
                      ]),
                      createVNode("label", { class: "block" }, [
                        withDirectives(createVNode("input", {
                          type: "checkbox",
                          "onUpdate:modelValue": ($event) => form(`attempt-${item.id}`).confirmed = $event,
                          required: ""
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelCheckbox, form(`attempt-${item.id}`).confirmed]
                        ]),
                        createTextVNode(" نتیجه واقعی بررسی شده است.")
                      ]),
                      createVNode("button", {
                        disabled: form(`attempt-${item.id}`).busy,
                        class: "px-4 py-2 bg-green-700 text-white rounded"
                      }, "ثبت نتیجه رسیدگی", 8, ["disabled"])
                    ], 40, ["onSubmit"]);
                  }), 128)),
                  createVNode("nav", { class: "flex gap-5" }, [
                    __props.attempts.prev_page_url ? (openBlock(), createBlock(unref(Pe), {
                      key: 0,
                      href: __props.attempts.prev_page_url
                    }, {
                      default: withCtx(() => [
                        createTextVNode("قبلی")
                      ]),
                      _: 1
                    }, 8, ["href"])) : createCommentVNode("", true),
                    __props.attempts.next_page_url ? (openBlock(), createBlock(unref(Pe), {
                      key: 1,
                      href: __props.attempts.next_page_url
                    }, {
                      default: withCtx(() => [
                        createTextVNode("بعدی")
                      ]),
                      _: 1
                    }, 8, ["href"])) : createCommentVNode("", true)
                  ])
                ]),
                __props.pendingZibal.data.length ? (openBlock(), createBlock("section", {
                  key: 0,
                  class: "space-y-4"
                }, [
                  createVNode("h2", { class: "font-bold" }, "پرداخت‌های معلق زیبال"),
                  createVNode("p", null, "سامانه وضعیت این پرداخت‌ها را دوباره از زیبال استعلام می‌کند. برای پیگیری در پنل زیبال از شناسه پیگیری استفاده کنید."),
                  createVNode("ul", { class: "space-y-2" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(__props.pendingZibal.data, (item) => {
                      return openBlock(), createBlock("li", {
                        key: item.id
                      }, [
                        createTextVNode(" تراکنش " + toDisplayString(item.id) + " — سفارش " + toDisplayString(item.order_id) + " — شناسه پیگیری زیبال ", 1),
                        createVNode("bdi", null, toDisplayString(item.track_id), 1)
                      ]);
                    }), 128))
                  ]),
                  createVNode("nav", { class: "flex gap-5" }, [
                    __props.pendingZibal.prev_page_url ? (openBlock(), createBlock(unref(Pe), {
                      key: 0,
                      href: __props.pendingZibal.prev_page_url
                    }, {
                      default: withCtx(() => [
                        createTextVNode("قبلی")
                      ]),
                      _: 1
                    }, 8, ["href"])) : createCommentVNode("", true),
                    __props.pendingZibal.next_page_url ? (openBlock(), createBlock(unref(Pe), {
                      key: 1,
                      href: __props.pendingZibal.next_page_url
                    }, {
                      default: withCtx(() => [
                        createTextVNode("بعدی")
                      ]),
                      _: 1
                    }, 8, ["href"])) : createCommentVNode("", true)
                  ])
                ])) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Finance.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
