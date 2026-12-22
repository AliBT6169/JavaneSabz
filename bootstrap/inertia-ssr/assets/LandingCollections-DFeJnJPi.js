import { ref, mergeProps, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import { P as Pe } from "../ssr.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "LandingCollections",
  __ssrInlineRender: true,
  props: {
    collections: { type: Array, required: true }
  },
  setup(__props) {
    ref(null);
    const active = ref(0);
    const number = new Intl.NumberFormat("fa-IR");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "collections-carousel" }, _attrs))} data-v-c3d6511a><ul class="collection-track" aria-label="اسلایدهای مجموعه‌های فروشگاه" data-v-c3d6511a><!--[-->`);
      ssrRenderList(__props.collections, (collection) => {
        _push(`<li data-v-c3d6511a>`);
        _push(ssrRenderComponent(unref(Pe), {
          href: _ctx.route("attributes.show", { id: collection.id, slug: collection.slug }),
          class: "collection-card"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<img${ssrRenderAttr("src", collection.thumbnail || collection.image || "/images/farm.jpg")} alt="" width="820" height="360" loading="lazy" data-v-c3d6511a${_scopeId}><div class="collection-copy" data-v-c3d6511a${_scopeId}><h3 data-v-c3d6511a${_scopeId}>${ssrInterpolate(collection.name)}</h3>`);
              if (collection.description) {
                _push2(`<p data-v-c3d6511a${_scopeId}>${ssrInterpolate(collection.description)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<span class="collection-link" data-v-c3d6511a${_scopeId}> مشاهده مجموعه `);
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "arrow-left",
                class: "size-4",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(`</span></div>`);
            } else {
              return [
                createVNode("img", {
                  src: collection.thumbnail || collection.image || "/images/farm.jpg",
                  alt: "",
                  width: "820",
                  height: "360",
                  loading: "lazy"
                }, null, 8, ["src"]),
                createVNode("div", { class: "collection-copy" }, [
                  createVNode("h3", null, toDisplayString(collection.name), 1),
                  collection.description ? (openBlock(), createBlock("p", { key: 0 }, toDisplayString(collection.description), 1)) : createCommentVNode("", true),
                  createVNode("span", { class: "collection-link" }, [
                    createTextVNode(" مشاهده مجموعه "),
                    createVNode(_sfc_main$1, {
                      name: "arrow-left",
                      class: "size-4",
                      "aria-hidden": "true"
                    })
                  ])
                ])
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--></ul>`);
      if (__props.collections.length > 1) {
        _push(`<div class="collection-controls" data-v-c3d6511a><button type="button" aria-label="اسلاید قبلی" data-v-c3d6511a>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "chev-right",
          class: "size-5",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`</button><p aria-live="polite" data-v-c3d6511a>${ssrInterpolate(unref(number).format(active.value + 1))} از ${ssrInterpolate(unref(number).format(__props.collections.length))}</p><button type="button" aria-label="اسلاید بعدی" data-v-c3d6511a>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "chev-left",
          class: "size-5",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`</button></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/LandingCollections.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const LandingCollections = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c3d6511a"]]);
export {
  LandingCollections as default
};
