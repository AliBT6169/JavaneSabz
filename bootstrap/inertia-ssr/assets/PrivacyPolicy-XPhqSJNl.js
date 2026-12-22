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
const introduction = "ما متعهد هستیم که اطلاعات شخصی کاربران خود را با بالاترین سطح امنیت نگهداری کنیم. اطلاعاتی که در هنگام ثبت‌نام، خرید یا استفاده از خدمات ما وارد می‌کنید، صرفاً برای ارائه بهتر خدمات، پردازش سفارش‌ها و بهبود تجربه کاربری شما استفاده می‌شود.";
const _sfc_main = {
  __name: "PrivacyPolicy",
  __ssrInlineRender: true,
  setup(__props) {
    const sections = [
      {
        "id": "collection",
        "icon": "list",
        "title": "جمع‌آوری اطلاعات",
        "items": [
          "اطلاعات هویتی (نام، شماره تماس، آدرس و …)",
          "اطلاعات مربوط به تراکنش‌ها و سفارش‌ها",
          "اطلاعات فنی (آی‌پی، مرورگر و ...) برای بهبود امنیت و عملکرد وبسایت"
        ]
      },
      {
        "id": "usage",
        "icon": "attributes",
        "title": "استفاده از اطلاعات",
        "items": [
          "پردازش و ارسال سفارش‌ها",
          "ارائه خدمات پشتیبانی",
          "اطلاع‌رسانی در مورد سفارش‌ها، تخفیف‌ها و به‌روزرسانی‌ها",
          "تحلیل داده‌ها برای بهبود تجربه کاربری"
        ]
      },
      {
        "id": "security",
        "icon": "roles",
        "title": "امنیت اطلاعات",
        "text": "ما از پروتکل‌های رمزگذاری (SSL) و استانداردهای امنیتی روز برای محافظت از اطلاعات کاربران استفاده می‌کنیم. دسترسی به اطلاعات شخصی تنها محدود به افراد مجاز بوده و هرگونه سوءاستفاده پیگرد قانونی دارد."
      },
      {
        "id": "sharing",
        "icon": "connection",
        "title": "اشتراک‌گذاری اطلاعات",
        "text": "اطلاعات شما به هیچ عنوان به اشخاص یا شرکت‌های ثالث فروخته یا منتقل نمی‌شود مگر در موارد:",
        "items": [
          "الزامات قانونی و قضایی",
          "همکاری با شرکت‌های حمل‌ونقل یا پرداخت امن",
          "اگر از دستیار خرید استفاده کنید، متن پیام و بخشی از گفت‌وگوی اخیر برای پاسخ‌گویی به سرویس هوش مصنوعی چابکان فرستاده می‌شود. در جست‌وجوی وب، موضوع عمومی باغبانی برای سرویس جست‌وجو ارسال می‌شود. می‌توانید تاریخچهٔ ذخیره‌شده در حساب فروشگاه را از صفحهٔ دستیار حذف کنید."
        ]
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(StorePolicyPage, mergeProps({
        title: "حریم خصوصی و امنیت",
        icon: "roles",
        introduction,
        sections,
        "help-title": "دربارهٔ حریم خصوصی سؤالی دارید؟"
      }, _attrs), null, _parent));
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/PrivacyPolicy.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
