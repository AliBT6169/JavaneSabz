import { ref, computed, watch, nextTick, onBeforeUnmount, mergeProps, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, resolveDynamicComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderVNode } from "vue/server-renderer";
import axios from "axios";
import { n as ne, a as useAuthStore, P as Pe } from "../ssr.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import DarkLight from "./DarkLight-D4LHBIHJ.js";
import { M as Modal, a as ModalComponent } from "./Helper-DTz5p_aX.js";
import SearchResultBox from "./searchResultBox-DOSKBbma.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./Favorite-CTF2i9D1.js";
import "./LandingProductCard-oB2myEtF.js";
import "./useProductFavorites-bB469Xhp.js";
const _sfc_main = {
  __name: "Header",
  __ssrInlineRender: true,
  props: { settings: { type: Object, required: true }, hideSearch: Boolean },
  setup(__props) {
    const page = ne();
    const auth = useAuthStore();
    const query = ref(page.props.query ?? "");
    const showSuggestions = ref(false);
    const results = ref([]);
    const searching = ref(false);
    const searchFailed = ref(false);
    const dialog = ref(null);
    let trigger;
    const number = new Intl.NumberFormat("fa-IR");
    const accountLabel = computed(() => auth.isAuthenticated ? "حساب من" : "ورود و ثبت‌نام");
    const cartQuantity = computed(() => auth.Products.reduce((total, item) => total + Number(item.quantity || 0), 0));
    function closeDialog() {
      Modal.value = false;
      ModalComponent.value = null;
    }
    watch(Modal, async (open) => {
      var _a;
      if (open) {
        trigger = document.activeElement;
        await nextTick();
        (_a = dialog.value) == null ? void 0 : _a.focus();
      } else {
        trigger == null ? void 0 : trigger.focus();
        trigger = null;
      }
    });
    watch(() => page.url, () => {
      query.value = page.props.query ?? "";
      showSuggestions.value = false;
      if (Modal.value) closeDialog();
    });
    onBeforeUnmount(closeDialog);
    watch([query, showSuggestions], ([input, open], _, onCleanup) => {
      results.value = [];
      searching.value = false;
      searchFailed.value = false;
      const search = input.trim();
      if (!open || !search) return;
      searching.value = true;
      const controller = new AbortController();
      const timer = setTimeout(async () => {
        try {
          const { data } = await axios.get(route("ProductSearch", { q: search }), { signal: controller.signal });
          results.value = data.slice(0, 4);
        } catch {
          if (!controller.signal.aborted) searchFailed.value = true;
        } finally {
          if (!controller.signal.aborted) searching.value = false;
        }
      }, 200);
      onCleanup(() => {
        clearTimeout(timer);
        controller.abort();
      });
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      _push(`<header${ssrRenderAttrs(mergeProps({
        class: ["store-header", { "without-search": __props.hideSearch }]
      }, _attrs))} data-v-99210893>`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("index"),
        class: "store-brand",
        "aria-label": "خانهٔ جوانه سبز"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img${ssrRenderAttr("src", __props.settings.icon || "/images/default/logo.png")} width="56" height="56" alt="" data-v-99210893${_scopeId}><span data-v-99210893${_scopeId}><strong data-v-99210893${_scopeId}>جوانه سبز</strong><small data-v-99210893${_scopeId}>فروشگاه محصولات کشاورزی</small></span>`);
          } else {
            return [
              createVNode("img", {
                src: __props.settings.icon || "/images/default/logo.png",
                width: "56",
                height: "56",
                alt: ""
              }, null, 8, ["src"]),
              createVNode("span", null, [
                createVNode("strong", null, "جوانه سبز"),
                createVNode("small", null, "فروشگاه محصولات کشاورزی")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      if (!__props.hideSearch) {
        _push(`<form class="store-search" role="search" method="get"${ssrRenderAttr("action", _ctx.route("searchPage"))} data-v-99210893><input${ssrRenderAttr("value", query.value)} name="q" type="search" maxlength="100" autocomplete="off" aria-label="جستجوی محصولات" placeholder="نام محصول یا نوع بسته را جست‌وجو کنید" data-v-99210893><button type="submit" class="search-submit" aria-label="جستجو" data-v-99210893>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "search",
          class: "size-5",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`</button>`);
        if (showSuggestions.value && query.value.trim()) {
          _push(ssrRenderComponent(SearchResultBox, {
            query: query.value.trim(),
            results: results.value,
            searching: searching.value,
            failed: searchFailed.value
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</form>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="store-actions" data-v-99210893>`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route(unref(auth).isAuthenticated ? "dashboard" : "login"),
        class: "store-action",
        "aria-label": accountLabel.value,
        title: accountLabel.value
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "person",
              class: "size-5",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<span class="action-label" data-v-99210893${_scopeId}>${ssrInterpolate(accountLabel.value)}</span>`);
          } else {
            return [
              createVNode(_sfc_main$1, {
                name: "person",
                class: "size-5",
                "aria-hidden": "true"
              }),
              createVNode("span", { class: "action-label" }, toDisplayString(accountLabel.value), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      if ((_a = unref(auth).user) == null ? void 0 : _a.is_admin) {
        _push(ssrRenderComponent(unref(Pe), {
          href: _ctx.route("admin.AdminDashboard"),
          class: "store-action",
          "aria-label": "پنل مدیریت",
          title: "پنل مدیریت"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "admin",
                class: "size-5",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_sfc_main$1, {
                  name: "admin",
                  class: "size-5",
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
      _push(`<button type="button" class="store-action desktop-action" aria-label="علاقه‌مندی‌ها" title="علاقه‌مندی‌ها" data-v-99210893>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        name: "like",
        class: "size-5 fill-none",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`</button>`);
      _push(ssrRenderComponent(DarkLight, null, null, _parent));
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("cart.show"),
        class: "store-action cart-action desktop-action",
        "aria-label": "سبد خرید"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "cart",
              class: "size-5",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<span class="action-label" data-v-99210893${_scopeId}>سبد خرید</span>`);
            if (cartQuantity.value) {
              _push2(`<span class="cart-count" data-v-99210893${_scopeId}>${ssrInterpolate(unref(number).format(cartQuantity.value))}</span>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode(_sfc_main$1, {
                name: "cart",
                class: "size-5",
                "aria-hidden": "true"
              }),
              createVNode("span", { class: "action-label" }, "سبد خرید"),
              cartQuantity.value ? (openBlock(), createBlock("span", {
                key: 0,
                class: "cart-count"
              }, toDisplayString(unref(number).format(cartQuantity.value)), 1)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      if (unref(Modal)) {
        _push(`<div class="store-overlay" data-v-99210893><div tabindex="-1" role="dialog" aria-modal="true" aria-label="حساب و خرید" class="store-dialog" data-v-99210893><button type="button" class="store-action mb-3" aria-label="بستن" data-v-99210893>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "close",
          class: "size-5",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`</button>`);
        ssrRenderVNode(_push, createVNode(resolveDynamicComponent(unref(ModalComponent)), null, null), _parent);
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</header>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Parts/Header.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Header = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-99210893"]]);
export {
  Header as default
};
