import { computed, unref, withCtx, createTextVNode, createVNode, useSSRContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
import { n as ne, d as de, P as Pe } from "../ssr.js";
import IndexLayout from "./IndexLyout-e-F6fpTo.js";
import CatalogPageIntro from "./CatalogPageIntro-Da2X-pLs.js";
import CatalogCategoryLinks from "./CatalogCategoryLinks-C45evu9V.js";
import CatalogProductList from "./CatalogProductList-DAO9bqh8.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./Header-B2Y0ZlVF.js";
import "./svg-component-D8Gz7d17.js";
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
  __name: "Products",
  __ssrInlineRender: true,
  props: {
    data: { type: Object, required: true },
    filter: { type: String, required: true },
    sort: { type: String, required: true }
  },
  setup(__props) {
    const page = ne();
    const categories = computed(() => {
      var _a;
      return ((_a = page.props.site) == null ? void 0 : _a.categories) ?? [];
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(de), { title: "همهٔ محصولات" }, null, _parent));
      _push(ssrRenderComponent(IndexLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<main class="catalog-page" aria-labelledby="catalog-page-title" data-v-e4c0dac6${_scopeId}>`);
            _push2(ssrRenderComponent(CatalogPageIntro, {
              title: "همهٔ محصولات",
              description: "بذر، کود و ابزار کشاورزی",
              image: "/images/tootfarangi.jpg"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(CatalogCategoryLinks, { categories: categories.value }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(CatalogProductList, {
              id: "catalog-products",
              url: _ctx.route("products.showAll"),
              heading: "فهرست محصولات",
              "empty-title": "فروشگاه فعلاً محصولی ندارد",
              products: __props.data.All,
              filter: __props.filter,
              sort: __props.sort
            }, {
              "empty-action": withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(unref(Pe), {
                    href: _ctx.route("index")
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`بازگشت به صفحهٔ اصلی`);
                      } else {
                        return [
                          createTextVNode("بازگشت به صفحهٔ اصلی")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(unref(Pe), {
                      href: _ctx.route("index")
                    }, {
                      default: withCtx(() => [
                        createTextVNode("بازگشت به صفحهٔ اصلی")
                      ]),
                      _: 1
                    }, 8, ["href"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</main>`);
          } else {
            return [
              createVNode("main", {
                class: "catalog-page",
                "aria-labelledby": "catalog-page-title"
              }, [
                createVNode(CatalogPageIntro, {
                  title: "همهٔ محصولات",
                  description: "بذر، کود و ابزار کشاورزی",
                  image: "/images/tootfarangi.jpg"
                }),
                createVNode(CatalogCategoryLinks, { categories: categories.value }, null, 8, ["categories"]),
                createVNode(CatalogProductList, {
                  id: "catalog-products",
                  url: _ctx.route("products.showAll"),
                  heading: "فهرست محصولات",
                  "empty-title": "فروشگاه فعلاً محصولی ندارد",
                  products: __props.data.All,
                  filter: __props.filter,
                  sort: __props.sort
                }, {
                  "empty-action": withCtx(() => [
                    createVNode(unref(Pe), {
                      href: _ctx.route("index")
                    }, {
                      default: withCtx(() => [
                        createTextVNode("بازگشت به صفحهٔ اصلی")
                      ]),
                      _: 1
                    }, 8, ["href"])
                  ]),
                  _: 1
                }, 8, ["url", "products", "filter", "sort"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Products.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Products = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-e4c0dac6"]]);
export {
  Products as default
};
