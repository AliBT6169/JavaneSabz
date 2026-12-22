import { mergeProps, unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderClass, ssrRenderComponent } from "vue/server-renderer";
import { a as useAuthStore, P as Pe } from "../ssr.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "Payment",
  __ssrInlineRender: true,
  props: {
    transaction_data: null,
    message: null
  },
  setup(__props) {
    const props = __props;
    switch (props.transaction_data[0].status) {
      case 2:
        useAuthStore().toastMessage("success", props.message);
        break;
      case 1:
        useAuthStore().toastMessage("warning", props.message);
        break;
      case 0:
        useAuthStore().toastMessage("error", props.message);
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-screen h-screen flex justify-center items-center" }, _attrs))}><div class="${ssrRenderClass([{
        "bg-blue-500 *:bg-green-200": __props.transaction_data[0].status === 2,
        "bg-yellow-500 *:bg-yellow-200": __props.transaction_data[0].status === 1,
        "bg-red-500 *:bg-red-200": __props.transaction_data[0].status === 0
      }, "p-20 rounded-2xl space-y-6 font-extrabold text-2xl text-center *:flex *:gap-4 *:items-center *:p-2 *:rounded-xl *:justify-center"])}">`);
      if (__props.transaction_data[0].status === 2) {
        _push(`<div class=""> تراکنش موفق `);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "tick",
          class: "size-20 text-green-500"
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.transaction_data[0].status === 1) {
        _push(`<div class=""><div class=""><p class="">تراکنش نامعلوم</p><p class="text-sm font-medium">تراکش نامعلوم لطفا با پشتیبانی تماس حاصل فرمایید</p></div>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "info",
          class: "size-20 text-yellow-500"
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.transaction_data[0].status === 0) {
        _push(`<div class=""> تراکنش ناموفق `);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "close",
          class: "size-20 text-red-500"
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("dashboard"),
        class: "py-2 duration-300 hover:scale-95 hover:bg-opacity-50"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` برگشت به پروفایل `);
          } else {
            return [
              createTextVNode(" برگشت به پروفایل ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Profile/Pages/Payment.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
