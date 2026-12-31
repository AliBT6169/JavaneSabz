import { withCtx, createVNode, toDisplayString, openBlock, createBlock, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import IndexLayout from "./IndexLyout-e-F6fpTo.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./Header-B2Y0ZlVF.js";
import "./svg-component-D8Gz7d17.js";
import "./DarkLight-D4LHBIHJ.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./Helper-DTz5p_aX.js";
import "./Favorite-CTF2i9D1.js";
import "./LandingProductCard-oB2myEtF.js";
import "./useProductFavorites-bB469Xhp.js";
import "./searchResultBox-DOSKBbma.js";
import "./navigation-d6MrSvr1.js";
import "./connect-modal-C2j4Kryx.js";
import "./Footer-B3--rxBc.js";
const _sfc_main = {
  __name: "BlogShow",
  __ssrInlineRender: true,
  props: {
    blog: Object
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(IndexLayout, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<main class="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8" aria-labelledby="article-title" data-v-172ff8bc${_scopeId}><div class="relative w-full h-[400px] rounded-3xl overflow-hidden shadow-2xl mb-10 group" data-v-172ff8bc${_scopeId}><img${ssrRenderAttr("src", __props.blog.data.icon)} class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"${ssrRenderAttr("alt", __props.blog.data.title)} data-v-172ff8bc${_scopeId}><div class="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent" data-v-172ff8bc${_scopeId}></div><div class="absolute bottom-0 left-0 right-0 p-8 text-center sm:text-right" data-v-172ff8bc${_scopeId}><h1 id="article-title" class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white drop-shadow-md leading-tight mb-4" data-v-172ff8bc${_scopeId}>${ssrInterpolate(__props.blog.data.title)}</h1><div class="flex flex-wrap justify-center sm:justify-end items-center gap-4 text-gray-300 text-sm font-medium" data-v-172ff8bc${_scopeId}><div class="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full" data-v-172ff8bc${_scopeId}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4" data-v-172ff8bc${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" data-v-172ff8bc${_scopeId}></path></svg><span data-v-172ff8bc${_scopeId}>${ssrInterpolate(__props.blog.data.created_at)}</span></div><div class="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full" data-v-172ff8bc${_scopeId}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4" data-v-172ff8bc${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" data-v-172ff8bc${_scopeId}></path><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" data-v-172ff8bc${_scopeId}></path></svg><span data-v-172ff8bc${_scopeId}>${ssrInterpolate(__props.blog.data.views)} بازدید</span></div></div></div></div><article class="bg-white dark:bg-gray-800 p-4 sm:p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700" data-v-172ff8bc${_scopeId}><div class="article-content" data-v-172ff8bc${_scopeId}>${__props.blog.data.description ?? ""}</div></article><div class="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 flex justify-center text-gray-500" data-v-172ff8bc${_scopeId}><p class="text-sm" data-v-172ff8bc${_scopeId}>پایان مقاله</p></div></main>`);
          } else {
            return [
              createVNode("main", {
                class: "max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8",
                "aria-labelledby": "article-title"
              }, [
                createVNode("div", { class: "relative w-full h-[400px] rounded-3xl overflow-hidden shadow-2xl mb-10 group" }, [
                  createVNode("img", {
                    src: __props.blog.data.icon,
                    class: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105",
                    alt: __props.blog.data.title
                  }, null, 8, ["src", "alt"]),
                  createVNode("div", { class: "absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent" }),
                  createVNode("div", { class: "absolute bottom-0 left-0 right-0 p-8 text-center sm:text-right" }, [
                    createVNode("h1", {
                      id: "article-title",
                      class: "text-3xl sm:text-4xl md:text-5xl font-extrabold text-white drop-shadow-md leading-tight mb-4"
                    }, toDisplayString(__props.blog.data.title), 1),
                    createVNode("div", { class: "flex flex-wrap justify-center sm:justify-end items-center gap-4 text-gray-300 text-sm font-medium" }, [
                      createVNode("div", { class: "flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full" }, [
                        (openBlock(), createBlock("svg", {
                          xmlns: "http://www.w3.org/2000/svg",
                          fill: "none",
                          viewBox: "0 0 24 24",
                          "stroke-width": "1.5",
                          stroke: "currentColor",
                          class: "w-4 h-4"
                        }, [
                          createVNode("path", {
                            "stroke-linecap": "round",
                            "stroke-linejoin": "round",
                            d: "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
                          })
                        ])),
                        createVNode("span", null, toDisplayString(__props.blog.data.created_at), 1)
                      ]),
                      createVNode("div", { class: "flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full" }, [
                        (openBlock(), createBlock("svg", {
                          xmlns: "http://www.w3.org/2000/svg",
                          fill: "none",
                          viewBox: "0 0 24 24",
                          "stroke-width": "1.5",
                          stroke: "currentColor",
                          class: "w-4 h-4"
                        }, [
                          createVNode("path", {
                            "stroke-linecap": "round",
                            "stroke-linejoin": "round",
                            d: "M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                          }),
                          createVNode("path", {
                            "stroke-linecap": "round",
                            "stroke-linejoin": "round",
                            d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          })
                        ])),
                        createVNode("span", null, toDisplayString(__props.blog.data.views) + " بازدید", 1)
                      ])
                    ])
                  ])
                ]),
                createVNode("article", { class: "bg-white dark:bg-gray-800 p-4 sm:p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700" }, [
                  createVNode("div", {
                    class: "article-content",
                    innerHTML: __props.blog.data.description
                  }, null, 8, ["innerHTML"])
                ]),
                createVNode("div", { class: "mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 flex justify-center text-gray-500" }, [
                  createVNode("p", { class: "text-sm" }, "پایان مقاله")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/BlogShow.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const BlogShow = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-172ff8bc"]]);
export {
  BlogShow as default
};
