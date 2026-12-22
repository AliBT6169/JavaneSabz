import { mergeProps, useSSRContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
import StorePolicyPage from "./StorePolicyPage-0p8uRzej.js";
import "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./IndexLyout-e-F6fpTo.js";
import "./Header-B2Y0ZlVF.js";
import "./svg-component-D8Gz7d17.js";
import "./DarkLight-D4LHBIHJ.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./Helper-DTz5p_aX.js";
import "./Favorite-CTF2i9D1.js";
import "./LandingProductCard-oB2myEtF.js";
import "./useProductFavorites-bB469Xhp.js";
import "./searchResultBox-DOSKBbma.js";
import "./navigation-d6MrSvr1.js";
import "./connect-modal-C2j4Kryx.js";
import "./Footer-B3--rxBc.js";
const introduction = "با ورود به سایت و ثبت سفارش، کاربر متعهد می‌شود که تمامی قوانین زیر را رعایت کند:";
const _sfc_main = {
  __name: "TermsConditions",
  __ssrInlineRender: true,
  setup(__props) {
    const sections = [
      {
        id: "website-use",
        icon: "book",
        title: "شرایط استفاده از وبسایت",
        ordered: true,
        items: [
          "کاربران موظفند اطلاعات صحیح و کامل هنگام ثبت‌نام و خرید وارد کنند.",
          "مسئولیت حفظ نام کاربری و رمز عبور بر عهده کاربر است.",
          "استفاده از محتوای وبسایت بدون اجازه کتبی، غیرمجاز است."
        ]
      },
      {
        id: "orders-and-delivery",
        icon: "orders",
        title: "ثبت سفارش و ارسال",
        items: [
          "سفارش‌ها تنها پس از پرداخت موفق نهایی می‌شوند.",
          "زمان ارسال بر اساس موقعیت جغرافیایی و روش انتخابی تعیین خواهد شد.",
          "در صورت بروز مشکل در تأمین کالا یا موجودی، مبلغ پرداختی کاربر بازگردانده می‌شود."
        ]
      },
      {
        id: "returns",
        icon: "garantie",
        title: "بازگشت و مرجوعی کالا",
        items: [
          "کالا تنها در شرایطی که آسیب‌دیده باشد یا با سفارش مغایرت داشته باشد، امکان بازگشت دارد.",
          "درخواست مرجوعی باید حداکثر ظرف ۷۲ ساعت پس از تحویل ثبت شود."
        ]
      },
      {
        id: "responsibilities",
        icon: "info",
        title: "مسئولیت‌ها",
        items: [
          "فروشگاه مسئولیتی در قبال مشکلات ناشی از استفاده نادرست کالا بر عهده ندارد.",
          "در صورت نقض قوانین، حساب کاربری فرد بدون اطلاع قبلی می‌تواند مسدود شود."
        ]
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(StorePolicyPage, mergeProps({
        title: "شرایط و خدمات",
        icon: "book",
        introduction,
        sections,
        "help-title": "دربارهٔ شرایط خرید سؤالی دارید؟"
      }, _attrs), null, _parent));
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/TermsConditions.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
