import { computed, unref, withCtx, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderList } from "vue/server-renderer";
import { n as ne, d as de, P as Pe } from "../ssr.js";
import IndexLayout from "./IndexLyout-e-F6fpTo.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import { c as connectUsModalVisibility } from "./Helper-DTz5p_aX.js";
import { s as socialLinks, m as mapSearchUrl } from "./Footer-B3--rxBc.js";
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
import "./navigation-d6MrSvr1.js";
import "./connect-modal-C2j4Kryx.js";
import "./Favorite-CTF2i9D1.js";
import "./LandingProductCard-oB2myEtF.js";
import "./useProductFavorites-bB469Xhp.js";
const _sfc_main = {
  __name: "About-Us",
  __ssrInlineRender: true,
  props: {
    info: { type: Object, default: null },
    storeName: { type: String, required: true }
  },
  setup(__props) {
    const props = __props;
    const page = ne();
    const settings = computed(() => {
      var _a, _b;
      return ((_b = (_a = page.props.site) == null ? void 0 : _a.settings) == null ? void 0 : _b.data) ?? {};
    });
    const story = computed(() => {
      var _a, _b, _c;
      const description = (_b = (_a = props.info) == null ? void 0 : _a.description) == null ? void 0 : _b.trim();
      return description && !description.startsWith("لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ") ? description : ((_c = settings.value.about) == null ? void 0 : _c.trim()) || "";
    });
    const socials = computed(() => socialLinks(settings.value));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(de), { title: "درباره ما" }, null, _parent));
      _push(ssrRenderComponent(IndexLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
          if (_push2) {
            _push2(`<main class="about-page" aria-labelledby="about-title" data-v-e3d3798c${_scopeId}><nav class="about-breadcrumb" aria-label="مسیر صفحه" data-v-e3d3798c${_scopeId}><ol data-v-e3d3798c${_scopeId}><li data-v-e3d3798c${_scopeId}>`);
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
            _push2(`</li><li data-v-e3d3798c${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "chev-left",
              class: "size-3",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<span aria-current="page" data-v-e3d3798c${_scopeId}>درباره ما</span></li></ol></nav><header class="about-hero" data-v-e3d3798c${_scopeId}><div class="about-hero-copy" data-v-e3d3798c${_scopeId}><p class="about-kicker" data-v-e3d3798c${_scopeId}>فروشگاه محصولات کشاورزی</p><h1 id="about-title" data-v-e3d3798c${_scopeId}>دربارهٔ ${ssrInterpolate(__props.storeName)}</h1><div class="about-hero-actions" data-v-e3d3798c${_scopeId}><a href="#about-contact" class="about-primary" data-v-e3d3798c${_scopeId}> ارتباط با فروشگاه `);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "chev-left",
              class: "size-4 -rotate-90",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`</a>`);
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("products.showAll"),
              class: "about-secondary"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` مشاهدهٔ محصولات `);
                  _push3(ssrRenderComponent(_sfc_main$1, {
                    name: "arrow-left",
                    class: "size-4",
                    "aria-hidden": "true"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createTextVNode(" مشاهدهٔ محصولات "),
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
            _push2(`</div></div><figure class="about-hero-photo" data-v-e3d3798c${_scopeId}><img${ssrRenderAttr("src", ((_a = __props.info) == null ? void 0 : _a.store_image) || "/images/farm.jpg")}${ssrRenderAttr("alt", ((_b = __props.info) == null ? void 0 : _b.store_image) ? "نمای فروشگاه " + __props.storeName : "")} width="600" height="650" fetchpriority="high" data-v-e3d3798c${_scopeId}></figure></header>`);
            if (story.value || ((_c = __props.info) == null ? void 0 : _c.owner_name) || ((_d = __props.info) == null ? void 0 : _d.owner_image)) {
              _push2(`<div class="about-intro" data-v-e3d3798c${_scopeId}>`);
              if (story.value) {
                _push2(`<section class="about-story" aria-labelledby="about-story-title" data-v-e3d3798c${_scopeId}><h2 id="about-story-title" data-v-e3d3798c${_scopeId}>معرفی فروشگاه</h2><p data-v-e3d3798c${_scopeId}>${ssrInterpolate(story.value)}</p></section>`);
              } else {
                _push2(`<!---->`);
              }
              if (((_e = __props.info) == null ? void 0 : _e.owner_name) || ((_f = __props.info) == null ? void 0 : _f.owner_image)) {
                _push2(`<figure class="about-owner" data-v-e3d3798c${_scopeId}>`);
                if (__props.info.owner_image) {
                  _push2(`<img${ssrRenderAttr("src", __props.info.owner_image)} width="640" height="640" alt="" loading="lazy" data-v-e3d3798c${_scopeId}>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`<figcaption data-v-e3d3798c${_scopeId}><span data-v-e3d3798c${_scopeId}>مدیریت فروشگاه</span>`);
                if (__props.info.owner_name) {
                  _push2(`<strong data-v-e3d3798c${_scopeId}>${ssrInterpolate(__props.info.owner_name)}</strong>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</figcaption></figure>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<section id="about-contact" class="about-contact" aria-labelledby="about-contact-title" data-v-e3d3798c${_scopeId}><div class="about-contact-copy" data-v-e3d3798c${_scopeId}><h2 id="about-contact-title" data-v-e3d3798c${_scopeId}>تماس با ما</h2>`);
            if (settings.value.phone || settings.value.email) {
              _push2(`<ul class="about-contact-links" data-v-e3d3798c${_scopeId}>`);
              if (settings.value.phone) {
                _push2(`<li data-v-e3d3798c${_scopeId}><a${ssrRenderAttr("href", "tel:" + settings.value.phone)} data-v-e3d3798c${_scopeId}>`);
                _push2(ssrRenderComponent(_sfc_main$1, {
                  name: "tell",
                  class: "size-5 shrink-0",
                  "aria-hidden": "true"
                }, null, _parent2, _scopeId));
                _push2(`<bdi dir="ltr" data-v-e3d3798c${_scopeId}>${ssrInterpolate(settings.value.phone)}</bdi></a></li>`);
              } else {
                _push2(`<!---->`);
              }
              if (settings.value.email) {
                _push2(`<li data-v-e3d3798c${_scopeId}><a${ssrRenderAttr("href", "mailto:" + settings.value.email)} data-v-e3d3798c${_scopeId}>`);
                _push2(ssrRenderComponent(_sfc_main$1, {
                  name: "mail",
                  class: "size-5 shrink-0",
                  "aria-hidden": "true"
                }, null, _parent2, _scopeId));
                _push2(`<bdi dir="ltr" data-v-e3d3798c${_scopeId}>${ssrInterpolate(settings.value.email)}</bdi></a></li>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</ul>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="about-contact-actions" data-v-e3d3798c${_scopeId}><button type="button" class="about-message" data-v-e3d3798c${_scopeId}>ارسال پیام</button>`);
            if (socials.value.length) {
              _push2(`<div class="about-socials" aria-label="شبکه‌های اجتماعی" data-v-e3d3798c${_scopeId}><!--[-->`);
              ssrRenderList(socials.value, (social) => {
                _push2(`<a${ssrRenderAttr("href", social.href)}${ssrRenderAttr("aria-label", social.name)} data-v-e3d3798c${_scopeId}>`);
                _push2(ssrRenderComponent(_sfc_main$1, {
                  name: social.icon,
                  class: "size-5",
                  "aria-hidden": "true"
                }, null, _parent2, _scopeId));
                _push2(`</a>`);
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
            if (settings.value.address) {
              _push2(`<div class="about-address" data-v-e3d3798c${_scopeId}><div class="address-icon" data-v-e3d3798c${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "location",
                class: "size-6",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(`</div><h3 data-v-e3d3798c${_scopeId}>نشانی فروشگاه</h3><address data-v-e3d3798c${_scopeId}>${ssrInterpolate(settings.value.address)}</address><a${ssrRenderAttr("href", unref(mapSearchUrl)(settings.value.address))} target="_blank" rel="noopener noreferrer" data-v-e3d3798c${_scopeId}> مشاهده روی نقشه `);
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "arrow-left",
                class: "size-4",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(`</a></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</section></main>`);
          } else {
            return [
              createVNode("main", {
                class: "about-page",
                "aria-labelledby": "about-title"
              }, [
                createVNode("nav", {
                  class: "about-breadcrumb",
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
                      createVNode("span", { "aria-current": "page" }, "درباره ما")
                    ])
                  ])
                ]),
                createVNode("header", { class: "about-hero" }, [
                  createVNode("div", { class: "about-hero-copy" }, [
                    createVNode("p", { class: "about-kicker" }, "فروشگاه محصولات کشاورزی"),
                    createVNode("h1", { id: "about-title" }, "دربارهٔ " + toDisplayString(__props.storeName), 1),
                    createVNode("div", { class: "about-hero-actions" }, [
                      createVNode("a", {
                        href: "#about-contact",
                        class: "about-primary"
                      }, [
                        createTextVNode(" ارتباط با فروشگاه "),
                        createVNode(_sfc_main$1, {
                          name: "chev-left",
                          class: "size-4 -rotate-90",
                          "aria-hidden": "true"
                        })
                      ]),
                      createVNode(unref(Pe), {
                        href: _ctx.route("products.showAll"),
                        class: "about-secondary"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" مشاهدهٔ محصولات "),
                          createVNode(_sfc_main$1, {
                            name: "arrow-left",
                            class: "size-4",
                            "aria-hidden": "true"
                          })
                        ]),
                        _: 1
                      }, 8, ["href"])
                    ])
                  ]),
                  createVNode("figure", { class: "about-hero-photo" }, [
                    createVNode("img", {
                      src: ((_g = __props.info) == null ? void 0 : _g.store_image) || "/images/farm.jpg",
                      alt: ((_h = __props.info) == null ? void 0 : _h.store_image) ? "نمای فروشگاه " + __props.storeName : "",
                      width: "600",
                      height: "650",
                      fetchpriority: "high"
                    }, null, 8, ["src", "alt"])
                  ])
                ]),
                story.value || ((_i = __props.info) == null ? void 0 : _i.owner_name) || ((_j = __props.info) == null ? void 0 : _j.owner_image) ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "about-intro"
                }, [
                  story.value ? (openBlock(), createBlock("section", {
                    key: 0,
                    class: "about-story",
                    "aria-labelledby": "about-story-title"
                  }, [
                    createVNode("h2", { id: "about-story-title" }, "معرفی فروشگاه"),
                    createVNode("p", null, toDisplayString(story.value), 1)
                  ])) : createCommentVNode("", true),
                  ((_k = __props.info) == null ? void 0 : _k.owner_name) || ((_l = __props.info) == null ? void 0 : _l.owner_image) ? (openBlock(), createBlock("figure", {
                    key: 1,
                    class: "about-owner"
                  }, [
                    __props.info.owner_image ? (openBlock(), createBlock("img", {
                      key: 0,
                      src: __props.info.owner_image,
                      width: "640",
                      height: "640",
                      alt: "",
                      loading: "lazy"
                    }, null, 8, ["src"])) : createCommentVNode("", true),
                    createVNode("figcaption", null, [
                      createVNode("span", null, "مدیریت فروشگاه"),
                      __props.info.owner_name ? (openBlock(), createBlock("strong", { key: 0 }, toDisplayString(__props.info.owner_name), 1)) : createCommentVNode("", true)
                    ])
                  ])) : createCommentVNode("", true)
                ])) : createCommentVNode("", true),
                createVNode("section", {
                  id: "about-contact",
                  class: "about-contact",
                  "aria-labelledby": "about-contact-title"
                }, [
                  createVNode("div", { class: "about-contact-copy" }, [
                    createVNode("h2", { id: "about-contact-title" }, "تماس با ما"),
                    settings.value.phone || settings.value.email ? (openBlock(), createBlock("ul", {
                      key: 0,
                      class: "about-contact-links"
                    }, [
                      settings.value.phone ? (openBlock(), createBlock("li", { key: 0 }, [
                        createVNode("a", {
                          href: "tel:" + settings.value.phone
                        }, [
                          createVNode(_sfc_main$1, {
                            name: "tell",
                            class: "size-5 shrink-0",
                            "aria-hidden": "true"
                          }),
                          createVNode("bdi", { dir: "ltr" }, toDisplayString(settings.value.phone), 1)
                        ], 8, ["href"])
                      ])) : createCommentVNode("", true),
                      settings.value.email ? (openBlock(), createBlock("li", { key: 1 }, [
                        createVNode("a", {
                          href: "mailto:" + settings.value.email
                        }, [
                          createVNode(_sfc_main$1, {
                            name: "mail",
                            class: "size-5 shrink-0",
                            "aria-hidden": "true"
                          }),
                          createVNode("bdi", { dir: "ltr" }, toDisplayString(settings.value.email), 1)
                        ], 8, ["href"])
                      ])) : createCommentVNode("", true)
                    ])) : createCommentVNode("", true),
                    createVNode("div", { class: "about-contact-actions" }, [
                      createVNode("button", {
                        type: "button",
                        class: "about-message",
                        onClick: ($event) => connectUsModalVisibility.value = true
                      }, "ارسال پیام", 8, ["onClick"]),
                      socials.value.length ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "about-socials",
                        "aria-label": "شبکه‌های اجتماعی"
                      }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(socials.value, (social) => {
                          return openBlock(), createBlock("a", {
                            key: social.icon,
                            href: social.href,
                            "aria-label": social.name
                          }, [
                            createVNode(_sfc_main$1, {
                              name: social.icon,
                              class: "size-5",
                              "aria-hidden": "true"
                            }, null, 8, ["name"])
                          ], 8, ["href", "aria-label"]);
                        }), 128))
                      ])) : createCommentVNode("", true)
                    ])
                  ]),
                  settings.value.address ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "about-address"
                  }, [
                    createVNode("div", { class: "address-icon" }, [
                      createVNode(_sfc_main$1, {
                        name: "location",
                        class: "size-6",
                        "aria-hidden": "true"
                      })
                    ]),
                    createVNode("h3", null, "نشانی فروشگاه"),
                    createVNode("address", null, toDisplayString(settings.value.address), 1),
                    createVNode("a", {
                      href: unref(mapSearchUrl)(settings.value.address),
                      target: "_blank",
                      rel: "noopener noreferrer"
                    }, [
                      createTextVNode(" مشاهده روی نقشه "),
                      createVNode(_sfc_main$1, {
                        name: "arrow-left",
                        class: "size-4",
                        "aria-hidden": "true"
                      })
                    ], 8, ["href"])
                  ])) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/About-Us.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const AboutUs = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-e3d3798c"]]);
export {
  AboutUs as default
};
