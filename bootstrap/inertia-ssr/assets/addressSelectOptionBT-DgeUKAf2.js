import { ref, onMounted, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrIncludeBooleanAttr, ssrRenderAttr } from "vue/server-renderer";
const _sfc_main = {
  __name: "addressSelectOptionBT",
  __ssrInlineRender: true,
  props: {
    label: {
      type: String,
      required: true
    },
    modelValue: {
      required: true
    }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const provinces = ref();
    const cities = ref();
    const province = ref(null);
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
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-2" }, _attrs))}><label class="pr-2 text-black dark:text-white">${ssrInterpolate(__props.label)}</label><div class="text-black space-y-2 sm:space-y-0 sm:flex gap-2 items-center *:rounded-tr-full *:rounded-bl-full *:border-defaultColor *:w-full *:bg-transparent focus:*:ring-0 focus:*:border-defaultColor3 dark:focus:*:border-defaultColor3 *:dark:border-defaultColor5"><select name="province" id="province" class=""><!--[-->`);
      ssrRenderList(provinces.value, (item) => {
        _push(`<option${ssrIncludeBooleanAttr(item.id === province.value) ? " selected" : ""}${ssrRenderAttr("value", item.id)}>${ssrInterpolate(item.name)}</option>`);
      });
      _push(`<!--]--></select><select name="city" id="city" class=""><!--[-->`);
      ssrRenderList(cities.value, (item) => {
        _push(`<option${ssrIncludeBooleanAttr(__props.modelValue === item.id) ? " selected" : ""}${ssrRenderAttr("value", item.id)}>${ssrInterpolate(item.name)}</option>`);
      });
      _push(`<!--]--></select></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Form/addressSelectOptionBT.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
