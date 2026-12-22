import { ref, onMounted, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrIncludeBooleanAttr, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
const _sfc_main = {
  __name: "Admin-Address",
  __ssrInlineRender: true,
  props: {
    modelValue: null
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const province = ref(null);
    const provinces = ref();
    const cities = ref();
    const emit = __emit;
    onMounted(async () => {
      await axios.get(route("cities", props.modelValue === "" ? 126 : props.modelValue)).then((res) => {
        provinces.value = res.data.provinces;
        province.value = res.data.province.id;
        cities.value = res.data.cities;
        emit("update:modelValue", res.data.city.id);
      }).catch((err) => {
      });
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "!block text-black space-y-2 sm:space-y-0 sm:!flex gap-2 items-center *:w-full" }, _attrs))}><div class=""><label class="pr-2 text-black dark:text-white">استان :</label><select name="province" id="province" class="admin_inputs pr-10"><!--[-->`);
      ssrRenderList(provinces.value, (item) => {
        _push(`<option${ssrIncludeBooleanAttr(item.id === province.value) ? " selected" : ""}${ssrRenderAttr("value", item.id)}>${ssrInterpolate(item.name)}</option>`);
      });
      _push(`<!--]--></select></div><div class=""><label class="pr-2 text-black dark:text-white">شهر :</label><select name="city" id="city" class="admin_inputs pr-10"><!--[-->`);
      ssrRenderList(cities.value, (item) => {
        _push(`<option${ssrIncludeBooleanAttr(item.id === __props.modelValue) ? " selected" : ""}${ssrRenderAttr("value", item.id)}>${ssrInterpolate(item.name)}</option>`);
      });
      _push(`<!--]--></select></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/Admin-Address.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
