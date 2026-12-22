import { ref, unref, withCtx, createVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import { P as Pe, c as useToast } from "../ssr.js";
import _sfc_main$2 from "./svg-component-D8Gz7d17.js";
import _sfc_main$3 from "./ToastWarning-kOxz3Ro_.js";
import axios from "axios";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
const _sfc_main = {
  __name: "AdminUserTableItems",
  __ssrInlineRender: true,
  props: {
    user: Object
  },
  setup(__props) {
    const userDeleted = ref(false);
    const loading = ref(false);
    const userDelete = async (id) => {
      const content = {
        component: _sfc_main$3,
        props: {
          message: "آیا مطمعن هستید؟"
        },
        listeners: {
          set: async () => {
            loading.value = true;
            await axios.delete(route("admin.users.destroy", { "id": id })).then((res) => {
              loading.value = false;
              if (res.data.status === 200) {
                useToast().success("کاربر با موفقیت حذف شد");
                userDeleted.value = true;
              }
            }).catch((err) => {
              loading.value = false;
            });
          }
        }
      };
      let toast = useToast();
      toast.warning(content);
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      if (!userDeleted.value) {
        _push(`<tr class="h-12 cursor-pointer hover:!bg-adminColor2 duration-500 *:text-center"><td class="hidden md:table-cell w-[5%] p-2"><img class="size-12 rounded-full"${ssrRenderAttr("src", __props.user.image)} alt=""></td><td class="">${ssrInterpolate(__props.user.full_name === "" ? "خالی" : __props.user.full_name)}</td><td class="truncate">${ssrInterpolate(__props.user.user_name === "" ? "خالی" : __props.user.user_name)}</td><td class="flex pt-2 justify-center items-center"><span class="group py-1 px-2 flex justify-center duration-500 bg-gray-500 rounded-lg relative hover:bg-gray-700">... <div class="flex gap-2 justify-center items-center invisible opacity-0 top-0 duration-300 absolute lg:gap-6 *:border *:rounded-full *:p-1 *:duration-300 hover:*:text-red-500 hover:*:border-red-500 *:size-7 group-hover:visible group-hover:opacity-100 group-hover:-top-5">`);
        _push(ssrRenderComponent(_sfc_main$2, {
          class: "size-full",
          name: "delete",
          onClick: ($event) => userDelete(__props.user.id)
        }, null, _parent));
        _push(ssrRenderComponent(unref(Pe), {
          class: "block",
          href: _ctx.route("admin.users.edit", { "id": __props.user.id })
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_sfc_main$2, {
                class: "size-full",
                name: "edit"
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_sfc_main$2, {
                  class: "size-full",
                  name: "edit"
                })
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></span></td><td class="w-[7%]">${ssrInterpolate(__props.user.is_admin ? "مدیر" : "کاربر")}</td><td class="w-[7%] text-center">${ssrInterpolate(__props.user.buy_item_quantity)}</td><td class="hidden md:table-cell w-[7%]">${ssrInterpolate(__props.user.gender === 1 ? "آقا" : "خانم")}</td><td class="">${ssrInterpolate(__props.user.cellphone)}</td><td class="hidden md:table-cell truncate">${ssrInterpolate(__props.user.email)}</td></tr>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Users/AdminUserTableItems.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
