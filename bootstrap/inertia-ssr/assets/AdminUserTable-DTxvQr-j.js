import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderSlot } from "vue/server-renderer";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "overflow-scroll no-scrollbar border h-fit border-current rounded-2xl text-xs sm:text-base" }, _attrs))}><table class="text-nowrap w-full table-auto md:table-fixed"><thead class="border-b border-current"><tr class="h-14 *:text-center *:!pr-4"><td class="hidden md:table-cell w-[5%]">عکس</td><td>نام و نام خانوادگی</td><td>نام کاربری</td><td class="text-center">عملیات</td><td class="w-[7%]">مقام</td><td class="w-[7%]">تعداد خرید</td><td class="hidden md:table-cell w-[7%]">جنسیت</td><td>شماره تماس</td><td class="hidden md:table-cell">ایمیل</td></tr></thead><tbody class="*:*:!pr-4 *:border-b *:border-current *:last:border-none *:even:bg-adminColor1 dark:*:even:bg-adminColor4">`);
  ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
  _push(`</tbody></table></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Users/AdminUserTable.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const AdminUserTable = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  AdminUserTable as default
};
