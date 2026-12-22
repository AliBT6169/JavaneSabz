import { unref, withCtx, createTextVNode, createVNode, resolveDynamicComponent, openBlock, createBlock, Fragment, renderList, toDisplayString, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrRenderVNode } from "vue/server-renderer";
import { d as de, P as Pe } from "../ssr.js";
import IndexLayout from "./IndexLyout-e-F6fpTo.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import { c as connectUsModalVisibility } from "./Helper-DTz5p_aX.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./Header-B2Y0ZlVF.js";
import "./DarkLight-D4LHBIHJ.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./searchResultBox-DOSKBbma.js";
import "./Favorite-CTF2i9D1.js";
import "./LandingProductCard-oB2myEtF.js";
import "./useProductFavorites-bB469Xhp.js";
import "./navigation-d6MrSvr1.js";
import "./connect-modal-C2j4Kryx.js";
import "./Footer-B3--rxBc.js";
const _sfc_main = {
  __name: "StorePolicyPage",
  __ssrInlineRender: true,
  props: {
    title: { type: String, required: true },
    introduction: { type: String, required: true },
    icon: { type: String, required: true },
    sections: { type: Array, required: true },
    helpTitle: { type: String, required: true }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(de), { title: __props.title }, null, _parent));
      _push(ssrRenderComponent(IndexLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<main class="policy-page" aria-labelledby="policy-title" data-v-3b714417${_scopeId}><nav class="policy-breadcrumb" aria-label="مسیر صفحه" data-v-3b714417${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("index")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`خانه`);
                } else {
                  return [
                    createTextVNode("خانه")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "chev-left",
              class: "size-3",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<span aria-current="page" data-v-3b714417${_scopeId}>${ssrInterpolate(__props.title)}</span></nav><header class="policy-header" data-v-3b714417${_scopeId}><div data-v-3b714417${_scopeId}><h1 id="policy-title" data-v-3b714417${_scopeId}>${ssrInterpolate(__props.title)}</h1><p data-v-3b714417${_scopeId}>${ssrInterpolate(__props.introduction)}</p></div><div class="policy-emblem" aria-hidden="true" data-v-3b714417${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: __props.icon,
              class: "policy-emblem-icon"
            }, null, _parent2, _scopeId));
            _push2(`</div></header><nav class="policy-contents" aria-label="فهرست بخش‌ها" data-v-3b714417${_scopeId}><ul data-v-3b714417${_scopeId}><!--[-->`);
            ssrRenderList(__props.sections, (section) => {
              _push2(`<li data-v-3b714417${_scopeId}><a${ssrRenderAttr("href", "#" + section.id)} data-v-3b714417${_scopeId}>${ssrInterpolate(section.title)} `);
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "chev-left",
                class: "size-3 shrink-0 -rotate-90",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(`</a></li>`);
            });
            _push2(`<!--]--></ul></nav><div class="policy-sections" data-v-3b714417${_scopeId}><!--[-->`);
            ssrRenderList(__props.sections, (section) => {
              _push2(`<section${ssrRenderAttr("id", section.id)}${ssrRenderAttr("aria-labelledby", section.id + "-title")} tabindex="-1" data-v-3b714417${_scopeId}><div class="policy-section-heading" data-v-3b714417${_scopeId}><span class="policy-section-icon" aria-hidden="true" data-v-3b714417${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: section.icon,
                class: "size-5"
              }, null, _parent2, _scopeId));
              _push2(`</span><h2${ssrRenderAttr("id", section.id + "-title")} data-v-3b714417${_scopeId}>${ssrInterpolate(section.title)}</h2></div>`);
              if (section.text) {
                _push2(`<p data-v-3b714417${_scopeId}>${ssrInterpolate(section.text)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              if (section.items) {
                ssrRenderVNode(_push2, createVNode(resolveDynamicComponent(section.ordered ? "ol" : "ul"), null, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<!--[-->`);
                      ssrRenderList(section.items, (item) => {
                        _push3(`<li data-v-3b714417${_scopeId2}>${ssrInterpolate(item)}</li>`);
                      });
                      _push3(`<!--]-->`);
                    } else {
                      return [
                        (openBlock(true), createBlock(Fragment, null, renderList(section.items, (item) => {
                          return openBlock(), createBlock("li", { key: item }, toDisplayString(item), 1);
                        }), 128))
                      ];
                    }
                  }),
                  _: 2
                }), _parent2, _scopeId);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</section>`);
            });
            _push2(`<!--]--></div><section class="policy-help" aria-labelledby="policy-help-title" data-v-3b714417${_scopeId}><h2 id="policy-help-title" data-v-3b714417${_scopeId}>${ssrInterpolate(__props.helpTitle)}</h2><button type="button" class="policy-help-button" data-v-3b714417${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "mail",
              class: "size-4",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(` ارسال پیام </button></section></main>`);
          } else {
            return [
              createVNode("main", {
                class: "policy-page",
                "aria-labelledby": "policy-title"
              }, [
                createVNode("nav", {
                  class: "policy-breadcrumb",
                  "aria-label": "مسیر صفحه"
                }, [
                  createVNode(unref(Pe), {
                    href: _ctx.route("index")
                  }, {
                    default: withCtx(() => [
                      createTextVNode("خانه")
                    ]),
                    _: 1
                  }, 8, ["href"]),
                  createVNode(_sfc_main$1, {
                    name: "chev-left",
                    class: "size-3",
                    "aria-hidden": "true"
                  }),
                  createVNode("span", { "aria-current": "page" }, toDisplayString(__props.title), 1)
                ]),
                createVNode("header", { class: "policy-header" }, [
                  createVNode("div", null, [
                    createVNode("h1", { id: "policy-title" }, toDisplayString(__props.title), 1),
                    createVNode("p", null, toDisplayString(__props.introduction), 1)
                  ]),
                  createVNode("div", {
                    class: "policy-emblem",
                    "aria-hidden": "true"
                  }, [
                    createVNode(_sfc_main$1, {
                      name: __props.icon,
                      class: "policy-emblem-icon"
                    }, null, 8, ["name"])
                  ])
                ]),
                createVNode("nav", {
                  class: "policy-contents",
                  "aria-label": "فهرست بخش‌ها"
                }, [
                  createVNode("ul", null, [
                    (openBlock(true), createBlock(Fragment, null, renderList(__props.sections, (section) => {
                      return openBlock(), createBlock("li", {
                        key: section.id
                      }, [
                        createVNode("a", {
                          href: "#" + section.id
                        }, [
                          createTextVNode(toDisplayString(section.title) + " ", 1),
                          createVNode(_sfc_main$1, {
                            name: "chev-left",
                            class: "size-3 shrink-0 -rotate-90",
                            "aria-hidden": "true"
                          })
                        ], 8, ["href"])
                      ]);
                    }), 128))
                  ])
                ]),
                createVNode("div", { class: "policy-sections" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(__props.sections, (section) => {
                    return openBlock(), createBlock("section", {
                      id: section.id,
                      key: section.id,
                      "aria-labelledby": section.id + "-title",
                      tabindex: "-1"
                    }, [
                      createVNode("div", { class: "policy-section-heading" }, [
                        createVNode("span", {
                          class: "policy-section-icon",
                          "aria-hidden": "true"
                        }, [
                          createVNode(_sfc_main$1, {
                            name: section.icon,
                            class: "size-5"
                          }, null, 8, ["name"])
                        ]),
                        createVNode("h2", {
                          id: section.id + "-title"
                        }, toDisplayString(section.title), 9, ["id"])
                      ]),
                      section.text ? (openBlock(), createBlock("p", { key: 0 }, toDisplayString(section.text), 1)) : createCommentVNode("", true),
                      section.items ? (openBlock(), createBlock(resolveDynamicComponent(section.ordered ? "ol" : "ul"), { key: 1 }, {
                        default: withCtx(() => [
                          (openBlock(true), createBlock(Fragment, null, renderList(section.items, (item) => {
                            return openBlock(), createBlock("li", { key: item }, toDisplayString(item), 1);
                          }), 128))
                        ]),
                        _: 2
                      }, 1024)) : createCommentVNode("", true)
                    ], 8, ["id", "aria-labelledby"]);
                  }), 128))
                ]),
                createVNode("section", {
                  class: "policy-help",
                  "aria-labelledby": "policy-help-title"
                }, [
                  createVNode("h2", { id: "policy-help-title" }, toDisplayString(__props.helpTitle), 1),
                  createVNode("button", {
                    type: "button",
                    class: "policy-help-button",
                    onClick: ($event) => connectUsModalVisibility.value = true
                  }, [
                    createVNode(_sfc_main$1, {
                      name: "mail",
                      class: "size-4",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" ارسال پیام ")
                  ], 8, ["onClick"])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/StorePolicyPage.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const StorePolicyPage = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3b714417"]]);
export {
  StorePolicyPage as default
};
