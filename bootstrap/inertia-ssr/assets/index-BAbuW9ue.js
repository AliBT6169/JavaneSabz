import { ref, withCtx, createVNode, openBlock, createBlock, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$3 from "./AdminCreateButton-Dd0r4X3q.js";
import _sfc_main$4 from "./AdminBlogItem-CZ_T3zrd.js";
import _sfc_main$2 from "./AdminPageShower-B1D20jaV.js";
import _sfc_main$5 from "./Pagination-DewzfALJ.js";
import "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./AdminHeader-BQnq3nTG.js";
import "./DarkLight-D4LHBIHJ.js";
import "./svg-component-D8Gz7d17.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./MailModal-CkkIlOmP.js";
import "./LoadingComponent-DA78cC7l.js";
import "./AdminSideBar-CP-7sOni.js";
import "./AdminSidbarItem-BL4pCIjw.js";
import "./ToastWarning-kOxz3Ro_.js";
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  props: {
    blogs: Object
  },
  setup(__props) {
    const props = __props;
    const blogDeleted = (id) => {
      props.blogs.data = props.blogs.data.filter((blog) => blog.id !== id);
    };
    const pageCount = ref({
      currentPage: props.blogs.meta.current_page,
      from: props.blogs.meta.last_page
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-5 md:flex md:flex-wrap md:gap-5 md:justify-center md:items-center md:space-y-0"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              PageName: "وبلاگ ها",
              PageCount: pageCount.value
            }, null, _parent2, _scopeId));
            _push2(`<div class="w-full flex justify-center md:size-fit"${_scopeId}><div class="w-60"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$3, { "table-name": "blogs" }, null, _parent2, _scopeId));
            _push2(`</div></div><!--[-->`);
            ssrRenderList(__props.blogs.data, (item) => {
              _push2(ssrRenderComponent(_sfc_main$4, {
                onDeleted: ($event) => blogDeleted(item.id),
                blog: item
              }, null, _parent2, _scopeId));
            });
            _push2(`<!--]--></div>`);
            _push2(ssrRenderComponent(_sfc_main$5, {
              links: __props.blogs.links,
              meta: __props.blogs.meta,
              "create-link": "admin.blogs.create"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode("div", { class: "space-y-5 md:flex md:flex-wrap md:gap-5 md:justify-center md:items-center md:space-y-0" }, [
                createVNode(_sfc_main$2, {
                  PageName: "وبلاگ ها",
                  PageCount: pageCount.value
                }, null, 8, ["PageCount"]),
                createVNode("div", { class: "w-full flex justify-center md:size-fit" }, [
                  createVNode("div", { class: "w-60" }, [
                    createVNode(_sfc_main$3, { "table-name": "blogs" })
                  ])
                ]),
                (openBlock(true), createBlock(Fragment, null, renderList(__props.blogs.data, (item) => {
                  return openBlock(), createBlock(_sfc_main$4, {
                    onDeleted: ($event) => blogDeleted(item.id),
                    blog: item
                  }, null, 8, ["onDeleted", "blog"]);
                }), 256))
              ]),
              createVNode(_sfc_main$5, {
                links: __props.blogs.links,
                meta: __props.blogs.meta,
                "create-link": "admin.blogs.create"
              }, null, 8, ["links", "meta"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Blogs/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
