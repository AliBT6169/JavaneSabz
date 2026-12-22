import { ref, computed, watch, unref, withCtx, createVNode, createTextVNode, toDisplayString, withModifiers, withDirectives, vModelText, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext, nextTick } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrIncludeBooleanAttr, ssrInterpolate, ssrRenderList } from "vue/server-renderer";
import { n as ne, d as de, P as Pe } from "../ssr.js";
import IndexLayout from "./IndexLyout-e-F6fpTo.js";
import CatalogProductList from "./CatalogProductList-DAO9bqh8.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import { router } from "@inertiajs/core";
import "node:http";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./Header-B2Y0ZlVF.js";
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
  __name: "SearchPage",
  __ssrInlineRender: true,
  props: {
    query: { type: String, required: true },
    results: { type: Object, required: true },
    filter: { type: String, required: true },
    sort: { type: String, required: true }
  },
  setup(__props) {
    const props = __props;
    const page = ne();
    const queryInput = ref(props.query);
    const input = ref(null);
    const resultRegion = ref(null);
    const submitting = ref(false);
    const searchUrl = computed(() => route("searchPage"));
    const resultsUrl = computed(() => route("searchPage", { q: props.query }));
    const categories = computed(() => {
      var _a;
      return (((_a = page.props.site) == null ? void 0 : _a.categories) ?? []).slice(0, 6);
    });
    watch(() => props.query, (query) => {
      queryInput.value = query;
    });
    function editQuery() {
      var _a, _b;
      (_a = input.value) == null ? void 0 : _a.focus();
      (_b = input.value) == null ? void 0 : _b.select();
    }
    function clearQuery() {
      var _a;
      queryInput.value = "";
      (_a = input.value) == null ? void 0 : _a.focus();
    }
    function submitSearch() {
      var _a;
      const query = queryInput.value.trim();
      if (!query || submitting.value) return;
      queryInput.value = query;
      (_a = input.value) == null ? void 0 : _a.blur();
      router.get(searchUrl.value, { q: query }, {
        preserveState: true,
        onStart: () => {
          submitting.value = true;
        },
        onFinish: () => {
          submitting.value = false;
        },
        onSuccess: async () => {
          var _a2, _b;
          await nextTick();
          (_a2 = resultRegion.value) == null ? void 0 : _a2.focus({ preventScroll: true });
          (_b = resultRegion.value) == null ? void 0 : _b.scrollIntoView({ block: "start" });
        }
      });
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(de), { title: "جست‌وجوی محصولات" }, null, _parent));
      _push(ssrRenderComponent(IndexLayout, { "hide-header-search": "" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b;
          if (_push2) {
            _push2(`<main class="search-page" aria-labelledby="search-title" data-v-cc7eb30c${_scopeId}><section class="search-hero" data-v-cc7eb30c${_scopeId}><div class="search-hero-heading" data-v-cc7eb30c${_scopeId}><span class="search-mark" aria-hidden="true" data-v-cc7eb30c${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "search",
              class: "size-6"
            }, null, _parent2, _scopeId));
            _push2(`</span><h1 id="search-title" data-v-cc7eb30c${_scopeId}>جست‌وجوی محصولات</h1></div><form class="search-form" role="search" method="get"${ssrRenderAttr("action", searchUrl.value)} data-v-cc7eb30c${_scopeId}><label class="sr-only" for="catalog-query" data-v-cc7eb30c${_scopeId}>نام محصول یا اندازهٔ بسته</label><div class="search-field" data-v-cc7eb30c${_scopeId}><input id="catalog-query"${ssrRenderAttr("value", queryInput.value)} type="search" name="q" dir="auto" maxlength="100" required enterkeyhint="search" autocomplete="off" placeholder="نام محصول یا اندازهٔ بسته" data-v-cc7eb30c${_scopeId}>`);
            if (queryInput.value) {
              _push2(`<button class="search-clear" type="button" aria-label="پاک کردن عبارت" data-v-cc7eb30c${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "close",
                class: "size-4",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(`</button>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><button class="search-submit-button" type="submit"${ssrIncludeBooleanAttr(submitting.value) ? " disabled" : ""} data-v-cc7eb30c${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: submitting.value ? "spinner" : "search",
              class: "size-4",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(submitting.value ? "در حال جست‌وجو…" : "جست‌وجو")}</button></form></section>`);
            if (__props.query) {
              _push2(`<div class="search-results-region" tabindex="-1" aria-label="نتایج جست‌وجو"${ssrRenderAttr("aria-busy", submitting.value)} data-v-cc7eb30c${_scopeId}>`);
              _push2(ssrRenderComponent(CatalogProductList, {
                id: "search-results",
                url: resultsUrl.value,
                heading: "نتایج «" + __props.query + "»",
                "empty-title": "محصولی برای این عبارت پیدا نشد",
                products: __props.results,
                filter: __props.filter,
                sort: __props.sort,
                "default-sort": "newest"
              }, {
                "empty-action": withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<button type="button" class="edit-query" data-v-cc7eb30c${_scopeId2}>تغییر عبارت جست‌وجو</button>`);
                  } else {
                    return [
                      createVNode("button", {
                        type: "button",
                        class: "edit-query",
                        onClick: editQuery
                      }, "تغییر عبارت جست‌وجو")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            if (!__props.query || !((_a = __props.results.meta) == null ? void 0 : _a.total)) {
              _push2(`<nav class="search-discovery" aria-labelledby="search-discovery-title" data-v-cc7eb30c${_scopeId}><div class="search-discovery-heading" data-v-cc7eb30c${_scopeId}><h2 id="search-discovery-title" data-v-cc7eb30c${_scopeId}>${ssrInterpolate(categories.value.length ? "مرور دسته‌ها" : "مرور فروشگاه")}</h2>`);
              _push2(ssrRenderComponent(unref(Pe), {
                href: _ctx.route("products.showAll")
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` همهٔ محصولات `);
                    _push3(ssrRenderComponent(_sfc_main$1, {
                      name: "chev-left",
                      class: "size-3",
                      "aria-hidden": "true"
                    }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createTextVNode(" همهٔ محصولات "),
                      createVNode(_sfc_main$1, {
                        name: "chev-left",
                        class: "size-3",
                        "aria-hidden": "true"
                      })
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div>`);
              if (categories.value.length) {
                _push2(`<ul data-v-cc7eb30c${_scopeId}><!--[-->`);
                ssrRenderList(categories.value, (category) => {
                  _push2(`<li data-v-cc7eb30c${_scopeId}>`);
                  _push2(ssrRenderComponent(unref(Pe), {
                    href: _ctx.route("categories.products.show", { id: category.id, slug: category.slug })
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(`${ssrInterpolate(category.name)}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(category.name), 1)
                        ];
                      }
                    }),
                    _: 2
                  }, _parent2, _scopeId));
                  _push2(`</li>`);
                });
                _push2(`<!--]--></ul>`);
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
                class: "search-page",
                "aria-labelledby": "search-title"
              }, [
                createVNode("section", { class: "search-hero" }, [
                  createVNode("div", { class: "search-hero-heading" }, [
                    createVNode("span", {
                      class: "search-mark",
                      "aria-hidden": "true"
                    }, [
                      createVNode(_sfc_main$1, {
                        name: "search",
                        class: "size-6"
                      })
                    ]),
                    createVNode("h1", { id: "search-title" }, "جست‌وجوی محصولات")
                  ]),
                  createVNode("form", {
                    class: "search-form",
                    role: "search",
                    method: "get",
                    action: searchUrl.value,
                    onSubmit: withModifiers(submitSearch, ["prevent"])
                  }, [
                    createVNode("label", {
                      class: "sr-only",
                      for: "catalog-query"
                    }, "نام محصول یا اندازهٔ بسته"),
                    createVNode("div", { class: "search-field" }, [
                      withDirectives(createVNode("input", {
                        id: "catalog-query",
                        ref_key: "input",
                        ref: input,
                        "onUpdate:modelValue": ($event) => queryInput.value = $event,
                        type: "search",
                        name: "q",
                        dir: "auto",
                        maxlength: "100",
                        required: "",
                        enterkeyhint: "search",
                        autocomplete: "off",
                        placeholder: "نام محصول یا اندازهٔ بسته"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, queryInput.value]
                      ]),
                      queryInput.value ? (openBlock(), createBlock("button", {
                        key: 0,
                        class: "search-clear",
                        type: "button",
                        "aria-label": "پاک کردن عبارت",
                        onClick: clearQuery
                      }, [
                        createVNode(_sfc_main$1, {
                          name: "close",
                          class: "size-4",
                          "aria-hidden": "true"
                        })
                      ])) : createCommentVNode("", true)
                    ]),
                    createVNode("button", {
                      class: "search-submit-button",
                      type: "submit",
                      disabled: submitting.value
                    }, [
                      createVNode(_sfc_main$1, {
                        name: submitting.value ? "spinner" : "search",
                        class: "size-4",
                        "aria-hidden": "true"
                      }, null, 8, ["name"]),
                      createTextVNode(" " + toDisplayString(submitting.value ? "در حال جست‌وجو…" : "جست‌وجو"), 1)
                    ], 8, ["disabled"])
                  ], 40, ["action"])
                ]),
                __props.query ? (openBlock(), createBlock("div", {
                  key: 0,
                  ref_key: "resultRegion",
                  ref: resultRegion,
                  class: "search-results-region",
                  tabindex: "-1",
                  "aria-label": "نتایج جست‌وجو",
                  "aria-busy": submitting.value
                }, [
                  createVNode(CatalogProductList, {
                    id: "search-results",
                    url: resultsUrl.value,
                    heading: "نتایج «" + __props.query + "»",
                    "empty-title": "محصولی برای این عبارت پیدا نشد",
                    products: __props.results,
                    filter: __props.filter,
                    sort: __props.sort,
                    "default-sort": "newest"
                  }, {
                    "empty-action": withCtx(() => [
                      createVNode("button", {
                        type: "button",
                        class: "edit-query",
                        onClick: editQuery
                      }, "تغییر عبارت جست‌وجو")
                    ]),
                    _: 1
                  }, 8, ["url", "heading", "products", "filter", "sort"])
                ], 8, ["aria-busy"])) : createCommentVNode("", true),
                !__props.query || !((_b = __props.results.meta) == null ? void 0 : _b.total) ? (openBlock(), createBlock("nav", {
                  key: 1,
                  class: "search-discovery",
                  "aria-labelledby": "search-discovery-title"
                }, [
                  createVNode("div", { class: "search-discovery-heading" }, [
                    createVNode("h2", { id: "search-discovery-title" }, toDisplayString(categories.value.length ? "مرور دسته‌ها" : "مرور فروشگاه"), 1),
                    createVNode(unref(Pe), {
                      href: _ctx.route("products.showAll")
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" همهٔ محصولات "),
                        createVNode(_sfc_main$1, {
                          name: "chev-left",
                          class: "size-3",
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    }, 8, ["href"])
                  ]),
                  categories.value.length ? (openBlock(), createBlock("ul", { key: 0 }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(categories.value, (category) => {
                      return openBlock(), createBlock("li", {
                        key: category.id
                      }, [
                        createVNode(unref(Pe), {
                          href: _ctx.route("categories.products.show", { id: category.id, slug: category.slug })
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(category.name), 1)
                          ]),
                          _: 2
                        }, 1032, ["href"])
                      ]);
                    }), 128))
                  ])) : createCommentVNode("", true)
                ])) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/SearchPage.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const SearchPage = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-cc7eb30c"]]);
export {
  SearchPage as default
};
