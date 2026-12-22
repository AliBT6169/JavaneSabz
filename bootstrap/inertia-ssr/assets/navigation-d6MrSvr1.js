import { ref, computed, watch, onBeforeUnmount, unref, withCtx, openBlock, createBlock, createCommentVNode, createTextVNode, toDisplayString, createVNode, useSSRContext } from "vue";
import { ssrRenderList, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderAttr } from "vue/server-renderer";
import { n as ne, P as Pe } from "../ssr.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import ConnectModal from "./connect-modal-C2j4Kryx.js";
import { c as connectUsModalVisibility } from "./Helper-DTz5p_aX.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./Favorite-CTF2i9D1.js";
import "./LandingProductCard-oB2myEtF.js";
import "./useProductFavorites-bB469Xhp.js";
const _sfc_main = {
  __name: "navigation",
  __ssrInlineRender: true,
  setup(__props) {
    const page = ne();
    const desktop = ref(null);
    const mobile = ref(null);
    const defaults = [
      { title: "خانه", icon: "home", link: "index" },
      { title: "محصولات", icon: "products", link: "products.showAll" },
      { title: "دسته‌بندی‌ها", icon: "indexCategories", link: "" },
      { title: "وبلاگ", icon: "blog", link: "blogs" },
      { title: "درباره ما", icon: "about", link: "about-us" },
      { title: "تماس با ما", icon: "tell", link: "" }
    ];
    const categories = computed(() => {
      var _a;
      return ((_a = page.props.site) == null ? void 0 : _a.categories) ?? [];
    });
    const entries = computed(() => {
      var _a, _b;
      const configured = (_b = (_a = page.props.site) == null ? void 0 : _a.NavSetting) == null ? void 0 : _b.data;
      const items = (configured == null ? void 0 : configured.length) ? configured : defaults;
      const assistant = { title: "دستیار خرید", icon: "comment", link: "sales-assistant.show" };
      return [...items, ...page.props.salesAssistantEnabled && !items.some((item) => item.link === assistant.link) ? [assistant] : []].map((item) => {
        var _a2;
        const isCategory = ["categories", "indexCategories"].includes(item.icon) || /^دسته[\s‌]*بندی/.test(item.title);
        const isContact = !item.link && (item.icon === "tell" || item.title === "تماس با ما");
        const href = item.link && route().has(item.link) ? route(item.link) : null;
        const collections = Array.isArray(item.items) ? item.items : ((_a2 = item.items) == null ? void 0 : _a2.data) ?? [];
        return { ...item, isCategory, isContact, href, collections };
      }).filter((item) => item.href || item.isCategory || item.isContact || item.collections.length);
    });
    const mobileLinks = computed(() => entries.value.filter((item) => !["index", "products.showAll"].includes(item.link) && (!page.props.salesAssistantEnabled || item.link !== "sales-assistant.show")));
    const pathname = computed(() => new URL(page.url, "http://localhost").pathname);
    const catalogUrl = () => route("products.showAll");
    const categoryLink = (item) => route("categories.products.show", { id: item.id, slug: item.slug });
    const collectionLink = (item) => route("attributes.show", { id: item.id, slug: item.slug });
    const active = (href) => new URL(href).pathname === pathname.value;
    function closeMenus() {
      for (const nav of [desktop.value, mobile.value]) {
        nav == null ? void 0 : nav.querySelectorAll("details[open]").forEach((item) => {
          item.open = false;
        });
      }
    }
    watch(() => page.url, () => {
      closeMenus();
      connectUsModalVisibility.value = false;
    });
    onBeforeUnmount(() => {
      connectUsModalVisibility.value = false;
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[--><nav class="store-nav desktop-nav" aria-label="ناوبری فروشگاه" data-v-edea38e5><ul class="desktop-links" data-v-edea38e5><!--[-->`);
      ssrRenderList(entries.value, (item, index) => {
        _push(`<li class="desktop-entry" data-v-edea38e5>`);
        if (item.href) {
          _push(ssrRenderComponent(unref(Pe), {
            href: item.href,
            class: "nav-link",
            "aria-current": active(item.href) ? "page" : void 0
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                if (item.icon) {
                  _push2(ssrRenderComponent(_sfc_main$1, {
                    name: item.icon,
                    class: "size-[1.15rem]",
                    "aria-hidden": "true"
                  }, null, _parent2, _scopeId));
                } else {
                  _push2(`<!---->`);
                }
                _push2(` ${ssrInterpolate(item.title)}`);
              } else {
                return [
                  item.icon ? (openBlock(), createBlock(_sfc_main$1, {
                    key: 0,
                    name: item.icon,
                    class: "size-[1.15rem]",
                    "aria-hidden": "true"
                  }, null, 8, ["name"])) : createCommentVNode("", true),
                  createTextVNode(" " + toDisplayString(item.title), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        } else if (item.isContact) {
          _push(`<button type="button" class="nav-link" data-v-edea38e5>`);
          _push(ssrRenderComponent(_sfc_main$1, {
            name: "tell",
            class: "size-[1.15rem]",
            "aria-hidden": "true"
          }, null, _parent));
          _push(` ${ssrInterpolate(item.title)}</button>`);
        } else {
          _push(`<!---->`);
        }
        if (item.isCategory || item.collections.length) {
          _push(`<details name="store-desktop-menu" data-v-edea38e5><summary class="${ssrRenderClass([{ "nav-toggle": item.href }, "nav-link"])}"${ssrRenderAttr("aria-label", item.href ? "باز کردن مجموعه‌های " + item.title : void 0)} data-v-edea38e5>`);
          if (!item.href) {
            _push(`<!--[-->`);
            if (item.icon) {
              _push(ssrRenderComponent(_sfc_main$1, {
                name: item.icon,
                class: "size-[1.15rem]",
                "aria-hidden": "true"
              }, null, _parent));
            } else {
              _push(`<!---->`);
            }
            _push(` ${ssrInterpolate(item.title)}<!--]-->`);
          } else {
            _push(`<!---->`);
          }
          _push(ssrRenderComponent(_sfc_main$1, {
            name: "chev-left",
            class: "size-3 -rotate-90",
            "aria-hidden": "true"
          }, null, _parent));
          _push(`</summary><ul class="nav-panel desktop-panel" data-v-edea38e5><!--[-->`);
          ssrRenderList(item.isCategory ? categories.value : [], (category) => {
            _push(`<li data-v-edea38e5>`);
            _push(ssrRenderComponent(unref(Pe), {
              href: categoryLink(category),
              class: "panel-link",
              onClick: closeMenus
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(category.name)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(category.name), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`</li>`);
          });
          _push(`<!--]--><!--[-->`);
          ssrRenderList(item.collections, (collection) => {
            _push(`<li data-v-edea38e5>`);
            _push(ssrRenderComponent(unref(Pe), {
              href: collectionLink(collection),
              class: "panel-link",
              onClick: closeMenus
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(collection.name)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(collection.name), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`</li>`);
          });
          _push(`<!--]-->`);
          if (item.isCategory && !categories.value.length) {
            _push(`<li data-v-edea38e5>`);
            _push(ssrRenderComponent(unref(Pe), {
              href: catalogUrl(),
              class: "panel-link",
              onClick: closeMenus
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`مشاهدهٔ محصولات`);
                } else {
                  return [
                    createTextVNode("مشاهدهٔ محصولات")
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`</li>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</ul></details>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</li>`);
      });
      _push(`<!--]--></ul></nav><nav class="${ssrRenderClass([{ "with-assistant": unref(page).props.salesAssistantEnabled }, "store-nav mobile-nav"])}" aria-label="ناوبری موبایل فروشگاه" data-v-edea38e5>`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("index"),
        class: "mobile-item",
        "aria-current": active(_ctx.route("index")) ? "page" : void 0
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "home",
              class: "size-5",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(` خانه `);
          } else {
            return [
              createVNode(_sfc_main$1, {
                name: "home",
                class: "size-5",
                "aria-hidden": "true"
              }),
              createTextVNode(" خانه ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Pe), {
        href: catalogUrl(),
        class: "mobile-item",
        "aria-current": active(catalogUrl()) ? "page" : void 0
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "products",
              class: "size-5",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(` محصولات `);
          } else {
            return [
              createVNode(_sfc_main$1, {
                name: "products",
                class: "size-5",
                "aria-hidden": "true"
              }),
              createTextVNode(" محصولات ")
            ];
          }
        }),
        _: 1
      }, _parent));
      if (unref(page).props.salesAssistantEnabled) {
        _push(ssrRenderComponent(unref(Pe), {
          href: _ctx.route("sales-assistant.show"),
          class: "mobile-item mobile-assistant",
          onClick: closeMenus
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "comment",
                class: "size-5",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(` دستیار خرید `);
            } else {
              return [
                createVNode(_sfc_main$1, {
                  name: "comment",
                  class: "size-5",
                  "aria-hidden": "true"
                }),
                createTextVNode(" دستیار خرید ")
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("cart.show"),
        class: "mobile-item",
        "aria-current": active(_ctx.route("cart.show")) ? "page" : void 0,
        onClick: closeMenus
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "cart",
              class: "size-5",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(` سبد خرید `);
          } else {
            return [
              createVNode(_sfc_main$1, {
                name: "cart",
                class: "size-5",
                "aria-hidden": "true"
              }),
              createTextVNode(" سبد خرید ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<details class="mobile-more" data-v-edea38e5><summary class="mobile-item" data-v-edea38e5>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "admin-menu",
        class: "size-5",
        "aria-hidden": "true"
      }, null, _parent));
      _push(` بیشتر </summary><div class="nav-panel mobile-panel" data-v-edea38e5><ul class="mobile-links" data-v-edea38e5><!--[-->`);
      ssrRenderList(mobileLinks.value, (item, index) => {
        _push(`<li data-v-edea38e5>`);
        if (item.isContact) {
          _push(`<button type="button" class="panel-link" data-v-edea38e5>${ssrInterpolate(item.title)}</button>`);
        } else if (item.href) {
          _push(ssrRenderComponent(unref(Pe), {
            href: item.href,
            class: "panel-link",
            onClick: closeMenus
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(item.title)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(item.title), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        } else if (item.isCategory) {
          _push(`<details data-v-edea38e5><summary class="panel-link" data-v-edea38e5>${ssrInterpolate(item.title)} `);
          _push(ssrRenderComponent(_sfc_main$1, {
            name: "chev-left",
            class: "size-3 -rotate-90",
            "aria-hidden": "true"
          }, null, _parent));
          _push(`</summary><ul class="pr-3" data-v-edea38e5><!--[-->`);
          ssrRenderList(categories.value, (category) => {
            _push(`<li data-v-edea38e5>`);
            _push(ssrRenderComponent(unref(Pe), {
              href: categoryLink(category),
              class: "panel-link",
              onClick: closeMenus
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(category.name)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(category.name), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`</li>`);
          });
          _push(`<!--]-->`);
          if (!categories.value.length) {
            _push(`<li data-v-edea38e5>`);
            _push(ssrRenderComponent(unref(Pe), {
              href: catalogUrl(),
              class: "panel-link",
              onClick: closeMenus
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`مشاهدهٔ محصولات`);
                } else {
                  return [
                    createTextVNode("مشاهدهٔ محصولات")
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`</li>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</ul></details>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</li>`);
      });
      _push(`<!--]--><li data-v-edea38e5><button type="button" class="panel-link" data-v-edea38e5>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "like",
        class: "size-4 fill-none",
        "aria-hidden": "true"
      }, null, _parent));
      _push(` علاقه‌مندی‌ها </button></li></ul><!--[-->`);
      ssrRenderList(entries.value, (item, index) => {
        _push(`<!--[-->`);
        if (item.collections.length) {
          _push(`<details class="mobile-collections" data-v-edea38e5><summary class="panel-link" data-v-edea38e5>مجموعه‌های ${ssrInterpolate(item.title)} `);
          _push(ssrRenderComponent(_sfc_main$1, {
            name: "chev-left",
            class: "size-3 -rotate-90",
            "aria-hidden": "true"
          }, null, _parent));
          _push(`</summary><ul class="pr-3" data-v-edea38e5><!--[-->`);
          ssrRenderList(item.collections, (collection) => {
            _push(`<li data-v-edea38e5>`);
            _push(ssrRenderComponent(unref(Pe), {
              href: collectionLink(collection),
              class: "panel-link",
              onClick: closeMenus
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(collection.name)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(collection.name), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`</li>`);
          });
          _push(`<!--]--></ul></details>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<!--]-->`);
      });
      _push(`<!--]--></div></details></nav>`);
      if (unref(connectUsModalVisibility)) {
        _push(ssrRenderComponent(ConnectModal, null, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/navigation.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Navigation = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-edea38e5"]]);
export {
  Navigation as default
};
