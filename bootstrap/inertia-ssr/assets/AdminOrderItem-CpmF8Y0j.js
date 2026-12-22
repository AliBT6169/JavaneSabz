import { ref, unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
import "./ToastWarning-kOxz3Ro_.js";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./svg-component-D8Gz7d17.js";
const _sfc_main = {
  __name: "AdminOrderItem",
  __ssrInlineRender: true,
  props: {
    order: {
      required: true
    }
  },
  setup(__props) {
    const loading = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="p-2 rounded-xl border-2 border-gray-500 space-y-2 w-60 bg-adminColor1 *:flex *:justify-between *:items-center *:border-b *:border-gray-500 *:pb-1 dark:bg-adminColor4"><div class="!justify-center"><div class="text-sm font-bold">${ssrInterpolate(__props.order.created_at)}</div></div><div class=""><div class="">کد سفارش:</div><div class="">${ssrInterpolate(__props.order.code)}</div></div><div class=""><div class="">کاربر:</div><div class="">${ssrInterpolate(__props.order.user.name)}</div></div><div class=""><div class="">وضعیت:</div>`);
      if (__props.order.payment_status === 0 && __props.order.status < 3) {
        _push(`<div class="">در انتظار پرداخت</div>`);
      } else {
        _push(`<div class="">`);
        if (__props.order.status === 0) {
          _push(`<div class="">در انتظار تایید</div>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.order.status === 1) {
          _push(`<div class="text-blue-600">در انتظار آماده سازی</div>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.order.status === 2) {
          _push(`<div class="text-green-500">ارسال شده</div>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.order.status === 3) {
          _push(`<div class="text-red-500">مرجوع شده</div>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.order.status === 4) {
          _push(`<div class="text-red-500">لغو شده</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      }
      _push(`</div><div class=""><div class="">محصولات :</div><div class="">${ssrInterpolate(__props.order.items.length)}</div></div><div class=""><div class="">مجموع قیمت:</div><div class="">${ssrInterpolate(__props.order.total_amount.toLocaleString("fa-IR"))}</div></div><div class=""><div class="">تخفیف:</div><div class="">${ssrInterpolate(__props.order.coupon_amount.toLocaleString("fa-IR"))}</div></div><div class=""><div class="">هزینه ارسال:</div><div class="">${ssrInterpolate(__props.order.delivery_amount.toLocaleString("fa-IR"))}</div></div><div class=""><div class="">قابل پرداخت:</div><div class="">${ssrInterpolate(__props.order.paying_amount.toLocaleString("fa-IR"))}</div></div><div class="">`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("admin.orders.edit", __props.order),
        class: ["border-2 px-2 rounded-lg border-gray-400 bg-adminColor2", { "w-full text-center": __props.order.status === 4 }]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`عملیات `);
          } else {
            return [
              createTextVNode("عملیات ")
            ];
          }
        }),
        _: 1
      }, _parent));
      if (__props.order.status !== 4) {
        _push(`<div class="border-2 px-2 rounded-lg border-gray-400 bg-red-500 cursor-pointer">لغو سفارش </div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/AdminOrderItem.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
