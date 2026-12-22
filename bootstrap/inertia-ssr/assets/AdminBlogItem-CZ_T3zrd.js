import { ref, unref, withCtx, createVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import _sfc_main$2 from "./svg-component-D8Gz7d17.js";
import { P as Pe, c as useToast } from "../ssr.js";
import _sfc_main$3 from "./ToastWarning-kOxz3Ro_.js";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "AdminBlogItem",
  __ssrInlineRender: true,
  props: {
    blog: {
      type: Object,
      required: true
    }
  },
  emits: {
    deleted: {}
  },
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const loading = ref(false);
    const deleteBlog = () => {
      const content = {
        component: _sfc_main$3,
        props: {
          message: "آیا مطمعن به حذف این وبلاگ هستید؟"
        },
        listeners: {
          set: async () => {
            loading.value = true;
            axios.delete(route("admin.blogs.destroy", props.blog.id)).then((res) => {
              loading.value = false;
              emit("deleted");
              useToast().success(res.data);
            }).catch((err) => {
              loading.value = false;
              useToast().error(err.response.data.message);
              console.error(err);
            });
          }
        }
      };
      useToast().warning(content);
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="w-full relative group space-y-2 rounded-xl overflow-hidden border-4 border-adminColor2 md:size-60"><img${ssrRenderAttr("src", __props.blog.icon)} alt="" class="size-full"><div class="w-full bottom-5 absolute space-y-0.5"><div class="px-4 py-1 m-auto w-fit rounded-xl bg-adminColor1/70 dark:bg-adminColor4/60">${ssrInterpolate(__props.blog.title)}</div><div class="px-4 py-1 m-auto w-fit rounded-xl bg-adminColor1/70 dark:bg-adminColor4/60">${ssrInterpolate("بازدید :" + __props.blog.views)}</div></div>`);
      _push(ssrRenderComponent(_sfc_main$2, {
        name: "delete",
        onClick: deleteBlog,
        class: "cursor-pointer size-7 rounded-full p-1 bg-adminColor1/50 absolute duration-500 top-2 left-0 md:-top-20 hover:text-red-500 md:group-hover:top-2 dark:bg-adminColor4/50"
      }, null, _parent));
      _push(ssrRenderComponent(unref(Pe), {
        class: "block cursor-pointer size-7 rounded-full p-1 bg-adminColor1/50 absolute duration-500 top-2 md:-top-80 left-8 hover:text-blue-500 md:group-hover:top-2 dark:bg-adminColor4/50",
        href: _ctx.route("admin.blogs.edit", __props.blog.id)
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, {
              name: "edit",
              class: "size-full"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_sfc_main$2, {
                name: "edit",
                class: "size-full"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Blogs/AdminBlogItem.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
