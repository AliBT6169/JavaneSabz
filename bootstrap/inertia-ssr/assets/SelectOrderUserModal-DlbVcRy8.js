import { ssrRenderComponent, ssrRenderClass, ssrRenderList, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import { ref, onMounted, onBeforeUnmount, useSSRContext } from "vue";
import _sfc_main$2 from "./AdminInput-B_6PSwEv.js";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
import "./svg-component-D8Gz7d17.js";
const _sfc_main = {
  __name: "SelectOrderUserModal",
  __ssrInlineRender: true,
  props: {
    modelValue: {
      required: true
    }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const modal = ref("");
    const modal_status = ref(false);
    const users = ref();
    const searchKeyword = ref("");
    const filteredUsers = ref();
    const loading = ref(false);
    const modalCloser = (e) => {
      if (!modal.value.contains(e.target) && modal_status.value) {
        modal_status.value = false;
      }
    };
    onMounted(() => {
      loading.value = true;
      document.addEventListener("click", modalCloser);
      axios.get(route("admin.users.showAll")).then((res) => {
        loading.value = false;
        users.value = res.data;
        filteredUsers.value = res.data;
      }).catch((err) => {
        loading.value = false;
      });
    });
    onBeforeUnmount(() => {
      document.removeEventListener("click", modalCloser);
    });
    const filterChanged = (e) => {
      filteredUsers.value = users.value.filter((item) => item.full_name.includes(e));
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="${ssrRenderClass([{ "fixed z-50 top-20 left-7 !size-5/6 py-6 overflow-scroll": modal_status.value }, "size-40 flex !justify-center bg-adminColor2 duration-500 overflow-hidden rounded-xl border"])}"><div class="${ssrRenderClass([{ "hidden": !modal_status.value }, "space-y-4 w-full"])}"><div class="px-1">`);
      _push(ssrRenderComponent(_sfc_main$2, {
        name: "جستجو",
        "onUpdate:modelValue": [($event) => filterChanged($event), ($event) => searchKeyword.value = $event],
        modelValue: searchKeyword.value
      }, null, _parent));
      _push(`</div><!--[-->`);
      ssrRenderList(filteredUsers.value, (item) => {
        _push(`<div class="${ssrRenderClass([{ "!border-red-500": __props.modelValue === item.id }, "rounded-xl duration-500 border-2 p-1 border-transparent"])}"><div class="border-2 rounded-xl space-y-2 place-items-center overflow-hidden w-full pl-4 *:w-full border-adminColor3 *:text-center *:flex *:items-center *:gap-2 *:justify-center lg:*:w-72 lg:flex lg:justify-between lg:space-y-0 lg:items-center"><div class="!size-14 rounded-full m-auto md:m-0 overflow-hidden"><img${ssrRenderAttr("src", item.user_image === "" ? "/images/default/default.jpg" : item.user_image)} alt=""></div><div class=""><div class="">نام:</div><div class="text-wrap text-left">${ssrInterpolate(item.full_name)}</div></div><div class=""><div class="">نام کاربری:</div><div class="text-wrap text-left">${ssrInterpolate(item.user_name)}</div></div><div class=""><div class="">ایمیل:</div><div class="text-wrap text-left">${ssrInterpolate(item.email)}</div></div><div class=""><div class="">شماره تلفن:</div><div class="text-wrap text-left">${ssrInterpolate(item.cellphone)}</div></div></div></div>`);
      });
      _push(`<!--]--></div><div class="${ssrRenderClass([{ "hidden": modal_status.value }, "flex justify-center items-center cursor-pointer m-auto duration-300 size-full rounded-xl border-4 border-adminColor2 dark:border-adminColor3 hover:scale-95 overflow-hidden"])}">انتخاب کاربر </div></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Order/SelectOrderUserModal.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
