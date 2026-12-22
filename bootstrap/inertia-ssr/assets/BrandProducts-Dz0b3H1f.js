import { computed, withCtx, unref, createTextVNode, createVNode, openBlock, createBlock, toDisplayString, Fragment, renderList, createCommentVNode, useSSRContext } from "vue";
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
  __name: "BrandProducts",
  __ssrInlineRender: true,
  props: {
    brand: { type: Object, required: true },
    counts: { type: Object, required: true },
    otherBrands: { type: Object, required: true },
    products: { type: Object, required: true },
    filter: { type: String, required: true },
    sort: { type: String, required: true }
  },
  setup(__props) {
    const props = __props;
    const currentBrand = computed(() => props.brand.data);
    const brandUrl = (brand) => route("brands.products.show", { id: brand.id, slug: brand.slug });
    const catalogUrl = computed(() => brandUrl(currentBrand.value));
    const number = new Intl.NumberFormat("fa-IR");
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(IndexLayout, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<main class="brand-page" aria-labelledby="brand-title" data-v-0d86f256${_scopeId}><nav class="brand-breadcrumb" aria-label="مسیر صفحه" data-v-0d86f256${_scopeId}><ol data-v-0d86f256${_scopeId}><li data-v-0d86f256${_scopeId}>`);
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
            _push2(`</li><li data-v-0d86f256${_scopeId}>`);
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
            _push2(`</li><li data-v-0d86f256${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "chev-left",
              class: "size-3",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<span aria-current="page" data-v-0d86f256${_scopeId}>${ssrInterpolate(currentBrand.value.name)}</span></li></ol></nav><header class="brand-showcase" data-v-0d86f256${_scopeId}><div class="brand-showcase-copy" data-v-0d86f256${_scopeId}><div class="brand-identity" data-v-0d86f256${_scopeId}><div class="brand-mark" data-v-0d86f256${_scopeId}>`);
            if (currentBrand.value.icon) {
              _push2(`<img${ssrRenderAttr("src", currentBrand.value.icon)} alt="" width="68" height="68" data-v-0d86f256${_scopeId}>`);
            } else {
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "brands",
                class: "size-8",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
            }
            _push2(`</div><p data-v-0d86f256${_scopeId}>ویترین برند</p></div><h1 id="brand-title" data-v-0d86f256${_scopeId}>${ssrInterpolate(currentBrand.value.name)}</h1><a class="brand-primary" href="#brand-products" data-v-0d86f256${_scopeId}> مشاهدهٔ محصولات `);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "chev-left",
              class: "size-4 -rotate-90",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`</a></div><div class="brand-cover" data-v-0d86f256${_scopeId}><picture data-v-0d86f256${_scopeId}><source srcset="/images/farmer-tractor-farm.webp" type="image/webp" data-v-0d86f256${_scopeId}><img src="/images/farmer-tractor-farm.jpg" alt="" width="1920" height="1371" fetchpriority="high" data-v-0d86f256${_scopeId}></picture></div></header><dl class="brand-metrics" aria-label="آمار محصولات برند" data-v-0d86f256${_scopeId}><div data-v-0d86f256${_scopeId}><dt data-v-0d86f256${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "products",
              class: "metric-icon size-5",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(` محصولات برند</dt><dd data-v-0d86f256${_scopeId}>${ssrInterpolate(unref(number).format(__props.counts.products))}</dd></div><div data-v-0d86f256${_scopeId}><dt data-v-0d86f256${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "tick",
              class: "metric-icon size-5",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(` تنوع موجود</dt><dd data-v-0d86f256${_scopeId}>${ssrInterpolate(unref(number).format(__props.counts.available))}</dd></div><div data-v-0d86f256${_scopeId}><dt data-v-0d86f256${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "card",
              class: "metric-icon size-5",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(` تنوع تخفیف‌دار</dt><dd data-v-0d86f256${_scopeId}>${ssrInterpolate(unref(number).format(__props.counts.discounted))}</dd></div></dl>`);
            _push2(ssrRenderComponent(CatalogProductList, {
              id: "brand-products",
              class: "brand-catalog",
              url: catalogUrl.value,
              heading: "محصولات " + currentBrand.value.name,
              "empty-title": "این برند فعلاً محصولی ندارد",
              products: __props.products,
              filter: __props.filter,
              sort: __props.sort
            }, null, _parent2, _scopeId));
            if (__props.otherBrands.data.length) {
              _push2(`<section class="brand-discovery" aria-labelledby="other-brands-title" data-v-0d86f256${_scopeId}><h2 id="other-brands-title" data-v-0d86f256${_scopeId}>برندهای دیگر</h2><ul data-v-0d86f256${_scopeId}><!--[-->`);
              ssrRenderList(__props.otherBrands.data, (item) => {
                _push2(`<li data-v-0d86f256${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Pe), {
                  href: brandUrl(item),
                  class: "brand-link"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<span class="brand-link-icon" data-v-0d86f256${_scopeId2}>`);
                      if (item.icon) {
                        _push3(`<img${ssrRenderAttr("src", item.icon)} alt="" width="48" height="48" loading="lazy" data-v-0d86f256${_scopeId2}>`);
                      } else {
                        _push3(ssrRenderComponent(_sfc_main$1, {
                          name: "brands",
                          class: "size-6",
                          "aria-hidden": "true"
                        }, null, _parent3, _scopeId2));
                      }
                      _push3(`</span><span data-v-0d86f256${_scopeId2}>${ssrInterpolate(item.name)}</span>`);
                      _push3(ssrRenderComponent(_sfc_main$1, {
                        name: "arrow-left",
                        class: "mr-auto size-4 shrink-0",
                        "aria-hidden": "true"
                      }, null, _parent3, _scopeId2));
                    } else {
                      return [
                        createVNode("span", { class: "brand-link-icon" }, [
                          item.icon ? (openBlock(), createBlock("img", {
                            key: 0,
                            src: item.icon,
                            alt: "",
                            width: "48",
                            height: "48",
                            loading: "lazy"
                          }, null, 8, ["src"])) : (openBlock(), createBlock(_sfc_main$1, {
                            key: 1,
                            name: "brands",
                            class: "size-6",
                            "aria-hidden": "true"
                          }))
                        ]),
                        createVNode("span", null, toDisplayString(item.name), 1),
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
            _push2(`</main>`);
          } else {
            return [
              createVNode("main", {
                class: "brand-page",
                "aria-labelledby": "brand-title"
              }, [
                createVNode("nav", {
                  class: "brand-breadcrumb",
                  "aria-label": "مسیر صفحه"
                }, [
                  createVNode("ol", null, [
                    createVNode("li", null, [
                      createVNode(unref(Pe), {
                        href: _ctx.route("index")
                      }, {
                        default: withCtx(() => [
                          createTextVNode("خانه")
                        ]),
                        _: 1
                      }, 8, ["href"])
                    ]),
                    createVNode("li", null, [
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
                    createVNode("li", null, [
                      createVNode(_sfc_main$1, {
                        name: "chev-left",
                        class: "size-3",
                        "aria-hidden": "true"
                      }),
                      createVNode("span", { "aria-current": "page" }, toDisplayString(currentBrand.value.name), 1)
                    ])
                  ])
                ]),
                createVNode("header", { class: "brand-showcase" }, [
                  createVNode("div", { class: "brand-showcase-copy" }, [
                    createVNode("div", { class: "brand-identity" }, [
                      createVNode("div", { class: "brand-mark" }, [
                        currentBrand.value.icon ? (openBlock(), createBlock("img", {
                          key: 0,
                          src: currentBrand.value.icon,
                          alt: "",
                          width: "68",
                          height: "68"
                        }, null, 8, ["src"])) : (openBlock(), createBlock(_sfc_main$1, {
                          key: 1,
                          name: "brands",
                          class: "size-8",
                          "aria-hidden": "true"
                        }))
                      ]),
                      createVNode("p", null, "ویترین برند")
                    ]),
                    createVNode("h1", { id: "brand-title" }, toDisplayString(currentBrand.value.name), 1),
                    createVNode("a", {
                      class: "brand-primary",
                      href: "#brand-products"
                    }, [
                      createTextVNode(" مشاهدهٔ محصولات "),
                      createVNode(_sfc_main$1, {
                        name: "chev-left",
                        class: "size-4 -rotate-90",
                        "aria-hidden": "true"
                      })
                    ])
                  ]),
                  createVNode("div", { class: "brand-cover" }, [
                    createVNode("picture", null, [
                      createVNode("source", {
                        srcset: "/images/farmer-tractor-farm.webp",
                        type: "image/webp"
                      }),
                      createVNode("img", {
                        src: "/images/farmer-tractor-farm.jpg",
                        alt: "",
                        width: "1920",
                        height: "1371",
                        fetchpriority: "high"
                      })
                    ])
                  ])
                ]),
                createVNode("dl", {
                  class: "brand-metrics",
                  "aria-label": "آمار محصولات برند"
                }, [
                  createVNode("div", null, [
                    createVNode("dt", null, [
                      createVNode(_sfc_main$1, {
                        name: "products",
                        class: "metric-icon size-5",
                        "aria-hidden": "true"
                      }),
                      createTextVNode(" محصولات برند")
                    ]),
                    createVNode("dd", null, toDisplayString(unref(number).format(__props.counts.products)), 1)
                  ]),
                  createVNode("div", null, [
                    createVNode("dt", null, [
                      createVNode(_sfc_main$1, {
                        name: "tick",
                        class: "metric-icon size-5",
                        "aria-hidden": "true"
                      }),
                      createTextVNode(" تنوع موجود")
                    ]),
                    createVNode("dd", null, toDisplayString(unref(number).format(__props.counts.available)), 1)
                  ]),
                  createVNode("div", null, [
                    createVNode("dt", null, [
                      createVNode(_sfc_main$1, {
                        name: "card",
                        class: "metric-icon size-5",
                        "aria-hidden": "true"
                      }),
                      createTextVNode(" تنوع تخفیف‌دار")
                    ]),
                    createVNode("dd", null, toDisplayString(unref(number).format(__props.counts.discounted)), 1)
                  ])
                ]),
                createVNode(CatalogProductList, {
                  id: "brand-products",
                  class: "brand-catalog",
                  url: catalogUrl.value,
                  heading: "محصولات " + currentBrand.value.name,
                  "empty-title": "این برند فعلاً محصولی ندارد",
                  products: __props.products,
                  filter: __props.filter,
                  sort: __props.sort
                }, null, 8, ["url", "heading", "products", "filter", "sort"]),
                __props.otherBrands.data.length ? (openBlock(), createBlock("section", {
                  key: 0,
                  class: "brand-discovery",
                  "aria-labelledby": "other-brands-title"
                }, [
                  createVNode("h2", { id: "other-brands-title" }, "برندهای دیگر"),
                  createVNode("ul", null, [
                    (openBlock(true), createBlock(Fragment, null, renderList(__props.otherBrands.data, (item) => {
                      return openBlock(), createBlock("li", {
                        key: item.id
                      }, [
                        createVNode(unref(Pe), {
                          href: brandUrl(item),
                          class: "brand-link"
                        }, {
                          default: withCtx(() => [
                            createVNode("span", { class: "brand-link-icon" }, [
                              item.icon ? (openBlock(), createBlock("img", {
                                key: 0,
                                src: item.icon,
                                alt: "",
                                width: "48",
                                height: "48",
                                loading: "lazy"
                              }, null, 8, ["src"])) : (openBlock(), createBlock(_sfc_main$1, {
                                key: 1,
                                name: "brands",
                                class: "size-6",
                                "aria-hidden": "true"
                              }))
                            ]),
                            createVNode("span", null, toDisplayString(item.name), 1),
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/BrandProducts.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const BrandProducts = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-0d86f256"]]);
export {
  BrandProducts as default
};
