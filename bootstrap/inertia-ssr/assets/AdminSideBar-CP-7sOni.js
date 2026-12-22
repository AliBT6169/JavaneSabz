import { mergeProps, unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderComponent } from "vue/server-renderer";
import { b as useAdminStore, a as useAuthStore } from "../ssr.js";
import "./svg-component-D8Gz7d17.js";
import _sfc_main$1 from "./AdminSidbarItem-BL4pCIjw.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "AdminSideBar",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["fixed w-16 text-sm duration-300 overflow-scroll no-scrollbar z-20 right-0 top-16 bg-adminColor2 h-[calc(100vh-4rem)] border-l border-l-gray-500/50 dark:bg-adminColor4", { "!w-40 md:!w-48": unref(useAdminStore)().SideBar }]
      }, _attrs))}><div class="absolute duration-300 h-14 w-2 rounded-r-xl left-0 bg-adminColor3 dark:bg-adminColor2" style="${ssrRenderStyle({ top: unref(useAdminStore)().PageIndexTop + "px" })}"></div><div class="space-y-6 pt-4">`);
      _push(ssrRenderComponent(_sfc_main$1, {
        onMousedown: ($event) => unref(useAdminStore)().sideBarSelector("AdminDashboard", 1),
        href: _ctx.route("admin.AdminDashboard"),
        icon: "home2",
        name: "AdminDashboard"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` داشبورد `);
          } else {
            return [
              createTextVNode(" داشبورد ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        onMousedown: ($event) => unref(useAdminStore)().sideBarSelector("users.index", 2),
        href: _ctx.route("admin.users.index"),
        icon: "users",
        name: "users.index"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`کاربران `);
          } else {
            return [
              createTextVNode("کاربران ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        onMousedown: ($event) => unref(useAdminStore)().sideBarSelector("sms.index", 3),
        icon: "mail",
        href: _ctx.route("admin.sms.index"),
        name: "sms.index"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`پیامک `);
          } else {
            return [
              createTextVNode("پیامک ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        onMousedown: ($event) => unref(useAdminStore)().sideBarSelector("products.index", 4),
        href: _ctx.route("admin.products.index"),
        icon: "products",
        name: "products.index"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` محصولات `);
          } else {
            return [
              createTextVNode(" محصولات ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        onMousedown: ($event) => unref(useAdminStore)().sideBarSelector("brands.index", 5),
        href: _ctx.route("admin.brands.index"),
        icon: "brands",
        name: "brands.index"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`برند `);
          } else {
            return [
              createTextVNode("برند ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        onMousedown: ($event) => unref(useAdminStore)().sideBarSelector("categories.index", 6),
        icon: "categories",
        href: _ctx.route("admin.categories.index"),
        name: "categories.index"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`دسته بندی `);
          } else {
            return [
              createTextVNode("دسته بندی ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        onMousedown: ($event) => unref(useAdminStore)().sideBarSelector("attributes.index", 7),
        icon: "attributes",
        href: _ctx.route("admin.attributes.index"),
        name: "attributes.index"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`خصوصیات `);
          } else {
            return [
              createTextVNode("خصوصیات ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        onMousedown: ($event) => unref(useAdminStore)().sideBarSelector("transactions.index", 8),
        icon: "card",
        href: _ctx.route("admin.transactions.index"),
        name: "transactions.index"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`تراکنش `);
          } else {
            return [
              createTextVNode("تراکنش ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        onMousedown: ($event) => unref(useAdminStore)().sideBarSelector("orders.index", 9),
        icon: "orders",
        href: _ctx.route("admin.orders.index"),
        name: "orders.index"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` سفارشات `);
          } else {
            return [
              createTextVNode(" سفارشات ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        onMousedown: ($event) => unref(useAdminStore)().sideBarSelector("comments.index", 10),
        icon: "comment",
        href: _ctx.route("admin.comments.index"),
        name: "comments.index"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` نظرات `);
          } else {
            return [
              createTextVNode(" نظرات ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        onMousedown: ($event) => unref(useAdminStore)().sideBarSelector("equipments.index", 11),
        icon: "equipments",
        href: _ctx.route("admin.equipments.index"),
        name: "equipments.index"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` جزئیات `);
          } else {
            return [
              createTextVNode(" جزئیات ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        onMousedown: ($event) => unref(useAdminStore)().sideBarSelector("blogs.index", 12),
        icon: "blog",
        href: _ctx.route("admin.blogs.index"),
        name: "blogs.index"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` بلاگ `);
          } else {
            return [
              createTextVNode(" بلاگ ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        onMousedown: ($event) => unref(useAdminStore)().sideBarSelector("courses.index", 13),
        icon: "courses",
        href: _ctx.route("admin.courses.index"),
        name: "courses.index"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` آموزش `);
          } else {
            return [
              createTextVNode(" آموزش ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        onMousedown: ($event) => unref(useAdminStore)().sideBarSelector("settings.index", 14),
        icon: "settings",
        href: _ctx.route("admin.settings.index"),
        name: "settings.index"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` تنظیمات `);
          } else {
            return [
              createTextVNode(" تنظیمات ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        onMousedown: ($event) => unref(useAdminStore)().sideBarSelector("sales-chats.index", 15),
        icon: "comment",
        href: _ctx.route("admin.sales-chats.index"),
        name: "sales-chats.index"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` چت دستیار فروش `);
          } else {
            return [
              createTextVNode(" چت دستیار فروش ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        onMousedown: ($event) => unref(useAuthStore)().logout(),
        href: _ctx.route("logout"),
        icon: "logout",
        methode: "post"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` خروج `);
          } else {
            return [
              createTextVNode(" خروج ")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/AdminSideBar.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
