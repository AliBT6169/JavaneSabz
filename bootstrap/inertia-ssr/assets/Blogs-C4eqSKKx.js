import { withCtx, unref, createTextVNode, createVNode, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
import IndexLayout from "./IndexLyout-e-F6fpTo.js";
import _sfc_main$1 from "./BlogItem-BbMVbPOD.js";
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
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./Helper-DTz5p_aX.js";
import "./Favorite-CTF2i9D1.js";
import "./LandingProductCard-oB2myEtF.js";
import "./useProductFavorites-bB469Xhp.js";
import "./searchResultBox-DOSKBbma.js";
import "./navigation-d6MrSvr1.js";
import "./connect-modal-C2j4Kryx.js";
import "./Footer-B3--rxBc.js";
const _sfc_main = {
  __name: "Blogs",
  __ssrInlineRender: true,
  props: {
    blogs: {
      type: Object,
      required: true
    }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(IndexLayout, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<main class="mx-auto max-w-6xl px-4 py-8" aria-labelledby="blog-title"${_scopeId}><h1 id="blog-title" class="mb-6 text-3xl font-bold"${_scopeId}>وبلاگ کشاورزی جوانه سبز</h1>`);
            if (__props.blogs.data.length) {
              _push2(`<div class="space-y-5 md:flex md:space-y-0 md:flex-wrap md:gap-5 md:justify-center md:items-center"${_scopeId}><!--[-->`);
              ssrRenderList(__props.blogs.data, (item) => {
                _push2(ssrRenderComponent(_sfc_main$1, {
                  key: item.id,
                  blog: item
                }, null, _parent2, _scopeId));
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<p${_scopeId}>در این صفحه مقاله‌ای برای نمایش وجود ندارد.</p>`);
            }
            if (__props.blogs.links.prev || __props.blogs.links.next) {
              _push2(`<nav class="mt-8 flex justify-center gap-6" aria-label="صفحه‌بندی مقاله‌ها"${_scopeId}>`);
              if (__props.blogs.links.prev) {
                _push2(ssrRenderComponent(unref(Pe), {
                  href: __props.blogs.links.prev,
                  rel: "prev"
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
              if (__props.blogs.links.next) {
                _push2(ssrRenderComponent(unref(Pe), {
                  href: __props.blogs.links.next,
                  rel: "next"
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
                class: "mx-auto max-w-6xl px-4 py-8",
                "aria-labelledby": "blog-title"
              }, [
                createVNode("h1", {
                  id: "blog-title",
                  class: "mb-6 text-3xl font-bold"
                }, "وبلاگ کشاورزی جوانه سبز"),
                __props.blogs.data.length ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "space-y-5 md:flex md:space-y-0 md:flex-wrap md:gap-5 md:justify-center md:items-center"
                }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(__props.blogs.data, (item) => {
                    return openBlock(), createBlock(_sfc_main$1, {
                      key: item.id,
                      blog: item
                    }, null, 8, ["blog"]);
                  }), 128))
                ])) : (openBlock(), createBlock("p", { key: 1 }, "در این صفحه مقاله‌ای برای نمایش وجود ندارد.")),
                __props.blogs.links.prev || __props.blogs.links.next ? (openBlock(), createBlock("nav", {
                  key: 2,
                  class: "mt-8 flex justify-center gap-6",
                  "aria-label": "صفحه‌بندی مقاله‌ها"
                }, [
                  __props.blogs.links.prev ? (openBlock(), createBlock(unref(Pe), {
                    key: 0,
                    href: __props.blogs.links.prev,
                    rel: "prev"
                  }, {
                    default: withCtx(() => [
                      createTextVNode("صفحهٔ قبل")
                    ]),
                    _: 1
                  }, 8, ["href"])) : createCommentVNode("", true),
                  __props.blogs.links.next ? (openBlock(), createBlock(unref(Pe), {
                    key: 1,
                    href: __props.blogs.links.next,
                    rel: "next"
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blogs.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
