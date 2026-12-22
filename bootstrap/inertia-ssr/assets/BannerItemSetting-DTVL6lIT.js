import { ssrRenderComponent, ssrRenderClass, ssrInterpolate, ssrRenderAttr, ssrRenderList } from "vue/server-renderer";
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
  __name: "BannerItemSetting",
  __ssrInlineRender: true,
  props: {
    modelName: {
      required: true
    },
    itemId: {
      required: true,
      type: Number
    },
    banner: {
      required: true,
      type: Object
    }
  },
  setup(__props) {
    const props = __props;
    const modal = ref();
    const modal_status = ref(false);
    const attributes = ref();
    const attribute = ref(null);
    const loading = ref(false);
    onMounted(async () => {
      loading.value = true;
      document.addEventListener("click", modalCloser);
      axios.get(route("admin.banner.getAttribute", props.itemId)).then((res) => {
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
      await axios.patch(route("admin.banner.attributeToggle", { banner_id: props.itemId, attribute_id: id })).then((res) => {
        loading.value = false;
        attribute.value = res.data.attribute;
        attributes.value = res.data.attributes;
      }).catch((err) => {
        loading.value = false;
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="${ssrRenderClass([{ "fixed z-50 top-20 no-scrollbar !size-5/6 py-6 overflow-scroll !bg-adminColor1 dark:!bg-adminColor3 left-10": modal_status.value, " hover:scale-95": !modal_status.value }, "w-48 flex !justify-center bg-adminColor2 duration-500 transition-all overflow-hidden rounded-xl border-2 border-current dark:bg-adminColor3"])}">`);
      if (!modal_status.value) {
        _push(`<div class="size-full flex relative justify-center cursor-pointer overflow-hidden items-center px-3"><div class="absolute z-10 top-10 p-1 rounded-xl bg-gray-50/80">${ssrInterpolate(__props.modelName)}</div><div class="size-48 text-center space-y-2 cursor-pointer rounded-xl overflow-hidden border-4 border-transparent duration-300 relative flex justify-center"><img${ssrRenderAttr("src", __props.banner.icon)} alt="" class="size-full"><div class="w-1/2 absolute bottom-10 p-1 rounded-xl text-center bg-gray-50/80 dark:bg-gray-900/50 text-sm">${ssrInterpolate(attribute.value !== null ? attribute.value.name : "تنظیم نشده")}</div></div></div>`);
      } else {
        _push(`<div class="">`);
        if (attributes.value.length > 0 || attribute.value !== null) {
          _push(`<div class="flex justify-center gap-5"><div class="p-5 space-y-4">`);
          if (attribute.value) {
            _push(ssrRenderComponent(_sfc_main$2, {
              choosable: true,
              selected: true,
              onSelected: ($event) => changeAttribute(attribute.value.id),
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Settings/BannerItemSetting.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
