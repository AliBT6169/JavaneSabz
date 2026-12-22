import { ssrRenderComponent, ssrRenderClass, ssrInterpolate, ssrRenderList } from "vue/server-renderer";
import { ref, onMounted, onBeforeUnmount, useSSRContext } from "vue";
import axios from "axios";
import _sfc_main$2 from "./AttributeItem-DHh9wNyM.js";
import "../ssr.js";
import "./ToastWarning-kOxz3Ro_.js";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
import "./svg-component-D8Gz7d17.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
const _sfc_main = {
  __name: "NavItemSelectionModal",
  __ssrInlineRender: true,
  props: {
    modelName: {
      required: true
    },
    itemId: {
      required: true,
      type: Number
    }
  },
  setup(__props) {
    const props = __props;
    const modal = ref();
    const loading = ref(false);
    const modal_status = ref(false);
    const attributes = ref();
    const selectedAttributes = ref();
    onMounted(async () => {
      loading.value = true;
      document.addEventListener("click", modalCloser);
      axios.get(route("admin.navSetting.getAttributes", props.itemId)).then((res) => {
        loading.value = false;
        attributes.value = res.data.Attributes;
        selectedAttributes.value = res.data.selectedAttributes;
      }).catch((err) => {
        loading.value = false;
      });
    });
    const modalCloser = (e) => {
      if (!modal.value.contains(e.target) && modal_status.value) {
        modal_status.value = false;
      }
    };
    onBeforeUnmount(() => {
      document.removeEventListener("click", modalCloser);
    });
    const setOrDeleteAttribute = (id, status) => {
      if (status) {
        attributes.value.map((item) => {
          if (item.id === id) {
            selectedAttributes.value.push(item);
          }
        });
        attributes.value = attributes.value.filter((item) => item.id !== id);
      } else {
        selectedAttributes.value.map((item) => {
          if (item.id === id) {
            attributes.value.push(item);
          }
        });
        selectedAttributes.value = selectedAttributes.value.filter((item) => item.id !== id);
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="${ssrRenderClass([{ "fixed z-50 top-20 no-scrollbar !size-5/6 py-6 overflow-scroll !bg-adminColor1 dark:!bg-adminColor3 left-10": modal_status.value, " hover:scale-95": !modal_status.value }, "w-[5.5rem] flex !justify-center bg-adminColor2 duration-500 transition-all overflow-hidden rounded-xl border-2 border-current dark:bg-adminColor3"])}">`);
      if (!modal_status.value) {
        _push(`<div class="size-fit flex justify-center cursor-pointer overflow-hidden items-center px-3">${ssrInterpolate(__props.modelName)}</div>`);
      } else {
        _push(`<div class=""><div class="p-5 space-y-4"><div class="text-center p-2 rounded-xl border-2 border-red-500"><strong class="text-yellow-300">هشدار: </strong> خصوصیت های انتخاب شده نباید محصول و موجودیت محصول داشته باشند! <div class="mx-5 px-5 cursor-pointer bg-green-500/50 rounded-xl duration-300 inline-block border-2 border-adminColor1 hover:scale-95"> ثبت </div></div><!--[-->`);
        ssrRenderList(selectedAttributes.value, (item) => {
          _push(ssrRenderComponent(_sfc_main$2, {
            choosable: true,
            selected: true,
            onSelected: ($event) => setOrDeleteAttribute(item.id, $event),
            Attribute: item
          }, null, _parent));
        });
        _push(`<!--]--><!--[-->`);
        ssrRenderList(attributes.value, (item) => {
          _push(ssrRenderComponent(_sfc_main$2, {
            choosable: true,
            selected: false,
            onSelected: ($event) => setOrDeleteAttribute(item.id, $event),
            Attribute: item
          }, null, _parent));
        });
        _push(`<!--]--></div></div>`);
      }
      _push(`</div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Settings/NavItemSelectionModal.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
