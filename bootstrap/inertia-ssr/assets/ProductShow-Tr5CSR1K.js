import { computed, ref, watch, mergeProps, withCtx, unref, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderClass } from "vue/server-renderer";
import axios from "axios";
import { a as useAuthStore, P as Pe, c as useToast, e as errorMessage } from "../ssr.js";
import { b as useIntersectionObserver } from "./index-BEVRD4t2.js";
import { C as Carousel, S as Slide } from "./carousel-CRceHnXD.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import IndexLayout from "./IndexLyout-e-F6fpTo.js";
import LandingProductCard from "./LandingProductCard-oB2myEtF.js";
import Comments from "./Comments-Cya9ekAz.js";
import { u as useProductFavorites } from "./useProductFavorites-bB469Xhp.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "@vueuse/shared";
import "./Header-B2Y0ZlVF.js";
import "./DarkLight-D4LHBIHJ.js";
import "./Helper-DTz5p_aX.js";
import "./Favorite-CTF2i9D1.js";
import "./searchResultBox-DOSKBbma.js";
import "./navigation-d6MrSvr1.js";
import "./connect-modal-C2j4Kryx.js";
import "./Footer-B3--rxBc.js";
const _sfc_main = {
  __name: "ProductShow",
  __ssrInlineRender: true,
  props: {
    productData: { type: Object, required: true },
    productTitle: { type: String, required: true },
    productSlug: { type: String, required: true },
    categorySlug: { type: String, required: true },
    variants: { type: Array, required: true }
  },
  setup(__props) {
    const props = __props;
    const auth = useAuthStore();
    const { favorites, changingFavorites, toggleFavorite } = useProductFavorites();
    const number = new Intl.NumberFormat("fa-IR");
    const ratingNumber = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 1 });
    const product = computed(() => props.productData.data);
    const images = computed(() => {
      const gallery = product.value.images.filter((item) => item.image).map((item) => item.image);
      return gallery.length ? gallery : ["/images/default/product.png"];
    });
    const activeImage = ref(0);
    const price = computed(() => product.value.sale_price ?? product.value.price);
    const discounted = computed(() => price.value != null && Number(product.value.price) > Number(price.value));
    const available = computed(() => Number(product.value.quantity) > 0);
    const canBuy = computed(() => available.value && price.value != null);
    const cartBusy = computed(() => Boolean(auth.cartBusy[`add-${product.value.id}`]));
    const addedProduct = ref(null);
    const justAdded = computed(() => auth.isAuthenticated && addedProduct.value === product.value.id);
    const mainButton = ref(null);
    const mainButtonVisible = ref(true);
    useIntersectionObserver(mainButton, ([entry]) => {
      mainButtonVisible.value = entry.intersectionRatio >= 0.75;
    }, { threshold: 0.75, rootMargin: "0px 0px -120px 0px" });
    const related = computed(() => {
      const variantIds = new Set(props.variants.map((variant) => variant.id));
      return product.value.sameProducts.filter((item) => !variantIds.has(item.id));
    });
    const hasDetails = computed(() => Boolean(product.value.description || product.value.equipments.length));
    const score = ref(product.value.rate);
    const ratingBusy = ref(false);
    const selectedScore = ref(null);
    watch(() => props.productData, () => {
      activeImage.value = 0;
      score.value = product.value.rate;
      selectedScore.value = null;
      addedProduct.value = null;
    });
    const categoryUrl = computed(() => route("categories.products.show", {
      id: product.value.category.id,
      slug: props.categorySlug
    }));
    async function addToCart() {
      const id = product.value.id;
      if (await auth.addToCart(id)) addedProduct.value = id;
    }
    async function rate(value) {
      if (ratingBusy.value) return;
      const id = product.value.id;
      ratingBusy.value = true;
      try {
        const { data } = await axios.post(route("product.rate.store"), { id, rate: value });
        if (id === product.value.id) {
          score.value = Number(data.rate);
          selectedScore.value = value;
        }
        useToast().success("امتیاز شما ثبت شد.");
      } catch (error) {
        useToast().error(errorMessage(error));
      } finally {
        ratingBusy.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(IndexLayout, mergeProps({ "purchase-dock": canBuy.value }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<main class="product-page" data-v-6563ce11${_scopeId}><nav class="crumbs" aria-label="مسیر صفحه" data-v-6563ce11${_scopeId}>`);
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
            _push2(ssrRenderComponent(unref(Pe), { href: categoryUrl.value }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(product.value.category.name)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(product.value.category.name), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</nav><div class="product-hero" data-v-6563ce11${_scopeId}><section class="gallery" aria-label="تصاویر محصول" data-v-6563ce11${_scopeId}><div class="gallery-cover" data-v-6563ce11${_scopeId}>`);
            if (images.value.length > 1) {
              _push2(ssrRenderComponent(unref(Carousel), {
                modelValue: activeImage.value,
                "onUpdate:modelValue": ($event) => activeImage.value = $event,
                "items-to-show": 1,
                dir: "rtl",
                "wrap-around": false,
                "mouse-drag": true,
                "touch-drag": true,
                transition: 240
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<!--[-->`);
                    ssrRenderList(images.value, (src, index) => {
                      _push3(ssrRenderComponent(unref(Slide), { key: index }, {
                        default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(`<img class="main-image"${ssrRenderAttr("src", src)}${ssrRenderAttr("alt", __props.productTitle + "، تصویر " + unref(number).format(index + 1))} width="640" height="560"${ssrRenderAttr("loading", index === 0 ? "eager" : "lazy")}${ssrRenderAttr("fetchpriority", index === 0 ? "high" : void 0)} data-v-6563ce11${_scopeId3}>`);
                          } else {
                            return [
                              createVNode("img", {
                                class: "main-image",
                                src,
                                alt: __props.productTitle + "، تصویر " + unref(number).format(index + 1),
                                width: "640",
                                height: "560",
                                loading: index === 0 ? "eager" : "lazy",
                                fetchpriority: index === 0 ? "high" : void 0
                              }, null, 8, ["src", "alt", "loading", "fetchpriority"])
                            ];
                          }
                        }),
                        _: 2
                      }, _parent3, _scopeId2));
                    });
                    _push3(`<!--]-->`);
                  } else {
                    return [
                      (openBlock(true), createBlock(Fragment, null, renderList(images.value, (src, index) => {
                        return openBlock(), createBlock(unref(Slide), { key: index }, {
                          default: withCtx(() => [
                            createVNode("img", {
                              class: "main-image",
                              src,
                              alt: __props.productTitle + "، تصویر " + unref(number).format(index + 1),
                              width: "640",
                              height: "560",
                              loading: index === 0 ? "eager" : "lazy",
                              fetchpriority: index === 0 ? "high" : void 0
                            }, null, 8, ["src", "alt", "loading", "fetchpriority"])
                          ]),
                          _: 2
                        }, 1024);
                      }), 128))
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<img class="main-image"${ssrRenderAttr("src", images.value[0])}${ssrRenderAttr("alt", __props.productTitle)} width="640" height="560" fetchpriority="high" data-v-6563ce11${_scopeId}>`);
            }
            if (discounted.value && canBuy.value && product.value.off_sale > 0) {
              _push2(`<span class="discount" data-v-6563ce11${_scopeId}>${ssrInterpolate(unref(number).format(product.value.off_sale))}٪ تخفیف </span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<button class="favorite" type="button"${ssrIncludeBooleanAttr(unref(changingFavorites)[product.value.id]) ? " disabled" : ""}${ssrRenderAttr("aria-pressed", unref(favorites)[product.value.id] ?? product.value.is_liked)}${ssrRenderAttr("aria-label", unref(favorites)[product.value.id] ?? product.value.is_liked ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها")} data-v-6563ce11${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "like",
              class: "size-5",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`</button></div>`);
            if (images.value.length > 1) {
              _push2(`<div class="thumbnail-list" role="group" aria-label="انتخاب تصویر" data-v-6563ce11${_scopeId}><!--[-->`);
              ssrRenderList(images.value, (src, index) => {
                _push2(`<button class="thumbnail" type="button"${ssrRenderAttr("aria-label", "نمایش تصویر " + unref(number).format(index + 1))}${ssrRenderAttr("aria-pressed", activeImage.value === index)} data-v-6563ce11${_scopeId}><img${ssrRenderAttr("src", src)} alt="" width="58" height="58" loading="lazy" data-v-6563ce11${_scopeId}></button>`);
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</section><section class="purchase" aria-labelledby="product-name" data-v-6563ce11${_scopeId}><div class="product-intro" data-v-6563ce11${_scopeId}><p class="brand" data-v-6563ce11${_scopeId}>${ssrInterpolate(product.value.brand.name)}</p><h1 id="product-name" data-v-6563ce11${_scopeId}>${ssrInterpolate(__props.productTitle)}</h1><div class="product-meta" data-v-6563ce11${_scopeId}><a class="review-link" href="#reviews" data-v-6563ce11${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "star",
              class: "size-4",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            if (score.value > 0) {
              _push2(`<span data-v-6563ce11${_scopeId}>${ssrInterpolate(unref(ratingNumber).format(score.value))} از ۵</span>`);
            } else {
              _push2(`<span data-v-6563ce11${_scopeId}>ثبت امتیاز</span>`);
            }
            _push2(`<span class="review-count" data-v-6563ce11${_scopeId}>(${ssrInterpolate(unref(number).format(product.value.comments.length))} نظر)</span></a>`);
            if (hasDetails.value) {
              _push2(`<a href="#details" data-v-6563ce11${_scopeId}>مشخصات محصول</a>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="purchase-details" data-v-6563ce11${_scopeId}>`);
            if (__props.variants.length > 1) {
              _push2(`<div class="variants" data-v-6563ce11${_scopeId}><h2 data-v-6563ce11${_scopeId}>انتخاب اندازه یا بسته‌بندی</h2><div class="variant-options" data-v-6563ce11${_scopeId}><!--[-->`);
              ssrRenderList(__props.variants, (variant, index) => {
                _push2(ssrRenderComponent(unref(Pe), {
                  key: variant.id,
                  href: _ctx.route("ProductShow", { id: variant.id, slug: __props.productSlug }),
                  "aria-current": variant.id === product.value.id ? "page" : void 0
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(variant.value || "گزینهٔ " + unref(number).format(index + 1))} <small data-v-6563ce11${_scopeId2}>${ssrInterpolate(variant.quantity > 0 ? unref(number).format(variant.quantity) + " عدد" : "ناموجود")}</small>`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(variant.value || "گزینهٔ " + unref(number).format(index + 1)) + " ", 1),
                        createVNode("small", null, toDisplayString(variant.quantity > 0 ? unref(number).format(variant.quantity) + " عدد" : "ناموجود"), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
              });
              _push2(`<!--]--></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="purchase-box" data-v-6563ce11${_scopeId}><div class="purchase-summary" data-v-6563ce11${_scopeId}><span class="${ssrRenderClass([{ "is-unavailable": !available.value }, "stock"])}" data-v-6563ce11${_scopeId}><span aria-hidden="true" data-v-6563ce11${_scopeId}></span>${ssrInterpolate(available.value ? unref(number).format(product.value.quantity) + " عدد موجود" : "ناموجود")}</span>`);
            if (canBuy.value) {
              _push2(`<div class="prices" data-v-6563ce11${_scopeId}>`);
              if (discounted.value) {
                _push2(`<del data-v-6563ce11${_scopeId}>${ssrInterpolate(unref(number).format(product.value.price))} تومان</del>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<strong data-v-6563ce11${_scopeId}>${ssrInterpolate(unref(number).format(price.value))} <small data-v-6563ce11${_scopeId}>تومان</small></strong></div>`);
            } else if (available.value) {
              _push2(`<span class="muted" data-v-6563ce11${_scopeId}>قیمت در دسترس نیست</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            if (canBuy.value) {
              _push2(`<button type="button" class="buy-button"${ssrIncludeBooleanAttr(cartBusy.value) ? " disabled" : ""} data-v-6563ce11${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: cartBusy.value ? "spinner" : "cart",
                class: "size-5",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(cartBusy.value ? "در حال افزودن…" : "افزودن به سبد خرید")}</button>`);
            } else {
              _push2(ssrRenderComponent(unref(Pe), {
                href: categoryUrl.value,
                class: "browse-button"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`مشاهدهٔ محصولات این دسته`);
                  } else {
                    return [
                      createTextVNode("مشاهدهٔ محصولات این دسته")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            }
            _push2(`<div role="status" aria-live="polite" data-v-6563ce11${_scopeId}>`);
            if (justAdded.value) {
              _push2(`<div class="cart-feedback" data-v-6563ce11${_scopeId}><span data-v-6563ce11${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "check",
                class: "size-4",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(` به سبد اضافه شد</span>`);
              _push2(ssrRenderComponent(unref(Pe), {
                href: _ctx.route("cart.show")
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`مشاهدهٔ سبد خرید`);
                  } else {
                    return [
                      createTextVNode("مشاهدهٔ سبد خرید")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="policy-links" data-v-6563ce11${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("terms-conditions") + "#orders-and-delivery"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, {
                    name: "orders",
                    class: "size-5",
                    "aria-hidden": "true"
                  }, null, _parent3, _scopeId2));
                  _push3(` شیوهٔ ارسال `);
                } else {
                  return [
                    createVNode(_sfc_main$1, {
                      name: "orders",
                      class: "size-5",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" شیوهٔ ارسال ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("terms-conditions") + "#returns"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, {
                    name: "garantie",
                    class: "size-5",
                    "aria-hidden": "true"
                  }, null, _parent3, _scopeId2));
                  _push3(` شرایط مرجوعی `);
                } else {
                  return [
                    createVNode(_sfc_main$1, {
                      name: "garantie",
                      class: "size-5",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" شرایط مرجوعی ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div></section></div>`);
            if (hasDetails.value) {
              _push2(`<section id="details" class="detail-section" aria-labelledby="details-title" data-v-6563ce11${_scopeId}><h2 id="details-title" data-v-6563ce11${_scopeId}>دربارهٔ محصول</h2>`);
              if (product.value.description) {
                _push2(`<div class="description" data-v-6563ce11${_scopeId}>${product.value.description ?? ""}</div>`);
              } else {
                _push2(`<!---->`);
              }
              if (product.value.equipments.length) {
                _push2(`<!--[--><h3 data-v-6563ce11${_scopeId}>تجهیزات مرتبط</h3><div class="equipment-list" data-v-6563ce11${_scopeId}><!--[-->`);
                ssrRenderList(product.value.equipments, (item) => {
                  _push2(`<details data-v-6563ce11${_scopeId}><summary data-v-6563ce11${_scopeId}>`);
                  if (item.icon) {
                    _push2(`<img${ssrRenderAttr("src", item.icon)} alt="" width="32" height="32" loading="lazy" data-v-6563ce11${_scopeId}>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(` ${ssrInterpolate(item.name)}</summary>`);
                  if (item.description) {
                    _push2(`<p data-v-6563ce11${_scopeId}>${ssrInterpolate(item.description)}</p>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`</details>`);
                });
                _push2(`<!--]--></div><!--]-->`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</section>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<section id="reviews" class="detail-section" aria-labelledby="reviews-title" data-v-6563ce11${_scopeId}><div class="section-heading" data-v-6563ce11${_scopeId}><h2 id="reviews-title" data-v-6563ce11${_scopeId}>نظر و امتیاز کاربران</h2>`);
            if (score.value > 0) {
              _push2(`<span class="review-link" data-v-6563ce11${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "star",
                class: "size-4",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(ratingNumber).format(score.value))} از ۵ </span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            if (unref(auth).isAuthenticated) {
              _push2(`<div class="rating-control" data-v-6563ce11${_scopeId}><span id="rating-label" data-v-6563ce11${_scopeId}>${ssrInterpolate(selectedScore.value ? "امتیاز شما ثبت شد" : "به این محصول امتیاز بدهید")}</span><div class="rating-stars" role="group" aria-labelledby="rating-label" data-v-6563ce11${_scopeId}><!--[-->`);
              ssrRenderList(5, (value) => {
                _push2(`<button type="button"${ssrRenderAttr("aria-label", unref(number).format(value) + " ستاره")}${ssrRenderAttr("aria-pressed", selectedScore.value === value)}${ssrIncludeBooleanAttr(ratingBusy.value) ? " disabled" : ""} class="${ssrRenderClass({ "selected-star": selectedScore.value >= value })}" data-v-6563ce11${_scopeId}>★</button>`);
              });
              _push2(`<!--]--></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(ssrRenderComponent(Comments, {
              key: product.value.id,
              product_id: product.value.id,
              comments: product.value.comments
            }, null, _parent2, _scopeId));
            _push2(`</section>`);
            if (related.value.length) {
              _push2(`<section class="similar-products" aria-labelledby="similar-title" data-v-6563ce11${_scopeId}><div class="section-heading" data-v-6563ce11${_scopeId}><h2 id="similar-title" data-v-6563ce11${_scopeId}>محصولات پیشنهادی</h2>`);
              _push2(ssrRenderComponent(unref(Pe), { href: categoryUrl.value }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`همهٔ این دسته `);
                    _push3(ssrRenderComponent(_sfc_main$1, {
                      name: "chev-left",
                      class: "size-3",
                      "aria-hidden": "true"
                    }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createTextVNode("همهٔ این دسته "),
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
              _push2(`</div><ul class="related-list" data-v-6563ce11${_scopeId}><!--[-->`);
              ssrRenderList(related.value, (item) => {
                _push2(`<li data-v-6563ce11${_scopeId}>`);
                _push2(ssrRenderComponent(LandingProductCard, {
                  product: item,
                  liked: unref(favorites)[item.id] ?? item.is_liked,
                  "changing-favorite": unref(changingFavorites)[item.id],
                  onToggleFavorite: ($event) => unref(toggleFavorite)(item)
                }, null, _parent2, _scopeId));
                _push2(`</li>`);
              });
              _push2(`<!--]--></ul></section>`);
            } else {
              _push2(`<!---->`);
            }
            if (canBuy.value && !mainButtonVisible.value) {
              _push2(`<div class="purchase-dock" data-v-6563ce11${_scopeId}><div class="dock-price" data-v-6563ce11${_scopeId}><span data-v-6563ce11${_scopeId}>قیمت</span><strong data-v-6563ce11${_scopeId}>${ssrInterpolate(unref(number).format(price.value))} <small data-v-6563ce11${_scopeId}>تومان</small></strong></div>`);
              if (justAdded.value) {
                _push2(ssrRenderComponent(unref(Pe), {
                  href: _ctx.route("cart.show"),
                  class: "buy-button"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(ssrRenderComponent(_sfc_main$1, {
                        name: "check",
                        class: "size-5",
                        "aria-hidden": "true"
                      }, null, _parent3, _scopeId2));
                      _push3(` مشاهدهٔ سبد خرید `);
                    } else {
                      return [
                        createVNode(_sfc_main$1, {
                          name: "check",
                          class: "size-5",
                          "aria-hidden": "true"
                        }),
                        createTextVNode(" مشاهدهٔ سبد خرید ")
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<button type="button" class="buy-button"${ssrIncludeBooleanAttr(cartBusy.value) ? " disabled" : ""} data-v-6563ce11${_scopeId}>`);
                _push2(ssrRenderComponent(_sfc_main$1, {
                  name: cartBusy.value ? "spinner" : "cart",
                  class: "size-5",
                  "aria-hidden": "true"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(cartBusy.value ? "در حال افزودن…" : "افزودن به سبد")}</button>`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</main>`);
          } else {
            return [
              createVNode("main", { class: "product-page" }, [
                createVNode("nav", {
                  class: "crumbs",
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
                  createVNode(unref(Pe), { href: categoryUrl.value }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(product.value.category.name), 1)
                    ]),
                    _: 1
                  }, 8, ["href"])
                ]),
                createVNode("div", { class: "product-hero" }, [
                  createVNode("section", {
                    class: "gallery",
                    "aria-label": "تصاویر محصول"
                  }, [
                    createVNode("div", { class: "gallery-cover" }, [
                      images.value.length > 1 ? (openBlock(), createBlock(unref(Carousel), {
                        key: 0,
                        modelValue: activeImage.value,
                        "onUpdate:modelValue": ($event) => activeImage.value = $event,
                        "items-to-show": 1,
                        dir: "rtl",
                        "wrap-around": false,
                        "mouse-drag": true,
                        "touch-drag": true,
                        transition: 240
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createBlock(Fragment, null, renderList(images.value, (src, index) => {
                            return openBlock(), createBlock(unref(Slide), { key: index }, {
                              default: withCtx(() => [
                                createVNode("img", {
                                  class: "main-image",
                                  src,
                                  alt: __props.productTitle + "، تصویر " + unref(number).format(index + 1),
                                  width: "640",
                                  height: "560",
                                  loading: index === 0 ? "eager" : "lazy",
                                  fetchpriority: index === 0 ? "high" : void 0
                                }, null, 8, ["src", "alt", "loading", "fetchpriority"])
                              ]),
                              _: 2
                            }, 1024);
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue"])) : (openBlock(), createBlock("img", {
                        key: 1,
                        class: "main-image",
                        src: images.value[0],
                        alt: __props.productTitle,
                        width: "640",
                        height: "560",
                        fetchpriority: "high"
                      }, null, 8, ["src", "alt"])),
                      discounted.value && canBuy.value && product.value.off_sale > 0 ? (openBlock(), createBlock("span", {
                        key: 2,
                        class: "discount"
                      }, toDisplayString(unref(number).format(product.value.off_sale)) + "٪ تخفیف ", 1)) : createCommentVNode("", true),
                      createVNode("button", {
                        class: "favorite",
                        type: "button",
                        disabled: unref(changingFavorites)[product.value.id],
                        "aria-pressed": unref(favorites)[product.value.id] ?? product.value.is_liked,
                        "aria-label": unref(favorites)[product.value.id] ?? product.value.is_liked ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها",
                        onClick: ($event) => unref(toggleFavorite)(product.value)
                      }, [
                        createVNode(_sfc_main$1, {
                          name: "like",
                          class: "size-5",
                          "aria-hidden": "true"
                        })
                      ], 8, ["disabled", "aria-pressed", "aria-label", "onClick"])
                    ]),
                    images.value.length > 1 ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "thumbnail-list",
                      role: "group",
                      "aria-label": "انتخاب تصویر"
                    }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(images.value, (src, index) => {
                        return openBlock(), createBlock("button", {
                          key: index,
                          class: "thumbnail",
                          type: "button",
                          "aria-label": "نمایش تصویر " + unref(number).format(index + 1),
                          "aria-pressed": activeImage.value === index,
                          onClick: ($event) => activeImage.value = index
                        }, [
                          createVNode("img", {
                            src,
                            alt: "",
                            width: "58",
                            height: "58",
                            loading: "lazy"
                          }, null, 8, ["src"])
                        ], 8, ["aria-label", "aria-pressed", "onClick"]);
                      }), 128))
                    ])) : createCommentVNode("", true)
                  ]),
                  createVNode("section", {
                    class: "purchase",
                    "aria-labelledby": "product-name"
                  }, [
                    createVNode("div", { class: "product-intro" }, [
                      createVNode("p", { class: "brand" }, toDisplayString(product.value.brand.name), 1),
                      createVNode("h1", { id: "product-name" }, toDisplayString(__props.productTitle), 1),
                      createVNode("div", { class: "product-meta" }, [
                        createVNode("a", {
                          class: "review-link",
                          href: "#reviews"
                        }, [
                          createVNode(_sfc_main$1, {
                            name: "star",
                            class: "size-4",
                            "aria-hidden": "true"
                          }),
                          score.value > 0 ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(unref(ratingNumber).format(score.value)) + " از ۵", 1)) : (openBlock(), createBlock("span", { key: 1 }, "ثبت امتیاز")),
                          createVNode("span", { class: "review-count" }, "(" + toDisplayString(unref(number).format(product.value.comments.length)) + " نظر)", 1)
                        ]),
                        hasDetails.value ? (openBlock(), createBlock("a", {
                          key: 0,
                          href: "#details"
                        }, "مشخصات محصول")) : createCommentVNode("", true)
                      ])
                    ]),
                    createVNode("div", { class: "purchase-details" }, [
                      __props.variants.length > 1 ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "variants"
                      }, [
                        createVNode("h2", null, "انتخاب اندازه یا بسته‌بندی"),
                        createVNode("div", { class: "variant-options" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(__props.variants, (variant, index) => {
                            return openBlock(), createBlock(unref(Pe), {
                              key: variant.id,
                              href: _ctx.route("ProductShow", { id: variant.id, slug: __props.productSlug }),
                              "aria-current": variant.id === product.value.id ? "page" : void 0
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(variant.value || "گزینهٔ " + unref(number).format(index + 1)) + " ", 1),
                                createVNode("small", null, toDisplayString(variant.quantity > 0 ? unref(number).format(variant.quantity) + " عدد" : "ناموجود"), 1)
                              ]),
                              _: 2
                            }, 1032, ["href", "aria-current"]);
                          }), 128))
                        ])
                      ])) : createCommentVNode("", true),
                      createVNode("div", { class: "purchase-box" }, [
                        createVNode("div", { class: "purchase-summary" }, [
                          createVNode("span", {
                            class: ["stock", { "is-unavailable": !available.value }]
                          }, [
                            createVNode("span", { "aria-hidden": "true" }),
                            createTextVNode(toDisplayString(available.value ? unref(number).format(product.value.quantity) + " عدد موجود" : "ناموجود"), 1)
                          ], 2),
                          canBuy.value ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "prices"
                          }, [
                            discounted.value ? (openBlock(), createBlock("del", { key: 0 }, toDisplayString(unref(number).format(product.value.price)) + " تومان", 1)) : createCommentVNode("", true),
                            createVNode("strong", null, [
                              createTextVNode(toDisplayString(unref(number).format(price.value)) + " ", 1),
                              createVNode("small", null, "تومان")
                            ])
                          ])) : available.value ? (openBlock(), createBlock("span", {
                            key: 1,
                            class: "muted"
                          }, "قیمت در دسترس نیست")) : createCommentVNode("", true)
                        ]),
                        canBuy.value ? (openBlock(), createBlock("button", {
                          key: 0,
                          ref_key: "mainButton",
                          ref: mainButton,
                          type: "button",
                          class: "buy-button",
                          disabled: cartBusy.value,
                          onClick: addToCart
                        }, [
                          createVNode(_sfc_main$1, {
                            name: cartBusy.value ? "spinner" : "cart",
                            class: "size-5",
                            "aria-hidden": "true"
                          }, null, 8, ["name"]),
                          createTextVNode(" " + toDisplayString(cartBusy.value ? "در حال افزودن…" : "افزودن به سبد خرید"), 1)
                        ], 8, ["disabled"])) : (openBlock(), createBlock(unref(Pe), {
                          key: 1,
                          href: categoryUrl.value,
                          class: "browse-button"
                        }, {
                          default: withCtx(() => [
                            createTextVNode("مشاهدهٔ محصولات این دسته")
                          ]),
                          _: 1
                        }, 8, ["href"])),
                        createVNode("div", {
                          role: "status",
                          "aria-live": "polite"
                        }, [
                          justAdded.value ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "cart-feedback"
                          }, [
                            createVNode("span", null, [
                              createVNode(_sfc_main$1, {
                                name: "check",
                                class: "size-4",
                                "aria-hidden": "true"
                              }),
                              createTextVNode(" به سبد اضافه شد")
                            ]),
                            createVNode(unref(Pe), {
                              href: _ctx.route("cart.show")
                            }, {
                              default: withCtx(() => [
                                createTextVNode("مشاهدهٔ سبد خرید")
                              ]),
                              _: 1
                            }, 8, ["href"])
                          ])) : createCommentVNode("", true)
                        ])
                      ]),
                      createVNode("div", { class: "policy-links" }, [
                        createVNode(unref(Pe), {
                          href: _ctx.route("terms-conditions") + "#orders-and-delivery"
                        }, {
                          default: withCtx(() => [
                            createVNode(_sfc_main$1, {
                              name: "orders",
                              class: "size-5",
                              "aria-hidden": "true"
                            }),
                            createTextVNode(" شیوهٔ ارسال ")
                          ]),
                          _: 1
                        }, 8, ["href"]),
                        createVNode(unref(Pe), {
                          href: _ctx.route("terms-conditions") + "#returns"
                        }, {
                          default: withCtx(() => [
                            createVNode(_sfc_main$1, {
                              name: "garantie",
                              class: "size-5",
                              "aria-hidden": "true"
                            }),
                            createTextVNode(" شرایط مرجوعی ")
                          ]),
                          _: 1
                        }, 8, ["href"])
                      ])
                    ])
                  ])
                ]),
                hasDetails.value ? (openBlock(), createBlock("section", {
                  key: 0,
                  id: "details",
                  class: "detail-section",
                  "aria-labelledby": "details-title"
                }, [
                  createVNode("h2", { id: "details-title" }, "دربارهٔ محصول"),
                  product.value.description ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "description",
                    innerHTML: product.value.description
                  }, null, 8, ["innerHTML"])) : createCommentVNode("", true),
                  product.value.equipments.length ? (openBlock(), createBlock(Fragment, { key: 1 }, [
                    createVNode("h3", null, "تجهیزات مرتبط"),
                    createVNode("div", { class: "equipment-list" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(product.value.equipments, (item) => {
                        return openBlock(), createBlock("details", {
                          key: item.id
                        }, [
                          createVNode("summary", null, [
                            item.icon ? (openBlock(), createBlock("img", {
                              key: 0,
                              src: item.icon,
                              alt: "",
                              width: "32",
                              height: "32",
                              loading: "lazy"
                            }, null, 8, ["src"])) : createCommentVNode("", true),
                            createTextVNode(" " + toDisplayString(item.name), 1)
                          ]),
                          item.description ? (openBlock(), createBlock("p", { key: 0 }, toDisplayString(item.description), 1)) : createCommentVNode("", true)
                        ]);
                      }), 128))
                    ])
                  ], 64)) : createCommentVNode("", true)
                ])) : createCommentVNode("", true),
                createVNode("section", {
                  id: "reviews",
                  class: "detail-section",
                  "aria-labelledby": "reviews-title"
                }, [
                  createVNode("div", { class: "section-heading" }, [
                    createVNode("h2", { id: "reviews-title" }, "نظر و امتیاز کاربران"),
                    score.value > 0 ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: "review-link"
                    }, [
                      createVNode(_sfc_main$1, {
                        name: "star",
                        class: "size-4",
                        "aria-hidden": "true"
                      }),
                      createTextVNode(" " + toDisplayString(unref(ratingNumber).format(score.value)) + " از ۵ ", 1)
                    ])) : createCommentVNode("", true)
                  ]),
                  unref(auth).isAuthenticated ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "rating-control"
                  }, [
                    createVNode("span", { id: "rating-label" }, toDisplayString(selectedScore.value ? "امتیاز شما ثبت شد" : "به این محصول امتیاز بدهید"), 1),
                    createVNode("div", {
                      class: "rating-stars",
                      role: "group",
                      "aria-labelledby": "rating-label"
                    }, [
                      (openBlock(), createBlock(Fragment, null, renderList(5, (value) => {
                        return createVNode("button", {
                          key: value,
                          type: "button",
                          "aria-label": unref(number).format(value) + " ستاره",
                          "aria-pressed": selectedScore.value === value,
                          disabled: ratingBusy.value,
                          class: { "selected-star": selectedScore.value >= value },
                          onClick: ($event) => rate(value)
                        }, "★", 10, ["aria-label", "aria-pressed", "disabled", "onClick"]);
                      }), 64))
                    ])
                  ])) : createCommentVNode("", true),
                  (openBlock(), createBlock(Comments, {
                    key: product.value.id,
                    product_id: product.value.id,
                    comments: product.value.comments
                  }, null, 8, ["product_id", "comments"]))
                ]),
                related.value.length ? (openBlock(), createBlock("section", {
                  key: 1,
                  class: "similar-products",
                  "aria-labelledby": "similar-title"
                }, [
                  createVNode("div", { class: "section-heading" }, [
                    createVNode("h2", { id: "similar-title" }, "محصولات پیشنهادی"),
                    createVNode(unref(Pe), { href: categoryUrl.value }, {
                      default: withCtx(() => [
                        createTextVNode("همهٔ این دسته "),
                        createVNode(_sfc_main$1, {
                          name: "chev-left",
                          class: "size-3",
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    }, 8, ["href"])
                  ]),
                  createVNode("ul", { class: "related-list" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(related.value, (item) => {
                      return openBlock(), createBlock("li", {
                        key: item.id
                      }, [
                        createVNode(LandingProductCard, {
                          product: item,
                          liked: unref(favorites)[item.id] ?? item.is_liked,
                          "changing-favorite": unref(changingFavorites)[item.id],
                          onToggleFavorite: ($event) => unref(toggleFavorite)(item)
                        }, null, 8, ["product", "liked", "changing-favorite", "onToggleFavorite"])
                      ]);
                    }), 128))
                  ])
                ])) : createCommentVNode("", true),
                canBuy.value && !mainButtonVisible.value ? (openBlock(), createBlock("div", {
                  key: 2,
                  class: "purchase-dock"
                }, [
                  createVNode("div", { class: "dock-price" }, [
                    createVNode("span", null, "قیمت"),
                    createVNode("strong", null, [
                      createTextVNode(toDisplayString(unref(number).format(price.value)) + " ", 1),
                      createVNode("small", null, "تومان")
                    ])
                  ]),
                  justAdded.value ? (openBlock(), createBlock(unref(Pe), {
                    key: 0,
                    href: _ctx.route("cart.show"),
                    class: "buy-button"
                  }, {
                    default: withCtx(() => [
                      createVNode(_sfc_main$1, {
                        name: "check",
                        class: "size-5",
                        "aria-hidden": "true"
                      }),
                      createTextVNode(" مشاهدهٔ سبد خرید ")
                    ]),
                    _: 1
                  }, 8, ["href"])) : (openBlock(), createBlock("button", {
                    key: 1,
                    type: "button",
                    class: "buy-button",
                    disabled: cartBusy.value,
                    onClick: addToCart
                  }, [
                    createVNode(_sfc_main$1, {
                      name: cartBusy.value ? "spinner" : "cart",
                      class: "size-5",
                      "aria-hidden": "true"
                    }, null, 8, ["name"]),
                    createTextVNode(" " + toDisplayString(cartBusy.value ? "در حال افزودن…" : "افزودن به سبد"), 1)
                  ], 8, ["disabled"]))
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/ProductShow.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ProductShow = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-6563ce11"]]);
export {
  ProductShow as default
};
