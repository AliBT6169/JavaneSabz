import { ref, withCtx, createVNode, useSSRContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$2 from "./AboutSetting-P0MR-G_W.js";
import _sfc_main$3 from "./AboutUsSetting-ChnpRNK_.js";
import _sfc_main$4 from "./NavSetting-iceg8eOv.js";
import _sfc_main$5 from "./bestBrands-DJpkex11.js";
import _sfc_main$6 from "./BannersSetting-DzQYh0P6.js";
import _sfc_main$7 from "./SliderSettings-D5haivtj.js";
import _sfc_main$8 from "./PasswoarsChange-P9bw8HCY.js";
import "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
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
import "./Admin-Button-BJNHb7jI.js";
import "./AdminInput-B_6PSwEv.js";
import "./ToastWarning-kOxz3Ro_.js";
import "./AdminPictureInput-CGXGd8j2.js";
import "./AdminTextArea-BptYrQik.js";
import "./NavSettingItem-5O4z1Xgt.js";
import "./AdminActiveDeActiveInput-CpPYXX90.js";
import "./NavItemSelectionModal-Ce-MKP70.js";
import "./AttributeItem-DHh9wNyM.js";
import "./BannerItemSetting-DTVL6lIT.js";
import "./SliderSettingItems-BbyiTkc7.js";
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  props: {
    settings: Object
  },
  setup(__props) {
    const settingName = ref("AboutSetting");
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="border-b-4 border-x-4 border-adminColor2 px-6 rounded-full shadow-lg shadow-gray-600 text-xl font-bold text-center py-2"${_scopeId}> تنظیمات </div><div class="space-y-5 *:m-auto sm:flex sm:gap-5 sm:space-y-0"${_scopeId}><div class="p-2 border-4 flex gap-5 flex-wrap items-center justify-center border-adminColor2 sm:block rounded-xl sm:space-y-5"${_scopeId}><div class="adminSettingSidebarItem"${_scopeId}> تنظیمات عمومی </div><div class="adminSettingSidebarItem"${_scopeId}> تنظیمات درباره ما </div><div class="adminSettingSidebarItem"${_scopeId}> تنظیمات منوی ناوبری </div><div class="adminSettingSidebarItem"${_scopeId}> تنظیمات بهترین برند </div><div class="adminSettingSidebarItem"${_scopeId}> تنظیمات اسلایدر </div><div class="adminSettingSidebarItem"${_scopeId}> تنظیمات بنر ها </div><div class="adminSettingSidebarItem"${_scopeId}> تغییر رمز عبور </div></div><div class="w-full relative flex justify-center"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              is_active: settingName.value === "AboutSetting",
              settings: __props.settings.AboutSetting.data
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$3, {
              is_active: settingName.value === "AboutUsSetting",
              settings: __props.settings.AboutUsSetting
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$4, {
              is_active: settingName.value === "navigationSetting",
              settings: __props.settings.NavSetting
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$5, {
              is_active: settingName.value === "bestBrands",
              settings: __props.settings.BestBrandsSettings.data
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$6, {
              is_active: settingName.value === "bannerSetting",
              settings: __props.settings.BannersSettings.data
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$7, {
              is_active: settingName.value === "sliderSetting",
              settings: __props.settings.SliderSettings.data
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$8, {
              is_active: settingName.value === "PasswordChange"
            }, null, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", {
                onClick: ($event) => settingName.value = "AboutSetting",
                class: "border-b-4 border-x-4 border-adminColor2 px-6 rounded-full shadow-lg shadow-gray-600 text-xl font-bold text-center py-2"
              }, " تنظیمات ", 8, ["onClick"]),
              createVNode("div", { class: "space-y-5 *:m-auto sm:flex sm:gap-5 sm:space-y-0" }, [
                createVNode("div", { class: "p-2 border-4 flex gap-5 flex-wrap items-center justify-center border-adminColor2 sm:block rounded-xl sm:space-y-5" }, [
                  createVNode("div", {
                    onClick: ($event) => settingName.value = "AboutSetting",
                    class: "adminSettingSidebarItem"
                  }, " تنظیمات عمومی ", 8, ["onClick"]),
                  createVNode("div", {
                    onClick: ($event) => settingName.value = "AboutUsSetting",
                    class: "adminSettingSidebarItem"
                  }, " تنظیمات درباره ما ", 8, ["onClick"]),
                  createVNode("div", {
                    onClick: ($event) => settingName.value = "navigationSetting",
                    class: "adminSettingSidebarItem"
                  }, " تنظیمات منوی ناوبری ", 8, ["onClick"]),
                  createVNode("div", {
                    onClick: ($event) => settingName.value = "bestBrands",
                    class: "adminSettingSidebarItem"
                  }, " تنظیمات بهترین برند ", 8, ["onClick"]),
                  createVNode("div", {
                    onClick: ($event) => settingName.value = "sliderSetting",
                    class: "adminSettingSidebarItem"
                  }, " تنظیمات اسلایدر ", 8, ["onClick"]),
                  createVNode("div", {
                    onClick: ($event) => settingName.value = "bannerSetting",
                    class: "adminSettingSidebarItem"
                  }, " تنظیمات بنر ها ", 8, ["onClick"]),
                  createVNode("div", {
                    onClick: ($event) => settingName.value = "PasswordChange",
                    class: "adminSettingSidebarItem"
                  }, " تغییر رمز عبور ", 8, ["onClick"])
                ]),
                createVNode("div", { class: "w-full relative flex justify-center" }, [
                  createVNode(_sfc_main$2, {
                    is_active: settingName.value === "AboutSetting",
                    settings: __props.settings.AboutSetting.data
                  }, null, 8, ["is_active", "settings"]),
                  createVNode(_sfc_main$3, {
                    is_active: settingName.value === "AboutUsSetting",
                    settings: __props.settings.AboutUsSetting
                  }, null, 8, ["is_active", "settings"]),
                  createVNode(_sfc_main$4, {
                    is_active: settingName.value === "navigationSetting",
                    settings: __props.settings.NavSetting
                  }, null, 8, ["is_active", "settings"]),
                  createVNode(_sfc_main$5, {
                    is_active: settingName.value === "bestBrands",
                    settings: __props.settings.BestBrandsSettings.data
                  }, null, 8, ["is_active", "settings"]),
                  createVNode(_sfc_main$6, {
                    is_active: settingName.value === "bannerSetting",
                    settings: __props.settings.BannersSettings.data
                  }, null, 8, ["is_active", "settings"]),
                  createVNode(_sfc_main$7, {
                    is_active: settingName.value === "sliderSetting",
                    settings: __props.settings.SliderSettings.data
                  }, null, 8, ["is_active", "settings"]),
                  createVNode(_sfc_main$8, {
                    is_active: settingName.value === "PasswordChange"
                  }, null, 8, ["is_active"])
                ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Settings/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
