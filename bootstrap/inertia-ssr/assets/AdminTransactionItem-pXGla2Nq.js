import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./AdminTransactionProductShowModal-DmTn4u6Y.js";
import "./AdminTransactionOrderItem-Buv0137I.js";
const _sfc_main = {
  __name: "AdminTransactionItem",
  __ssrInlineRender: true,
  props: {
    transaction: {
      required: true,
      type: Object
    }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-3 border-2 rounded-xl p-1 border-adminColor3 *:w-fit *:m-auto md:*:w-60 *:space-y-1 *:text-center md:flex md:justify-between md:items-center" }, _attrs))}><div class=""><div class="">تاریخ:</div><div class="">${ssrInterpolate(__props.transaction.created_at)}</div></div><div class="*:px-2 *:py-1 *:rounded-xl *:border"><div class="">وضعیت:</div>`);
      if (__props.transaction.status === 0) {
        _push(`<div class="bg-red-500/50 border-red-500">ناموفق</div>`);
      } else if (__props.transaction.status === 1) {
        _push(`<div class="bg-yellow-500/50 border-yellow-500">نامعلوم</div>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.transaction.status === 2) {
        _push(`<div class="bg-green-500/50 border-green-500">موفق</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class=""><div class="">کاربر:</div><div class="">${ssrInterpolate(__props.transaction.user)}</div></div><div class=""><div class="">قیمت:</div><div class="">${ssrInterpolate(__props.transaction.order.paying_amount.toLocaleString("en-US"))}</div></div><div class=""><div class="">کد رهگیری:</div><div class="">${ssrInterpolate(__props.transaction.ref_id)}</div></div><div class=""><div class="">درگاه پرداخت:</div><div class="">${ssrInterpolate(__props.transaction.gateway_name)}</div></div><div class="">`);
      _push(ssrRenderComponent(_sfc_main$1, {
        products: __props.transaction.order.items
      }, null, _parent));
      _push(`</div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/Transaction/AdminTransactionItem.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
