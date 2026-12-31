import { unref, mergeProps, withCtx, createVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "CourseCard",
  __ssrInlineRender: true,
  props: { course: { type: Object, required: true } },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(Pe), mergeProps({
        href: _ctx.route("courses.show", { id: __props.course.id }),
        class: "group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--store-line)] bg-[var(--store-card)] transition-colors hover:border-[var(--store-accent)]"
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img${ssrRenderAttr("src", __props.course.avatar)} alt="" width="480" height="270" loading="lazy" class="aspect-video w-full bg-[var(--store-soft)] object-cover"${_scopeId}><div class="flex flex-1 items-end justify-between gap-3 p-4"${_scopeId}><div class="min-w-0"${_scopeId}><p class="break-words text-xs font-bold text-[var(--store-accent)]"${_scopeId}>${ssrInterpolate(__props.course.subject)}</p><h3 class="mt-1 break-words text-base font-extrabold leading-relaxed"${_scopeId}>${ssrInterpolate(__props.course.title)}</h3></div>`);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "arrow-left",
              class: "mb-1 size-4 shrink-0 text-[var(--store-accent)]",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("img", {
                src: __props.course.avatar,
                alt: "",
                width: "480",
                height: "270",
                loading: "lazy",
                class: "aspect-video w-full bg-[var(--store-soft)] object-cover"
              }, null, 8, ["src"]),
              createVNode("div", { class: "flex flex-1 items-end justify-between gap-3 p-4" }, [
                createVNode("div", { class: "min-w-0" }, [
                  createVNode("p", { class: "break-words text-xs font-bold text-[var(--store-accent)]" }, toDisplayString(__props.course.subject), 1),
                  createVNode("h3", { class: "mt-1 break-words text-base font-extrabold leading-relaxed" }, toDisplayString(__props.course.title), 1)
                ]),
                createVNode(_sfc_main$1, {
                  name: "arrow-left",
                  class: "mb-1 size-4 shrink-0 text-[var(--store-accent)]",
                  "aria-hidden": "true"
                })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/CourseCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
