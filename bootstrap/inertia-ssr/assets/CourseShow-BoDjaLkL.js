import { defineComponent, onMounted, withCtx, unref, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import axios from "axios";
import { P as Pe } from "../ssr.js";
import IndexLayout from "./IndexLyout-e-F6fpTo.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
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
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "CourseShow",
  __ssrInlineRender: true,
  props: {
    course: {}
  },
  setup(__props) {
    const props = __props;
    onMounted(async () => {
      await axios.get(route("courses.increaseView", { id: props.course.data.id }));
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(IndexLayout, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<main dir="rtl" class="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("courses.index"),
              class: "mb-4 inline-flex min-h-11 items-center text-sm font-bold text-[var(--store-accent)] hover:underline"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` همهٔ آموزش‌ها `);
                } else {
                  return [
                    createTextVNode(" همهٔ آموزش‌ها ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<article class="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100"${_scopeId}><div class="relative w-full h-64 sm:h-80 md:h-[450px]"${_scopeId}><img${ssrRenderAttr("src", _ctx.course.data.avatar)}${ssrRenderAttr("alt", _ctx.course.data.title)} class="absolute inset-0 w-full h-full object-cover"${_scopeId}></div><div class="p-6 sm:p-8 md:p-10"${_scopeId}><header class="mb-8 border-b border-gray-100 pb-8"${_scopeId}><div class="flex flex-wrap items-center justify-between gap-4 mb-6"${_scopeId}><span class="inline-flex items-center px-4 py-2 rounded-full text-sm font-bold bg-indigo-50 text-indigo-600 border border-indigo-100"${_scopeId}>${ssrInterpolate(_ctx.course.data.subject)}</span><div class="flex items-center text-gray-600 text-sm font-medium bg-gray-50 px-4 py-2 rounded-full border border-gray-100"${_scopeId}><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"${_scopeId}></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"${_scopeId}></path></svg> ${ssrInterpolate(_ctx.course.data.views)} بازدید </div></div><h1 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight"${_scopeId}>${ssrInterpolate(_ctx.course.data.title)}</h1></header><div class="prose prose-indigo prose-lg sm:prose-xl max-w-none text-gray-700 prose-headings:font-bold prose-headings:text-gray-900 prose-a:text-indigo-600 hover:prose-a:text-indigo-500 prose-img:rounded-2xl leading-loose"${_scopeId}>${_ctx.course.data.content ?? ""}</div></div></article></main>`);
          } else {
            return [
              createVNode("main", {
                dir: "rtl",
                class: "max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8"
              }, [
                createVNode(unref(Pe), {
                  href: _ctx.route("courses.index"),
                  class: "mb-4 inline-flex min-h-11 items-center text-sm font-bold text-[var(--store-accent)] hover:underline"
                }, {
                  default: withCtx(() => [
                    createTextVNode(" همهٔ آموزش‌ها ")
                  ]),
                  _: 1
                }, 8, ["href"]),
                createVNode("article", { class: "bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100" }, [
                  createVNode("div", { class: "relative w-full h-64 sm:h-80 md:h-[450px]" }, [
                    createVNode("img", {
                      src: _ctx.course.data.avatar,
                      alt: _ctx.course.data.title,
                      class: "absolute inset-0 w-full h-full object-cover"
                    }, null, 8, ["src", "alt"])
                  ]),
                  createVNode("div", { class: "p-6 sm:p-8 md:p-10" }, [
                    createVNode("header", { class: "mb-8 border-b border-gray-100 pb-8" }, [
                      createVNode("div", { class: "flex flex-wrap items-center justify-between gap-4 mb-6" }, [
                        createVNode("span", { class: "inline-flex items-center px-4 py-2 rounded-full text-sm font-bold bg-indigo-50 text-indigo-600 border border-indigo-100" }, toDisplayString(_ctx.course.data.subject), 1),
                        createVNode("div", { class: "flex items-center text-gray-600 text-sm font-medium bg-gray-50 px-4 py-2 rounded-full border border-gray-100" }, [
                          (openBlock(), createBlock("svg", {
                            xmlns: "http://www.w3.org/2000/svg",
                            class: "h-5 w-5 ml-2 text-gray-400",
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
                          createTextVNode(" " + toDisplayString(_ctx.course.data.views) + " بازدید ", 1)
                        ])
                      ]),
                      createVNode("h1", { class: "text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight" }, toDisplayString(_ctx.course.data.title), 1)
                    ]),
                    createVNode("div", {
                      class: "prose prose-indigo prose-lg sm:prose-xl max-w-none text-gray-700 prose-headings:font-bold prose-headings:text-gray-900 prose-a:text-indigo-600 hover:prose-a:text-indigo-500 prose-img:rounded-2xl leading-loose",
                      innerHTML: _ctx.course.data.content
                    }, null, 8, ["innerHTML"])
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
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/CourseShow.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
