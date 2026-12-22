import { defineComponent, ref, mergeProps, unref, withCtx, createVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import { P as Pe } from "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "EquipmentItem",
  __ssrInlineRender: true,
  props: {
    equipment: {}
  },
  emits: ["delete"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const imagePath = ref(props.equipment.iconPath ? props.equipment.iconPath : "/images/default/logo.png");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full relative overflow-hidden text-xs md:text-sm border border-adminColor1 dark:border-adminColor4 rounded-md" }, _attrs))}><div class="flex gap-5 items-center"><img${ssrRenderAttr("src", imagePath.value)} alt="" class="size-20 rounded-md"><div class="flex gap-2 items-center justify-between px-2"><p class="">نام:</p><p class="">${ssrInterpolate(_ctx.equipment.name)}</p></div></div><div class=""><div class="space-y-2 px-2"><p class="line-clamp-3">${ssrInterpolate(_ctx.equipment.description)}</p></div></div><div class="flex gap-0.5 absolute top-1 left-1">`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("admin.equipments.edit", { id: _ctx.equipment.id }),
        class: "p-0.5 rounded-md bg-blue-500/50"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$1, {
              class: "size-5",
              name: "edit"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_sfc_main$1, {
                class: "size-5",
                name: "edit"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="p-0.5 rounded-md bg-red-500/50">`);
      _push(ssrRenderComponent(_sfc_main$1, {
        class: "size-5",
        name: "delete"
      }, null, _parent));
      _push(`</div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/EquipmentItem.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
