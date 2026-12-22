import { unref, mergeProps, withCtx, createVNode, toDisplayString, openBlock, createBlock, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "BlogItem",
  __ssrInlineRender: true,
  props: {
    blog: {
      type: Object,
      required: true
    }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(Pe), mergeProps({
        href: _ctx.route("blogs.show", { id: __props.blog.id, slug: __props.blog.slug }),
        class: "group relative flex flex-col w-full md:w-80 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="relative h-56 w-full overflow-hidden"${_scopeId}><img${ssrRenderAttr("src", __props.blog.icon)}${ssrRenderAttr("alt", __props.blog.title)} class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"${_scopeId}><div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"${_scopeId}></div></div><div class="flex flex-col flex-grow p-5"${_scopeId}><h2 class="text-gray-800 font-bold text-xl leading-tight mb-3 line-clamp-2 group-hover:text-defaultColor5 transition-colors"${_scopeId}>${ssrInterpolate(__props.blog.title)}</h2><div class="flex-grow"${_scopeId}></div><div class="flex items-center justify-between text-gray-500 text-xs mt-4 pt-4 border-t border-gray-100"${_scopeId}><div class="flex items-center gap-1"${_scopeId}><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"${_scopeId}></path></svg><span${_scopeId}>${ssrInterpolate(__props.blog.created_at)}</span></div><div class="flex items-center gap-1"${_scopeId}><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"${_scopeId}></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"${_scopeId}></path></svg><span${_scopeId}>${ssrInterpolate(__props.blog.views)}</span></div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "relative h-56 w-full overflow-hidden" }, [
                createVNode("img", {
                  src: __props.blog.icon,
                  alt: __props.blog.title,
                  class: "w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                }, null, 8, ["src", "alt"]),
                createVNode("div", { class: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" })
              ]),
              createVNode("div", { class: "flex flex-col flex-grow p-5" }, [
                createVNode("h2", { class: "text-gray-800 font-bold text-xl leading-tight mb-3 line-clamp-2 group-hover:text-defaultColor5 transition-colors" }, toDisplayString(__props.blog.title), 1),
                createVNode("div", { class: "flex-grow" }),
                createVNode("div", { class: "flex items-center justify-between text-gray-500 text-xs mt-4 pt-4 border-t border-gray-100" }, [
                  createVNode("div", { class: "flex items-center gap-1" }, [
                    (openBlock(), createBlock("svg", {
                      xmlns: "http://www.w3.org/2000/svg",
                      class: "h-4 w-4",
                      fill: "none",
                      viewBox: "0 0 24 24",
                      stroke: "currentColor"
                    }, [
                      createVNode("path", {
                        "stroke-linecap": "round",
                        "stroke-linejoin": "round",
                        "stroke-width": "2",
                        d: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      })
                    ])),
                    createVNode("span", null, toDisplayString(__props.blog.created_at), 1)
                  ]),
                  createVNode("div", { class: "flex items-center gap-1" }, [
                    (openBlock(), createBlock("svg", {
                      xmlns: "http://www.w3.org/2000/svg",
                      class: "h-4 w-4",
                      fill: "none",
                      viewBox: "0 0 24 24",
                      stroke: "currentColor"
                    }, [
                      createVNode("path", {
                        "stroke-linecap": "round",
                        "stroke-linejoin": "round",
                        "stroke-width": "2",
                        d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      }),
                      createVNode("path", {
                        "stroke-linecap": "round",
                        "stroke-linejoin": "round",
                        "stroke-width": "2",
                        d: "M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      })
                    ])),
                    createVNode("span", null, toDisplayString(__props.blog.views), 1)
                  ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/BlogItem.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
