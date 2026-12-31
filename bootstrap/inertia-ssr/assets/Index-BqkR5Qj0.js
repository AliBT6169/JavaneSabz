import { onMounted, computed, unref, withCtx, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import { a as useAuthStore, d as de, P as Pe } from "../ssr.js";
import IndexLayout from "./IndexLyout-e-F6fpTo.js";
import _sfc_main$2 from "./CourseCard-Bxg0TCSH.js";
import LandingCollections from "./LandingCollections-DFeJnJPi.js";
import LandingProductCard from "./LandingProductCard-oB2myEtF.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import { u as useProductFavorites } from "./useProductFavorites-bB469Xhp.js";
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
import "./searchResultBox-DOSKBbma.js";
import "./navigation-d6MrSvr1.js";
import "./connect-modal-C2j4Kryx.js";
import "./Footer-B3--rxBc.js";
const _sfc_main = {
  __name: "Index",
  __ssrInlineRender: true,
  props: {
    indexData: { type: Object, required: true }
  },
  setup(__props) {
    const props = __props;
    const auth = useAuthStore();
    if (!props.indexData.isAuth) auth.$reset();
    onMounted(async () => {
      var _a;
      if (!((_a = auth.user) == null ? void 0 : _a.is_admin) && auth.isAuthenticated && auth.Time + 12e5 < Date.now()) {
        auth.logout();
        await axios.post(route("logout"));
      }
    });
    const categories = computed(() => (props.indexData.categories ?? []).filter((category) => category.slug));
    const brands = computed(() => {
      var _a;
      return (((_a = props.indexData.brands) == null ? void 0 : _a.data) ?? []).filter((brand) => brand.slug);
    });
    const courses = computed(() => {
      var _a;
      return ((_a = props.indexData.courses) == null ? void 0 : _a.data) ?? [];
    });
    const sections = computed(() => {
      var _a, _b, _c, _d, _e;
      const byId = new Map((((_a = props.indexData.slider) == null ? void 0 : _a.data) ?? []).map((item) => [item.id, item]));
      for (const banner of ((_b = props.indexData.banners) == null ? void 0 : _b.data) ?? []) {
        if (!byId.has(banner.id)) {
          byId.set(banner.id, {
            id: banner.id,
            slug: banner.slug,
            name: banner.title,
            image: banner.icon,
            thumbnail: banner.thumbnail,
            description: banner.text
          });
        }
      }
      return [
        { id: "offers", title: "پیشنهادهای فروشگاه", products: ((_c = props.indexData.offSaleProducts) == null ? void 0 : _c.data) ?? [] },
        { id: "collections", title: "مجموعه‌های فروشگاه", collections: [...byId.values()] },
        { id: "featured", title: "محصولات منتخب", products: ((_d = props.indexData.specialProducts) == null ? void 0 : _d.data) ?? [] },
        { id: "best-sellers", title: "پرفروش‌ها", products: ((_e = props.indexData.saleFullProducts) == null ? void 0 : _e.data) ?? [] }
      ].filter((section) => (section.products ?? section.collections).length);
    });
    const number = new Intl.NumberFormat("fa-IR");
    const { favorites, changingFavorites, toggleFavorite } = useProductFavorites();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(de), { title: "فروشگاه محصولات کشاورزی" }, null, _parent));
      _push(ssrRenderComponent(IndexLayout, { landing: "" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<main class="landing" aria-labelledby="landing-title" data-v-b66968e6${_scopeId}><section class="hero" data-v-b66968e6${_scopeId}><div class="hero-copy" data-v-b66968e6${_scopeId}><h1 id="landing-title" data-v-b66968e6${_scopeId}>فروشگاه محصولات کشاورزی جوانه سبز</h1><p class="hero-description" data-v-b66968e6${_scopeId}>بذر، کود و ابزار آبیاری برای باغچه، گلخانه و مزرعه.</p><div class="hero-actions" data-v-b66968e6${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("products.showAll"),
              class: "hero-primary"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` مشاهده محصولات `);
                  _push3(ssrRenderComponent(_sfc_main$1, {
                    name: "arrow-left",
                    class: "size-4"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createTextVNode(" مشاهده محصولات "),
                    createVNode(_sfc_main$1, {
                      name: "arrow-left",
                      class: "size-4"
                    })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if (categories.value.length) {
              _push2(`<a href="#shop-categories" class="hero-secondary" data-v-b66968e6${_scopeId}>مرور دسته‌ها</a>`);
            } else {
              _push2(ssrRenderComponent(unref(Pe), {
                href: _ctx.route("searchPage"),
                class: "hero-secondary"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`جستجوی محصول`);
                  } else {
                    return [
                      createTextVNode("جستجوی محصول")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            }
            if (courses.value.length) {
              _push2(ssrRenderComponent(unref(Pe), {
                href: _ctx.route("courses.index"),
                class: "hero-secondary"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`آموزش‌های کشاورزی`);
                  } else {
                    return [
                      createTextVNode("آموزش‌های کشاورزی")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="hero-visual" data-v-b66968e6${_scopeId}><picture data-v-b66968e6${_scopeId}><source srcset="/images/farm.webp" type="image/webp" data-v-b66968e6${_scopeId}><img src="/images/farm.jpg" width="822" height="422" alt="تراکتور در میان مزرعه در غروب" fetchpriority="high" data-v-b66968e6${_scopeId}></picture></div></section>`);
            if (categories.value.length) {
              _push2(`<section id="shop-categories" class="landing-section" aria-labelledby="categories-title" data-v-b66968e6${_scopeId}><div class="section-heading" data-v-b66968e6${_scopeId}><h2 id="categories-title" data-v-b66968e6${_scopeId}>بر اساس دسته خرید کنید</h2></div><ul class="category-grid" data-v-b66968e6${_scopeId}><!--[-->`);
              ssrRenderList(categories.value, (category) => {
                _push2(`<li data-v-b66968e6${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Pe), {
                  href: _ctx.route("categories.products.show", { id: category.id, slug: category.slug }),
                  class: "category-card"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<img${ssrRenderAttr("src", category.thumbnail || category.icon || "/images/default/product.png")} alt="" width="68" height="68" loading="lazy" data-v-b66968e6${_scopeId2}><div class="min-w-0" data-v-b66968e6${_scopeId2}><h3 data-v-b66968e6${_scopeId2}>${ssrInterpolate(category.name)}</h3><p data-v-b66968e6${_scopeId2}>${ssrInterpolate(unref(number).format(category.productsQuantity))} محصول</p></div>`);
                      _push3(ssrRenderComponent(_sfc_main$1, {
                        name: "arrow-left",
                        class: "mr-auto size-4 shrink-0",
                        "aria-hidden": "true"
                      }, null, _parent3, _scopeId2));
                    } else {
                      return [
                        createVNode("img", {
                          src: category.thumbnail || category.icon || "/images/default/product.png",
                          alt: "",
                          width: "68",
                          height: "68",
                          loading: "lazy"
                        }, null, 8, ["src"]),
                        createVNode("div", { class: "min-w-0" }, [
                          createVNode("h3", null, toDisplayString(category.name), 1),
                          createVNode("p", null, toDisplayString(unref(number).format(category.productsQuantity)) + " محصول", 1)
                        ]),
                        createVNode(_sfc_main$1, {
                          name: "arrow-left",
                          class: "mr-auto size-4 shrink-0",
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
            } else {
              _push2(`<!---->`);
            }
            _push2(`<!--[-->`);
            ssrRenderList(sections.value, (section) => {
              _push2(`<section${ssrRenderAttr("id", section.id)} class="landing-section"${ssrRenderAttr("aria-labelledby", section.id + "-title")} data-v-b66968e6${_scopeId}><div class="section-heading" data-v-b66968e6${_scopeId}><h2${ssrRenderAttr("id", section.id + "-title")} data-v-b66968e6${_scopeId}>${ssrInterpolate(section.title)}</h2>`);
              if (section.products) {
                _push2(ssrRenderComponent(unref(Pe), {
                  href: _ctx.route("products.showAll"),
                  class: "section-link"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(` همه محصولات `);
                      _push3(ssrRenderComponent(_sfc_main$1, {
                        name: "arrow-left",
                        class: "size-4",
                        "aria-hidden": "true"
                      }, null, _parent3, _scopeId2));
                    } else {
                      return [
                        createTextVNode(" همه محصولات "),
                        createVNode(_sfc_main$1, {
                          name: "arrow-left",
                          class: "size-4",
                          "aria-hidden": "true"
                        })
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
              if (section.products) {
                _push2(`<ul class="product-grid" data-v-b66968e6${_scopeId}><!--[-->`);
                ssrRenderList(section.products, (product) => {
                  _push2(`<li data-v-b66968e6${_scopeId}>`);
                  _push2(ssrRenderComponent(LandingProductCard, {
                    product,
                    liked: unref(favorites)[product.id] ?? product.is_liked,
                    "changing-favorite": unref(changingFavorites)[product.id],
                    onToggleFavorite: ($event) => unref(toggleFavorite)(product)
                  }, null, _parent2, _scopeId));
                  _push2(`</li>`);
                });
                _push2(`<!--]--></ul>`);
              } else {
                _push2(ssrRenderComponent(LandingCollections, {
                  collections: section.collections
                }, null, _parent2, _scopeId));
              }
              _push2(`</section>`);
            });
            _push2(`<!--]-->`);
            if (courses.value.length) {
              _push2(`<section class="landing-section" aria-labelledby="latest-courses-title" data-v-b66968e6${_scopeId}><div class="section-heading" data-v-b66968e6${_scopeId}><h2 id="latest-courses-title" data-v-b66968e6${_scopeId}>تازه‌ترین آموزش‌ها</h2>`);
              _push2(ssrRenderComponent(unref(Pe), {
                href: _ctx.route("courses.index"),
                class: "section-link"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` همهٔ آموزش‌ها `);
                    _push3(ssrRenderComponent(_sfc_main$1, {
                      name: "arrow-left",
                      class: "size-4",
                      "aria-hidden": "true"
                    }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createTextVNode(" همهٔ آموزش‌ها "),
                      createVNode(_sfc_main$1, {
                        name: "arrow-left",
                        class: "size-4",
                        "aria-hidden": "true"
                      })
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div><ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-v-b66968e6${_scopeId}><!--[-->`);
              ssrRenderList(courses.value, (course) => {
                _push2(`<li class="min-w-0" data-v-b66968e6${_scopeId}>`);
                _push2(ssrRenderComponent(_sfc_main$2, { course }, null, _parent2, _scopeId));
                _push2(`</li>`);
              });
              _push2(`<!--]--></ul></section>`);
            } else {
              _push2(`<!---->`);
            }
            if (brands.value.length) {
              _push2(`<section class="landing-section" aria-labelledby="brands-title" data-v-b66968e6${_scopeId}><div class="section-heading" data-v-b66968e6${_scopeId}><h2 id="brands-title" data-v-b66968e6${_scopeId}>برندهای منتخب</h2></div><ul class="brand-grid" data-v-b66968e6${_scopeId}><!--[-->`);
              ssrRenderList(brands.value, (brand) => {
                _push2(`<li data-v-b66968e6${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Pe), {
                  href: _ctx.route("brands.products.show", { id: brand.id, slug: brand.slug }),
                  class: "brand-card"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<img${ssrRenderAttr("src", brand.thumbnail || brand.icon || "/images/default/logo.png")} alt="" width="48" height="48" loading="lazy" data-v-b66968e6${_scopeId2}><h3 data-v-b66968e6${_scopeId2}>${ssrInterpolate(brand.name)}</h3>`);
                    } else {
                      return [
                        createVNode("img", {
                          src: brand.thumbnail || brand.icon || "/images/default/logo.png",
                          alt: "",
                          width: "48",
                          height: "48",
                          loading: "lazy"
                        }, null, 8, ["src"]),
                        createVNode("h3", null, toDisplayString(brand.name), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</li>`);
              });
              _push2(`<!--]--></ul></section>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</main>`);
          } else {
            return [
              createVNode("main", {
                class: "landing",
                "aria-labelledby": "landing-title"
              }, [
                createVNode("section", { class: "hero" }, [
                  createVNode("div", { class: "hero-copy" }, [
                    createVNode("h1", { id: "landing-title" }, "فروشگاه محصولات کشاورزی جوانه سبز"),
                    createVNode("p", { class: "hero-description" }, "بذر، کود و ابزار آبیاری برای باغچه، گلخانه و مزرعه."),
                    createVNode("div", { class: "hero-actions" }, [
                      createVNode(unref(Pe), {
                        href: _ctx.route("products.showAll"),
                        class: "hero-primary"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" مشاهده محصولات "),
                          createVNode(_sfc_main$1, {
                            name: "arrow-left",
                            class: "size-4"
                          })
                        ]),
                        _: 1
                      }, 8, ["href"]),
                      categories.value.length ? (openBlock(), createBlock("a", {
                        key: 0,
                        href: "#shop-categories",
                        class: "hero-secondary"
                      }, "مرور دسته‌ها")) : (openBlock(), createBlock(unref(Pe), {
                        key: 1,
                        href: _ctx.route("searchPage"),
                        class: "hero-secondary"
                      }, {
                        default: withCtx(() => [
                          createTextVNode("جستجوی محصول")
                        ]),
                        _: 1
                      }, 8, ["href"])),
                      courses.value.length ? (openBlock(), createBlock(unref(Pe), {
                        key: 2,
                        href: _ctx.route("courses.index"),
                        class: "hero-secondary"
                      }, {
                        default: withCtx(() => [
                          createTextVNode("آموزش‌های کشاورزی")
                        ]),
                        _: 1
                      }, 8, ["href"])) : createCommentVNode("", true)
                    ])
                  ]),
                  createVNode("div", { class: "hero-visual" }, [
                    createVNode("picture", null, [
                      createVNode("source", {
                        srcset: "/images/farm.webp",
                        type: "image/webp"
                      }),
                      createVNode("img", {
                        src: "/images/farm.jpg",
                        width: "822",
                        height: "422",
                        alt: "تراکتور در میان مزرعه در غروب",
                        fetchpriority: "high"
                      })
                    ])
                  ])
                ]),
                categories.value.length ? (openBlock(), createBlock("section", {
                  key: 0,
                  id: "shop-categories",
                  class: "landing-section",
                  "aria-labelledby": "categories-title"
                }, [
                  createVNode("div", { class: "section-heading" }, [
                    createVNode("h2", { id: "categories-title" }, "بر اساس دسته خرید کنید")
                  ]),
                  createVNode("ul", { class: "category-grid" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(categories.value, (category) => {
                      return openBlock(), createBlock("li", {
                        key: category.id
                      }, [
                        createVNode(unref(Pe), {
                          href: _ctx.route("categories.products.show", { id: category.id, slug: category.slug }),
                          class: "category-card"
                        }, {
                          default: withCtx(() => [
                            createVNode("img", {
                              src: category.thumbnail || category.icon || "/images/default/product.png",
                              alt: "",
                              width: "68",
                              height: "68",
                              loading: "lazy"
                            }, null, 8, ["src"]),
                            createVNode("div", { class: "min-w-0" }, [
                              createVNode("h3", null, toDisplayString(category.name), 1),
                              createVNode("p", null, toDisplayString(unref(number).format(category.productsQuantity)) + " محصول", 1)
                            ]),
                            createVNode(_sfc_main$1, {
                              name: "arrow-left",
                              class: "mr-auto size-4 shrink-0",
                              "aria-hidden": "true"
                            })
                          ]),
                          _: 2
                        }, 1032, ["href"])
                      ]);
                    }), 128))
                  ])
                ])) : createCommentVNode("", true),
                (openBlock(true), createBlock(Fragment, null, renderList(sections.value, (section) => {
                  return openBlock(), createBlock("section", {
                    key: section.id,
                    id: section.id,
                    class: "landing-section",
                    "aria-labelledby": section.id + "-title"
                  }, [
                    createVNode("div", { class: "section-heading" }, [
                      createVNode("h2", {
                        id: section.id + "-title"
                      }, toDisplayString(section.title), 9, ["id"]),
                      section.products ? (openBlock(), createBlock(unref(Pe), {
                        key: 0,
                        href: _ctx.route("products.showAll"),
                        class: "section-link"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" همه محصولات "),
                          createVNode(_sfc_main$1, {
                            name: "arrow-left",
                            class: "size-4",
                            "aria-hidden": "true"
                          })
                        ]),
                        _: 1
                      }, 8, ["href"])) : createCommentVNode("", true)
                    ]),
                    section.products ? (openBlock(), createBlock("ul", {
                      key: 0,
                      class: "product-grid"
                    }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(section.products, (product) => {
                        return openBlock(), createBlock("li", {
                          key: product.id
                        }, [
                          createVNode(LandingProductCard, {
                            product,
                            liked: unref(favorites)[product.id] ?? product.is_liked,
                            "changing-favorite": unref(changingFavorites)[product.id],
                            onToggleFavorite: ($event) => unref(toggleFavorite)(product)
                          }, null, 8, ["product", "liked", "changing-favorite", "onToggleFavorite"])
                        ]);
                      }), 128))
                    ])) : (openBlock(), createBlock(LandingCollections, {
                      key: 1,
                      collections: section.collections
                    }, null, 8, ["collections"]))
                  ], 8, ["id", "aria-labelledby"]);
                }), 128)),
                courses.value.length ? (openBlock(), createBlock("section", {
                  key: 1,
                  class: "landing-section",
                  "aria-labelledby": "latest-courses-title"
                }, [
                  createVNode("div", { class: "section-heading" }, [
                    createVNode("h2", { id: "latest-courses-title" }, "تازه‌ترین آموزش‌ها"),
                    createVNode(unref(Pe), {
                      href: _ctx.route("courses.index"),
                      class: "section-link"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" همهٔ آموزش‌ها "),
                        createVNode(_sfc_main$1, {
                          name: "arrow-left",
                          class: "size-4",
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    }, 8, ["href"])
                  ]),
                  createVNode("ul", { class: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(courses.value, (course) => {
                      return openBlock(), createBlock("li", {
                        key: course.id,
                        class: "min-w-0"
                      }, [
                        createVNode(_sfc_main$2, { course }, null, 8, ["course"])
                      ]);
                    }), 128))
                  ])
                ])) : createCommentVNode("", true),
                brands.value.length ? (openBlock(), createBlock("section", {
                  key: 2,
                  class: "landing-section",
                  "aria-labelledby": "brands-title"
                }, [
                  createVNode("div", { class: "section-heading" }, [
                    createVNode("h2", { id: "brands-title" }, "برندهای منتخب")
                  ]),
                  createVNode("ul", { class: "brand-grid" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(brands.value, (brand) => {
                      return openBlock(), createBlock("li", {
                        key: brand.id
                      }, [
                        createVNode(unref(Pe), {
                          href: _ctx.route("brands.products.show", { id: brand.id, slug: brand.slug }),
                          class: "brand-card"
                        }, {
                          default: withCtx(() => [
                            createVNode("img", {
                              src: brand.thumbnail || brand.icon || "/images/default/logo.png",
                              alt: "",
                              width: "48",
                              height: "48",
                              loading: "lazy"
                            }, null, 8, ["src"]),
                            createVNode("h3", null, toDisplayString(brand.name), 1)
                          ]),
                          _: 2
                        }, 1032, ["href"])
                      ]);
                    }), 128))
                  ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b66968e6"]]);
export {
  Index as default
};
