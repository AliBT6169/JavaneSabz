import { ssrRenderComponent, ssrRenderClass, ssrInterpolate, ssrRenderAttr, ssrRenderList } from "vue/server-renderer";
import { ref, onMounted, onBeforeUnmount, useSSRContext } from "vue";
import axios from "axios";
import _sfc_main$2 from "./AttributeItem-DHh9wNyM.js";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
import "./svg-component-D8Gz7d17.js";
import "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "./ToastWarning-kOxz3Ro_.js";
const _sfc_main = {
  __name: "SliderSettingItems",
  __ssrInlineRender: true,
  props: {
    modelName: {
      required: true
    },
    itemId: {
      required: true,
      type: Number
    },
    slider: {
      required: true,
      type: Object
    }
  },
  emits: {
    created: {}
  },
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const modal = ref();
    const loading = ref(false);
    const modal_status = ref(false);
    const attributes = ref();
    const attribute = ref(null);
    onMounted(async () => {
      loading.value = true;
      document.addEventListener("click", modalCloser);
      axios.get(route("admin.slider.getAttribute", props.itemId ?? 0)).then((res) => {
        loading.value = false;
        attribute.value = res.data.attribute;
        attributes.value = res.data.attributes;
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
    const changeAttribute = async (id) => {
      loading.value = true;
      await axios.patch(route("admin.slider.attributeToggle", {
        slider_id: props.itemId ?? 0,
        attribute_id: id
      })).then((res) => {
        loading.value = false;
        attribute.value = res.data.attribute;
        attributes.value = res.data.attributes;
        emit("created", res.data.slider);
      }).catch((err) => {
        loading.value = false;
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="${ssrRenderClass([{ "fixed z-50 top-20 no-scrollbar !size-5/6 py-6 overflow-scroll !bg-adminColor1 dark:!bg-adminColor3 left-10": modal_status.value, " hover:scale-95": !modal_status.value }, "w-48 flex !justify-center bg-adminColor2 duration-500 transition-all overflow-hidden rounded-xl border-2 border-current dark:bg-adminColor3"])}">`);
      if (!modal_status.value) {
        _push(`<div class="size-full flex relative justify-center cursor-pointer overflow-hidden items-center px-3"><div class="absolute z-10 top-10 p-1 rounded-xl bg-gray-50/80">${ssrInterpolate(__props.modelName)}</div><div class="size-48 text-center space-y-2 cursor-pointer rounded-xl overflow-hidden border-4 border-transparent duration-300 relative flex justify-center">`);
        if (attribute.value) {
          _push(`<img${ssrRenderAttr("src", attribute.value.icon)} alt="" class="size-full">`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="w-1/2 absolute bottom-10 p-1 rounded-xl text-center bg-gray-50/80 dark:bg-gray-900/50 text-sm">${ssrInterpolate(attribute.value !== null ? attribute.value.name : "تنظیم نشده")}</div></div></div>`);
      } else {
        _push(`<div class="">`);
        if (attributes.value.length > 0) {
          _push(`<div class="flex justify-center gap-5"><div class="p-5 space-y-4">`);
          if (attribute.value) {
            _push(ssrRenderComponent(_sfc_main$2, {
              choosable: true,
              selected: true,
              Attribute: attribute.value
            }, null, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`<!--[-->`);
          ssrRenderList(attributes.value, (item) => {
            _push(ssrRenderComponent(_sfc_main$2, {
              choosable: true,
              onSelected: ($event) => changeAttribute(item.id),
              Attribute: item
            }, null, _parent));
          });
          _push(`<!--]--></div></div>`);
        } else {
          _push(`<div class="text-center text-black text-lg font-bold"> هنوز خصوصیتی ساخته نشده است. </div>`);
        }
        _push(`</div>`);
      }
      _push(`</div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Settings/SliderSettingItems.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
