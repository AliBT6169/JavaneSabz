import { mergeModels, useModel, ref, onMounted, watch, useSSRContext } from "vue";
import { ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import axios from "axios";
import { e as errorMessage } from "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
const _sfc_main = {
  __name: "ProvinceCityFields",
  __ssrInlineRender: true,
  props: /* @__PURE__ */ mergeModels({ provinces: { type: Array, required: true } }, {
    "province": { required: true },
    "provinceModifiers": {},
    "city": { required: true },
    "cityModifiers": {}
  }),
  emits: /* @__PURE__ */ mergeModels(["busy"], ["update:province", "update:city"]),
  setup(__props, { emit: __emit }) {
    const province = useModel(__props, "province");
    const city = useModel(__props, "city");
    const emit = __emit;
    const cities = ref([]);
    const error = ref("");
    const loading = ref(false);
    const attempt = ref(0);
    onMounted(() => watch([province, attempt], async ([provinceId], previous, onCleanup) => {
      const controller = new AbortController();
      onCleanup(() => controller.abort());
      if ((previous == null ? void 0 : previous[0]) != null && previous[0] !== provinceId) city.value = "";
      cities.value = [];
      error.value = "";
      loading.value = Boolean(provinceId);
      emit("busy", loading.value);
      if (!provinceId) return;
      try {
        const { data } = await axios.get(route("getCities", provinceId), { signal: controller.signal });
        cities.value = data;
      } catch (problem) {
        if (!controller.signal.aborted) error.value = errorMessage(problem);
      } finally {
        if (!controller.signal.aborted) {
          loading.value = false;
          emit("busy", Boolean(error.value));
        }
      }
    }, { immediate: true }));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[--><div class="checkout-pair"><label>استان <select required autocomplete="address-level1"><option disabled value=""${ssrIncludeBooleanAttr(Array.isArray(province.value) ? ssrLooseContain(province.value, "") : ssrLooseEqual(province.value, "")) ? " selected" : ""}>انتخاب استان</option><!--[-->`);
      ssrRenderList(__props.provinces, (item) => {
        _push(`<option${ssrRenderAttr("value", item.id)}${ssrIncludeBooleanAttr(Array.isArray(province.value) ? ssrLooseContain(province.value, item.id) : ssrLooseEqual(province.value, item.id)) ? " selected" : ""}>${ssrInterpolate(item.name)}</option>`);
      });
      _push(`<!--]--></select></label><label>شهر <select${ssrIncludeBooleanAttr(!province.value || loading.value || Boolean(error.value)) ? " disabled" : ""} required autocomplete="address-level2"><option disabled value=""${ssrIncludeBooleanAttr(Array.isArray(city.value) ? ssrLooseContain(city.value, "") : ssrLooseEqual(city.value, "")) ? " selected" : ""}>${ssrInterpolate(loading.value ? "در حال بارگیری…" : "انتخاب شهر")}</option><!--[-->`);
      ssrRenderList(cities.value, (item) => {
        _push(`<option${ssrRenderAttr("value", item.id)}${ssrIncludeBooleanAttr(Array.isArray(city.value) ? ssrLooseContain(city.value, item.id) : ssrLooseEqual(city.value, item.id)) ? " selected" : ""}>${ssrInterpolate(item.name)}</option>`);
      });
      _push(`<!--]--></select></label></div>`);
      if (error.value) {
        _push(`<div role="alert" class="checkout-error">${ssrInterpolate(error.value)} <button type="button" class="checkout-text-link">تلاش دوباره</button></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Form/ProvinceCityFields.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
