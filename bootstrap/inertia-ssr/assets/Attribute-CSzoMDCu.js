import { computed, withCtx, unref, createTextVNode, openBlock, createBlock, createVNode, toDisplayString, createCommentVNode, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderList } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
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
  __name: "Attribute",
  __ssrInlineRender: true,
  props: {
    collection: { type: Object, required: true },
    products: { type: Object, required: true },
    filter: { type: String, required: true },
    sort: { type: String, required: true },
    categories: { type: Array, required: true },
    brands: { type: Object, required: true }
  },
  setup(__props) {
    const props = __props;
    const collectionUrl = computed(() => route("attributes.show", {
      id: props.collection.id,
      slug: props.collection.slug
    }));
    const related = computed(() => [
      { id: "collection-categories", title: "دسته‌های این مجموعه", routeName: "categories.products.show", icon: "categories", items: props.categories },
      { id: "collection-brands", title: "برندهای این مجموعه", routeName: "brands.products.show", icon: "brands", items: props.brands.data }
    ].filter((group) => group.items.length));
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(IndexLayout, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<main class="collection-page" aria-labelledby="collection-title" data-v-c68dc37e${_scopeId}><nav class="collection-breadcrumb" aria-label="مسیر صفحه" data-v-c68dc37e${_scopeId}>`);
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
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "chev-left",
              class: "size-3",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<span aria-current="page" data-v-c68dc37e${_scopeId}>${ssrInterpolate(__props.collection.name)}</span></nav><header class="collection-hero" data-v-c68dc37e${_scopeId}><div class="collection-image" data-v-c68dc37e${_scopeId}><img${ssrRenderAttr("src", __props.collection.icon || "/images/farm.jpg")} alt="" width="840" height="300" fetchpriority="high" data-v-c68dc37e${_scopeId}></div><div class="collection-intro" data-v-c68dc37e${_scopeId}><h1 id="collection-title" data-v-c68dc37e${_scopeId}>${ssrInterpolate(__props.collection.name)}</h1>`);
            if (__props.collection.description) {
              _push2(`<p data-v-c68dc37e${_scopeId}>${ssrInterpolate(__props.collection.description)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></header>`);
            _push2(ssrRenderComponent(CatalogProductList, {
              id: "collection-products",
              url: collectionUrl.value,
              heading: "محصولات این مجموعه",
              "empty-title": "این مجموعه فعلاً محصولی ندارد",
              products: __props.products,
              filter: __props.filter,
              sort: __props.sort
            }, {
              "empty-action": withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  if (related.value.length) {
                    _push3(`<a href="#collection-related" data-v-c68dc37e${_scopeId2}>مرور دسته‌ها و برندهای مرتبط</a>`);
                  } else {
                    _push3(ssrRenderComponent(unref(Pe), {
                      href: _ctx.route("products.showAll")
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`مشاهدهٔ محصولات فروشگاه`);
                        } else {
                          return [
                            createTextVNode("مشاهدهٔ محصولات فروشگاه")
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                  }
                } else {
                  return [
                    related.value.length ? (openBlock(), createBlock("a", {
                      key: 0,
                      href: "#collection-related"
                    }, "مرور دسته‌ها و برندهای مرتبط")) : (openBlock(), createBlock(unref(Pe), {
                      key: 1,
                      href: _ctx.route("products.showAll")
                    }, {
                      default: withCtx(() => [
                        createTextVNode("مشاهدهٔ محصولات فروشگاه")
                      ]),
                      _: 1
                    }, 8, ["href"]))
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if (related.value.length) {
              _push2(`<div id="collection-related" class="collection-related" data-v-c68dc37e${_scopeId}><!--[-->`);
              ssrRenderList(related.value, (group) => {
                _push2(`<section${ssrRenderAttr("aria-labelledby", group.id)} class="related-section" data-v-c68dc37e${_scopeId}><h2${ssrRenderAttr("id", group.id)} data-v-c68dc37e${_scopeId}>${ssrInterpolate(group.title)}</h2><ul data-v-c68dc37e${_scopeId}><!--[-->`);
                ssrRenderList(group.items, (item) => {
                  _push2(`<li data-v-c68dc37e${_scopeId}>`);
                  _push2(ssrRenderComponent(unref(Pe), {
                    href: _ctx.route(group.routeName, { id: item.id, slug: item.slug }),
                    class: "related-link"
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(`<span class="related-image" data-v-c68dc37e${_scopeId2}>`);
                        if (item.icon) {
                          _push3(`<img${ssrRenderAttr("src", item.icon)} alt="" width="48" height="48" loading="lazy" data-v-c68dc37e${_scopeId2}>`);
                        } else {
                          _push3(ssrRenderComponent(_sfc_main$1, {
                            name: group.icon,
                            class: "size-5",
                            "aria-hidden": "true"
                          }, null, _parent3, _scopeId2));
                        }
                        _push3(`</span><strong data-v-c68dc37e${_scopeId2}>${ssrInterpolate(item.name)}</strong>`);
                        _push3(ssrRenderComponent(_sfc_main$1, {
                          name: "chev-left",
                          class: "size-4",
                          "aria-hidden": "true"
                        }, null, _parent3, _scopeId2));
                      } else {
                        return [
                          createVNode("span", { class: "related-image" }, [
                            item.icon ? (openBlock(), createBlock("img", {
                              key: 0,
                              src: item.icon,
                              alt: "",
                              width: "48",
                              height: "48",
                              loading: "lazy"
                            }, null, 8, ["src"])) : (openBlock(), createBlock(_sfc_main$1, {
                              key: 1,
                              name: group.icon,
                              class: "size-5",
                              "aria-hidden": "true"
                            }, null, 8, ["name"]))
                          ]),
                          createVNode("strong", null, toDisplayString(item.name), 1),
                          createVNode(_sfc_main$1, {
                            name: "chev-left",
                            class: "size-4",
                            "aria-hidden": "true"
                          })
                        ];
                      }
                    }),
                    _: 2
                  }, _parent2, _scopeId));
                  _push2(`</li>`);
                });
                _push2(`<!--]--></ul></section>`);
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</main>`);
          } else {
            return [
              createVNode("main", {
                class: "collection-page",
                "aria-labelledby": "collection-title"
              }, [
                createVNode("nav", {
                  class: "collection-breadcrumb",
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
                  createVNode(unref(Pe), {
                    href: _ctx.route("products.showAll")
                  }, {
                    default: withCtx(() => [
                      createTextVNode("محصولات")
                    ]),
                    _: 1
                  }, 8, ["href"]),
                  createVNode(_sfc_main$1, {
                    name: "chev-left",
                    class: "size-3",
                    "aria-hidden": "true"
                  }),
                  createVNode("span", { "aria-current": "page" }, toDisplayString(__props.collection.name), 1)
                ]),
                createVNode("header", { class: "collection-hero" }, [
                  createVNode("div", { class: "collection-image" }, [
                    createVNode("img", {
                      src: __props.collection.icon || "/images/farm.jpg",
                      alt: "",
                      width: "840",
                      height: "300",
                      fetchpriority: "high"
                    }, null, 8, ["src"])
                  ]),
                  createVNode("div", { class: "collection-intro" }, [
                    createVNode("h1", { id: "collection-title" }, toDisplayString(__props.collection.name), 1),
                    __props.collection.description ? (openBlock(), createBlock("p", { key: 0 }, toDisplayString(__props.collection.description), 1)) : createCommentVNode("", true)
                  ])
                ]),
                createVNode(CatalogProductList, {
                  id: "collection-products",
                  url: collectionUrl.value,
                  heading: "محصولات این مجموعه",
                  "empty-title": "این مجموعه فعلاً محصولی ندارد",
                  products: __props.products,
                  filter: __props.filter,
                  sort: __props.sort
                }, {
                  "empty-action": withCtx(() => [
                    related.value.length ? (openBlock(), createBlock("a", {
                      key: 0,
                      href: "#collection-related"
                    }, "مرور دسته‌ها و برندهای مرتبط")) : (openBlock(), createBlock(unref(Pe), {
                      key: 1,
                      href: _ctx.route("products.showAll")
                    }, {
                      default: withCtx(() => [
                        createTextVNode("مشاهدهٔ محصولات فروشگاه")
                      ]),
                      _: 1
                    }, 8, ["href"]))
                  ]),
                  _: 1
                }, 8, ["url", "products", "filter", "sort"]),
                related.value.length ? (openBlock(), createBlock("div", {
                  key: 0,
                  id: "collection-related",
                  class: "collection-related"
                }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(related.value, (group) => {
                    return openBlock(), createBlock("section", {
                      key: group.id,
                      "aria-labelledby": group.id,
                      class: "related-section"
                    }, [
                      createVNode("h2", {
                        id: group.id
                      }, toDisplayString(group.title), 9, ["id"]),
                      createVNode("ul", null, [
                        (openBlock(true), createBlock(Fragment, null, renderList(group.items, (item) => {
                          return openBlock(), createBlock("li", {
                            key: item.id
                          }, [
                            createVNode(unref(Pe), {
                              href: _ctx.route(group.routeName, { id: item.id, slug: item.slug }),
                              class: "related-link"
                            }, {
                              default: withCtx(() => [
                                createVNode("span", { class: "related-image" }, [
                                  item.icon ? (openBlock(), createBlock("img", {
                                    key: 0,
                                    src: item.icon,
                                    alt: "",
                                    width: "48",
                                    height: "48",
                                    loading: "lazy"
                                  }, null, 8, ["src"])) : (openBlock(), createBlock(_sfc_main$1, {
                                    key: 1,
                                    name: group.icon,
                                    class: "size-5",
                                    "aria-hidden": "true"
                                  }, null, 8, ["name"]))
                                ]),
                                createVNode("strong", null, toDisplayString(item.name), 1),
                                createVNode(_sfc_main$1, {
                                  name: "chev-left",
                                  class: "size-4",
                                  "aria-hidden": "true"
                                })
                              ]),
                              _: 2
                            }, 1032, ["href"])
                          ]);
                        }), 128))
                      ])
                    ], 8, ["aria-labelledby"]);
                  }), 128))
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Attribute.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Attribute = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c68dc37e"]]);
export {
  Attribute as default
};
