import { computed, ref, watch, mergeProps, unref, withCtx, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, createVNode, useSSRContext, nextTick } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderSlot } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
import { o as onClickOutside } from "./index-BEVRD4t2.js";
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
import "@vueuse/shared";
const _sfc_main = {
  __name: "CatalogProductList",
  __ssrInlineRender: true,
  props: {
    url: { type: String, required: true },
    heading: { type: String, required: true },
    emptyTitle: { type: String, required: true },
    products: { type: Object, required: true },
    filter: { type: String, required: true },
    sort: { type: String, required: true },
    defaultSort: { type: String, default: "popular" }
  },
  setup(__props) {
    const props = __props;
    const filters = [
      { value: "all", label: "همهٔ محصولات" },
      { value: "available", label: "فقط موجود" },
      { value: "discounted", label: "تخفیف‌دار" },
      { value: "featured", label: "محصولات ویژه" }
    ];
    const sorts = [
      { value: "popular", label: "پرفروش‌ترین" },
      { value: "newest", label: "جدیدترین" },
      { value: "price-asc", label: "کمترین قیمت" },
      { value: "price-desc", label: "بیشترین قیمت" }
    ];
    const filterLabel = computed(() => {
      var _a;
      return ((_a = filters.find((item) => item.value === props.filter)) == null ? void 0 : _a.label) ?? filters[0].label;
    });
    const sortLabel = computed(() => {
      var _a;
      return ((_a = sorts.find((item) => item.value === props.sort)) == null ? void 0 : _a.label) ?? sorts[0].label;
    });
    const changed = computed(() => props.filter !== "all" || props.sort !== props.defaultSort);
    const results = ref(null);
    const controls = ref(null);
    const filterMenu = ref(null);
    const sortMenu = ref(null);
    function selectionUrl(filter = props.filter, sort = props.sort) {
      const target = new URL(props.url);
      target.searchParams.delete("page");
      if (filter === "all") target.searchParams.delete("filter");
      else target.searchParams.set("filter", filter);
      if (sort === props.defaultSort) target.searchParams.delete("sort");
      else target.searchParams.set("sort", sort);
      return target.href;
    }
    function closeMenus() {
      if (filterMenu.value) filterMenu.value.open = false;
      if (sortMenu.value) sortMenu.value.open = false;
    }
    async function showResults() {
      var _a, _b;
      closeMenus();
      await nextTick();
      (_a = results.value) == null ? void 0 : _a.focus({ preventScroll: true });
      (_b = results.value) == null ? void 0 : _b.scrollIntoView({ block: "start" });
    }
    onClickOutside(controls, closeMenus);
    watch([() => props.url, () => props.filter, () => props.sort, () => props.products.meta.current_page], closeMenus);
    const { favorites, changingFavorites, toggleFavorite } = useProductFavorites();
    const number = new Intl.NumberFormat("fa-IR");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        ref_key: "results",
        ref: results,
        class: "catalog-results",
        "aria-labelledby": "catalog-results-title",
        tabindex: "-1"
      }, _attrs))} data-v-ec996e83><div class="catalog-result-heading" data-v-ec996e83><h2 id="catalog-results-title" data-v-ec996e83>${ssrInterpolate(__props.heading)}</h2><p role="status" data-v-ec996e83>${ssrInterpolate(unref(number).format(__props.products.meta.total))} نتیجه</p></div><div class="catalog-toolbar" data-v-ec996e83><div class="catalog-controls" data-v-ec996e83><details class="catalog-control" data-v-ec996e83><summary data-v-ec996e83>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "settings",
        class: "control-icon size-5",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`<span data-v-ec996e83><span class="control-label" data-v-ec996e83>فیلتر</span><strong data-v-ec996e83>${ssrInterpolate(filterLabel.value)}</strong></span>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "chev-left",
        class: "control-arrow size-3",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`</summary><ul class="catalog-options" aria-label="گزینه‌های فیلتر" data-v-ec996e83><!--[-->`);
      ssrRenderList(filters, (option) => {
        _push(`<li data-v-ec996e83>`);
        _push(ssrRenderComponent(unref(Pe), {
          href: selectionUrl(option.value),
          "aria-current": option.value === __props.filter ? "page" : void 0,
          "preserve-state": "",
          "preserve-scroll": "",
          onSuccess: showResults
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(option.label)} `);
              if (option.value === __props.filter) {
                _push2(ssrRenderComponent(_sfc_main$1, {
                  name: "check",
                  class: "size-4",
                  "aria-hidden": "true"
                }, null, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
            } else {
              return [
                createTextVNode(toDisplayString(option.label) + " ", 1),
                option.value === __props.filter ? (openBlock(), createBlock(_sfc_main$1, {
                  key: 0,
                  name: "check",
                  class: "size-4",
                  "aria-hidden": "true"
                })) : createCommentVNode("", true)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--></ul></details><details class="catalog-control" data-v-ec996e83><summary data-v-ec996e83>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "list",
        class: "control-icon size-5",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`<span data-v-ec996e83><span class="control-label" data-v-ec996e83>مرتب‌سازی</span><strong data-v-ec996e83>${ssrInterpolate(sortLabel.value)}</strong></span>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "chev-left",
        class: "control-arrow size-3",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`</summary><ul class="catalog-options" aria-label="گزینه‌های مرتب‌سازی" data-v-ec996e83><!--[-->`);
      ssrRenderList(sorts, (option) => {
        _push(`<li data-v-ec996e83>`);
        _push(ssrRenderComponent(unref(Pe), {
          href: selectionUrl(__props.filter, option.value),
          "aria-current": option.value === __props.sort ? "page" : void 0,
          "preserve-state": "",
          "preserve-scroll": "",
          onSuccess: showResults
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(option.label)} `);
              if (option.value === __props.sort) {
                _push2(ssrRenderComponent(_sfc_main$1, {
                  name: "check",
                  class: "size-4",
                  "aria-hidden": "true"
                }, null, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
            } else {
              return [
                createTextVNode(toDisplayString(option.label) + " ", 1),
                option.value === __props.sort ? (openBlock(), createBlock(_sfc_main$1, {
                  key: 0,
                  name: "check",
                  class: "size-4",
                  "aria-hidden": "true"
                })) : createCommentVNode("", true)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--></ul></details></div>`);
      if (changed.value) {
        _push(ssrRenderComponent(unref(Pe), {
          class: "catalog-reset",
          href: selectionUrl("all", __props.defaultSort),
          "preserve-state": "",
          "preserve-scroll": "",
          title: "بازنشانی فیلتر و مرتب‌سازی",
          "aria-label": "بازنشانی فیلتر و مرتب‌سازی",
          onSuccess: showResults
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "close",
                class: "size-4",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(`<span data-v-ec996e83${_scopeId}>بازنشانی</span>`);
            } else {
              return [
                createVNode(_sfc_main$1, {
                  name: "close",
                  class: "size-4",
                  "aria-hidden": "true"
                }),
                createVNode("span", null, "بازنشانی")
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (__props.products.data.length) {
        _push(`<ul class="catalog-grid" data-v-ec996e83><!--[-->`);
        ssrRenderList(__props.products.data, (product) => {
          _push(`<li class="min-w-0" data-v-ec996e83>`);
          _push(ssrRenderComponent(LandingProductCard, {
            product,
            liked: unref(favorites)[product.id] ?? product.is_liked,
            "changing-favorite": unref(changingFavorites)[product.id],
            onToggleFavorite: ($event) => unref(toggleFavorite)(product)
          }, null, _parent));
          _push(`</li>`);
        });
        _push(`<!--]--></ul>`);
      } else {
        _push(`<div class="catalog-empty" data-v-ec996e83>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "products",
          class: "size-8",
          "aria-hidden": "true"
        }, null, _parent));
        if (__props.products.meta.total) {
          _push(`<!--[--><h3 data-v-ec996e83>در این صفحه محصولی نیست</h3>`);
          _push(ssrRenderComponent(unref(Pe), {
            href: selectionUrl(),
            "preserve-state": "",
            "preserve-scroll": "",
            onSuccess: showResults
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`بازگشت به صفحهٔ اول`);
              } else {
                return [
                  createTextVNode("بازگشت به صفحهٔ اول")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`<!--]-->`);
        } else if (__props.filter !== "all") {
          _push(`<!--[--><h3 data-v-ec996e83>محصولی با این فیلتر پیدا نشد</h3>`);
          _push(ssrRenderComponent(unref(Pe), {
            href: selectionUrl("all"),
            "preserve-state": "",
            "preserve-scroll": "",
            onSuccess: showResults
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`برداشتن فیلتر`);
              } else {
                return [
                  createTextVNode("برداشتن فیلتر")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`<!--]-->`);
        } else {
          _push(`<!--[--><h3 data-v-ec996e83>${ssrInterpolate(__props.emptyTitle)}</h3>`);
          ssrRenderSlot(_ctx.$slots, "empty-action", {}, () => {
            _push(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("products.showAll")
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`مرور فروشگاه`);
                } else {
                  return [
                    createTextVNode("مرور فروشگاه")
                  ];
                }
              }),
              _: 1
            }, _parent));
          }, _push, _parent);
          _push(`<!--]-->`);
        }
        _push(`</div>`);
      }
      if (__props.products.meta.last_page > 1) {
        _push(`<nav class="catalog-pagination" aria-label="صفحه‌بندی محصولات" data-v-ec996e83>`);
        if (__props.products.links.prev) {
          _push(ssrRenderComponent(unref(Pe), {
            href: __props.products.links.prev,
            rel: "prev",
            "preserve-state": "",
            "preserve-scroll": "",
            onSuccess: showResults
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_sfc_main$1, {
                  name: "chev-right",
                  class: "size-4",
                  "aria-hidden": "true"
                }, null, _parent2, _scopeId));
                _push2(` قبلی `);
              } else {
                return [
                  createVNode(_sfc_main$1, {
                    name: "chev-right",
                    class: "size-4",
                    "aria-hidden": "true"
                  }),
                  createTextVNode(" قبلی ")
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`<span data-v-ec996e83>صفحهٔ ${ssrInterpolate(unref(number).format(__props.products.meta.current_page))} از ${ssrInterpolate(unref(number).format(__props.products.meta.last_page))}</span>`);
        if (__props.products.links.next) {
          _push(ssrRenderComponent(unref(Pe), {
            href: __props.products.links.next,
            rel: "next",
            "preserve-state": "",
            "preserve-scroll": "",
            onSuccess: showResults
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` بعدی `);
                _push2(ssrRenderComponent(_sfc_main$1, {
                  name: "chev-left",
                  class: "size-4",
                  "aria-hidden": "true"
                }, null, _parent2, _scopeId));
              } else {
                return [
                  createTextVNode(" بعدی "),
                  createVNode(_sfc_main$1, {
                    name: "chev-left",
                    class: "size-4",
                    "aria-hidden": "true"
                  })
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</nav>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</section>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/CatalogProductList.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const CatalogProductList = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ec996e83"]]);
export {
  CatalogProductList as default
};
