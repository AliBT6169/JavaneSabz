import { ref, onMounted, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrRenderList } from "vue/server-renderer";
const _sfc_main = {
  __name: "AdminDataList",
  __ssrInlineRender: true,
  props: {
    default_value: 0,
    route: "",
    label: ""
  },
  emits: {
    selected: null
  },
  setup(__props, { emit: __emit }) {
    const props = __props;
    const selected_value = ref(props.default_value);
    const emit = __emit;
    const listData = ref([]);
    onMounted(async () => {
      await axios.get(props.route).then((res) => {
        listData.value = res.data;
      }).catch((err) => {
      });
      if (props.default_value !== 0) {
        dataSender(props.default_value);
      }
    });
    const dataSender = (value) => {
      listData.value.map((item) => {
        if (item.name === value) {
          emit("selected", item.id);
          selected_value.value = item.name;
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full" }, _attrs))}><div class="text-sm px-3">${ssrInterpolate(__props.label)} :</div><input class="admin_inputs"${ssrRenderAttr("list", "dataList" + __props.label)} name="DataList"${ssrRenderAttr("value", selected_value.value)} autocomplete="off"><datalist${ssrRenderAttr("id", "dataList" + __props.label)}><!--[-->`);
      ssrRenderList(listData.value, (item) => {
        _push(`<option${ssrRenderAttr("value", item.name)}>${ssrInterpolate(item.name)}</option>`);
      });
      _push(`<!--]--></datalist></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/Components/AdminDataList.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
