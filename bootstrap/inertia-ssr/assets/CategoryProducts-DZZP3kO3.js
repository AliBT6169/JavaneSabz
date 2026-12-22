import { computed, ref, withCtx, unref, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, createVNode, withKeys, withModifiers, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderAttr } from "vue/server-renderer";
import { n as ne, P as Pe } from "../ssr.js";
import { o as onClickOutside } from "./index-BEVRD4t2.js";
import IndexLayout from "./IndexLyout-e-F6fpTo.js";
import CatalogProductList from "./CatalogProductList-DAO9bqh8.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "@vueuse/shared";
import "./Header-B2Y0ZlVF.js";
import "./DarkLight-D4LHBIHJ.js";
import "./Helper-DTz5p_aX.js";
import "./Favorite-CTF2i9D1.js";
import "./LandingProductCard-oB2myEtF.js";
import "./useProductFavorites-bB469Xhp.js";
import "./searchResultBox-DOSKBbma.js";
import "./navigation-d6MrSvr1.js";
import "./connect-modal-C2j4Kryx.js";
import "./Footer-B3--rxBc.js";
const _sfc_main = {
  __name: "CategoryProducts",
  __ssrInlineRender: true,
  props: {
    category: { type: Object, required: true },
    products: { type: Object, required: true },
    filter: { type: String, required: true },
    sort: { type: String, required: true }
  },
  setup(__props) {
    const page = ne();
    const categories = computed(() => {
      var _a;
      return ((_a = page.props.site) == null ? void 0 : _a.categories) ?? [];
    });
    const categoryUrl = (category) => route("categories.products.show", { id: category.id, slug: category.slug });
    const categoryPicker = ref(null);
    function closePicker() {
      if (categoryPicker.value) categoryPicker.value.open = false;
    }
    function dismissPicker() {
      var _a, _b;
      if (!((_a = categoryPicker.value) == null ? void 0 : _a.open)) return;
      closePicker();
      (_b = categoryPicker.value.querySelector("summary")) == null ? void 0 : _b.focus();
    }
    onClickOutside(categoryPicker, closePicker);
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(IndexLayout, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<main class="category-page" aria-labelledby="category-title" data-v-128584e8${_scopeId}><div class="category-context" data-v-128584e8${_scopeId}><nav aria-label="مسیر صفحه" class="category-breadcrumb" data-v-128584e8${_scopeId}>`);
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
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("products.showAll")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`محصولات`);
                } else {
                  return [
                    createTextVNode("محصولات")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</nav>`);
            if (categories.value.length) {
              _push2(`<details class="category-picker" data-v-128584e8${_scopeId}><summary data-v-128584e8${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "categories",
                class: "size-4",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(` دسته‌بندی‌ها `);
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "chev-left",
                class: "size-3 picker-arrow",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(`</summary><nav aria-label="انتخاب دسته‌بندی" data-v-128584e8${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Pe), {
                href: _ctx.route("products.showAll"),
                onClick: closePicker
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`همهٔ محصولات`);
                  } else {
                    return [
                      createTextVNode("همهٔ محصولات")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<!--[-->`);
              ssrRenderList(categories.value, (item) => {
                _push2(ssrRenderComponent(unref(Pe), {
                  key: item.id,
                  href: categoryUrl(item),
                  "aria-current": item.id === __props.category.id ? "page" : void 0,
                  onClick: closePicker
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(item.name)} `);
                      if (item.id === __props.category.id) {
                        _push3(ssrRenderComponent(_sfc_main$1, {
                          name: "check",
                          class: "size-4",
                          "aria-hidden": "true"
                        }, null, _parent3, _scopeId2));
                      } else {
                        _push3(`<!---->`);
                      }
                    } else {
                      return [
                        createTextVNode(toDisplayString(item.name) + " ", 1),
                        item.id === __props.category.id ? (openBlock(), createBlock(_sfc_main$1, {
                          key: 0,
                          name: "check",
                          class: "size-4",
                          "aria-hidden": "true"
                        })) : createCommentVNode("", true)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
              });
              _push2(`<!--]--></nav></details>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><header class="category-hero" data-v-128584e8${_scopeId}><img${ssrRenderAttr("src", __props.category.icon || "/images/farm.jpg")} class="category-photo" alt="" width="1200" height="420" fetchpriority="high" data-v-128584e8${_scopeId}><div class="category-hero-copy" data-v-128584e8${_scopeId}><h1 id="category-title" data-v-128584e8${_scopeId}>${ssrInterpolate(__props.category.name)}</h1>`);
            if (__props.category.description) {
              _push2(`<p data-v-128584e8${_scopeId}>${ssrInterpolate(__props.category.description)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></header>`);
            _push2(ssrRenderComponent(CatalogProductList, {
              id: "category-results",
              url: categoryUrl(__props.category),
              heading: "محصولات این دسته",
              "empty-title": "این دسته فعلاً محصولی ندارد",
              products: __props.products,
              filter: __props.filter,
              sort: __props.sort
            }, null, _parent2, _scopeId));
            _push2(`</main>`);
          } else {
            return [
              createVNode("main", {
                class: "category-page",
                "aria-labelledby": "category-title"
              }, [
                createVNode("div", { class: "category-context" }, [
                  createVNode("nav", {
                    "aria-label": "مسیر صفحه",
                    class: "category-breadcrumb"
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
                    createVNode(unref(Pe), {
                      href: _ctx.route("products.showAll")
                    }, {
                      default: withCtx(() => [
                        createTextVNode("محصولات")
                      ]),
                      _: 1
                    }, 8, ["href"])
                  ]),
                  categories.value.length ? (openBlock(), createBlock("details", {
                    key: 0,
                    ref_key: "categoryPicker",
                    ref: categoryPicker,
                    class: "category-picker",
                    onKeydown: withKeys(withModifiers(dismissPicker, ["stop"]), ["esc"])
                  }, [
                    createVNode("summary", null, [
                      createVNode(_sfc_main$1, {
                        name: "categories",
                        class: "size-4",
                        "aria-hidden": "true"
                      }),
                      createTextVNode(" دسته‌بندی‌ها "),
                      createVNode(_sfc_main$1, {
                        name: "chev-left",
                        class: "size-3 picker-arrow",
                        "aria-hidden": "true"
                      })
                    ]),
                    createVNode("nav", { "aria-label": "انتخاب دسته‌بندی" }, [
                      createVNode(unref(Pe), {
                        href: _ctx.route("products.showAll"),
                        onClick: closePicker
                      }, {
                        default: withCtx(() => [
                          createTextVNode("همهٔ محصولات")
                        ]),
                        _: 1
                      }, 8, ["href"]),
                      (openBlock(true), createBlock(Fragment, null, renderList(categories.value, (item) => {
                        return openBlock(), createBlock(unref(Pe), {
                          key: item.id,
                          href: categoryUrl(item),
                          "aria-current": item.id === __props.category.id ? "page" : void 0,
                          onClick: closePicker
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.name) + " ", 1),
                            item.id === __props.category.id ? (openBlock(), createBlock(_sfc_main$1, {
                              key: 0,
                              name: "check",
                              class: "size-4",
                              "aria-hidden": "true"
                            })) : createCommentVNode("", true)
                          ]),
                          _: 2
                        }, 1032, ["href", "aria-current"]);
                      }), 128))
                    ])
                  ], 40, ["onKeydown"])) : createCommentVNode("", true)
                ]),
                createVNode("header", { class: "category-hero" }, [
                  createVNode("img", {
                    src: __props.category.icon || "/images/farm.jpg",
                    class: "category-photo",
                    alt: "",
                    width: "1200",
                    height: "420",
                    fetchpriority: "high"
                  }, null, 8, ["src"]),
                  createVNode("div", { class: "category-hero-copy" }, [
                    createVNode("h1", { id: "category-title" }, toDisplayString(__props.category.name), 1),
                    __props.category.description ? (openBlock(), createBlock("p", { key: 0 }, toDisplayString(__props.category.description), 1)) : createCommentVNode("", true)
                  ])
                ]),
                createVNode(CatalogProductList, {
                  id: "category-results",
                  url: categoryUrl(__props.category),
                  heading: "محصولات این دسته",
                  "empty-title": "این دسته فعلاً محصولی ندارد",
                  products: __props.products,
                  filter: __props.filter,
                  sort: __props.sort
                }, null, 8, ["url", "products", "filter", "sort"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/CategoryProducts.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const CategoryProducts = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-128584e8"]]);
export {
  CategoryProducts as default
};
