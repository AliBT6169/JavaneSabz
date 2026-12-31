import { withCtx, unref, createTextVNode, createVNode, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
import IndexLayout from "./IndexLyout-e-F6fpTo.js";
import _sfc_main$1 from "./CourseCard-Bxg0TCSH.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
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
  __name: "Courses",
  __ssrInlineRender: true,
  props: { courses: { type: Object, required: true } },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(IndexLayout, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<main class="mx-auto w-full max-w-6xl px-4 py-8 sm:py-12" aria-labelledby="courses-title" data-v-d18d5952${_scopeId}><h1 id="courses-title" class="mb-6 text-2xl font-extrabold sm:text-4xl" data-v-d18d5952${_scopeId}>آموزش‌های کشاورزی</h1><section aria-labelledby="course-list-title" data-v-d18d5952${_scopeId}><h2 id="course-list-title" class="sr-only" data-v-d18d5952${_scopeId}>فهرست آموزش‌ها</h2>`);
            if (__props.courses.data.length) {
              _push2(`<ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-v-d18d5952${_scopeId}><!--[-->`);
              ssrRenderList(__props.courses.data, (course) => {
                _push2(`<li class="min-w-0" data-v-d18d5952${_scopeId}>`);
                _push2(ssrRenderComponent(_sfc_main$1, { course }, null, _parent2, _scopeId));
                _push2(`</li>`);
              });
              _push2(`<!--]--></ul>`);
            } else {
              _push2(`<p class="rounded-2xl border border-[var(--store-line)] bg-[var(--store-card)] p-5" data-v-d18d5952${_scopeId}> آموزشی برای نمایش وجود ندارد. </p>`);
            }
            _push2(`</section>`);
            if (__props.courses.links.prev || __props.courses.links.next) {
              _push2(`<nav aria-label="صفحه‌بندی آموزش‌ها" class="mt-8 flex flex-wrap justify-center gap-3" data-v-d18d5952${_scopeId}>`);
              if (__props.courses.links.prev) {
                _push2(ssrRenderComponent(unref(Pe), {
                  href: __props.courses.links.prev,
                  rel: "prev",
                  class: "pagination-link"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`صفحهٔ قبل`);
                    } else {
                      return [
                        createTextVNode("صفحهٔ قبل")
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              if (__props.courses.links.next) {
                _push2(ssrRenderComponent(unref(Pe), {
                  href: __props.courses.links.next,
                  rel: "next",
                  class: "pagination-link"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`صفحهٔ بعد`);
                    } else {
                      return [
                        createTextVNode("صفحهٔ بعد")
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`</nav>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</main>`);
          } else {
            return [
              createVNode("main", {
                class: "mx-auto w-full max-w-6xl px-4 py-8 sm:py-12",
                "aria-labelledby": "courses-title"
              }, [
                createVNode("h1", {
                  id: "courses-title",
                  class: "mb-6 text-2xl font-extrabold sm:text-4xl"
                }, "آموزش‌های کشاورزی"),
                createVNode("section", { "aria-labelledby": "course-list-title" }, [
                  createVNode("h2", {
                    id: "course-list-title",
                    class: "sr-only"
                  }, "فهرست آموزش‌ها"),
                  __props.courses.data.length ? (openBlock(), createBlock("ul", {
                    key: 0,
                    class: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                  }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(__props.courses.data, (course) => {
                      return openBlock(), createBlock("li", {
                        key: course.id,
                        class: "min-w-0"
                      }, [
                        createVNode(_sfc_main$1, { course }, null, 8, ["course"])
                      ]);
                    }), 128))
                  ])) : (openBlock(), createBlock("p", {
                    key: 1,
                    class: "rounded-2xl border border-[var(--store-line)] bg-[var(--store-card)] p-5"
                  }, " آموزشی برای نمایش وجود ندارد. "))
                ]),
                __props.courses.links.prev || __props.courses.links.next ? (openBlock(), createBlock("nav", {
                  key: 0,
                  "aria-label": "صفحه‌بندی آموزش‌ها",
                  class: "mt-8 flex flex-wrap justify-center gap-3"
                }, [
                  __props.courses.links.prev ? (openBlock(), createBlock(unref(Pe), {
                    key: 0,
                    href: __props.courses.links.prev,
                    rel: "prev",
                    class: "pagination-link"
                  }, {
                    default: withCtx(() => [
                      createTextVNode("صفحهٔ قبل")
                    ]),
                    _: 1
                  }, 8, ["href"])) : createCommentVNode("", true),
                  __props.courses.links.next ? (openBlock(), createBlock(unref(Pe), {
                    key: 1,
                    href: __props.courses.links.next,
                    rel: "next",
                    class: "pagination-link"
                  }, {
                    default: withCtx(() => [
                      createTextVNode("صفحهٔ بعد")
                    ]),
                    _: 1
                  }, 8, ["href"])) : createCommentVNode("", true)
                ])) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Courses.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Courses = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d18d5952"]]);
export {
  Courses as default
};
