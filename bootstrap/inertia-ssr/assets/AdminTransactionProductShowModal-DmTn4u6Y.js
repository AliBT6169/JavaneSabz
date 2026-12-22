import { ref, onMounted, onBeforeUnmount, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderClass, ssrRenderList, ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./AdminTransactionOrderItem-Buv0137I.js";
const _sfc_main = {
  __name: "AdminTransactionProductShowModal",
  __ssrInlineRender: true,
  props: {
    products: {
      required: true
    }
  },
  setup(__props) {
    const modal = ref("");
    const modal_status = ref(false);
    const modalCloser = (e) => {
      if (!modal.value.contains(e.target) && modal_status.value) {
        modal_status.value = false;
      }
    };
    onMounted(() => {
      document.addEventListener("click", modalCloser);
    });
    onBeforeUnmount(() => {
      document.removeEventListener("click", modalCloser);
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["w-40 h-12 flex !justify-center bg-adminColor2 duration-500 overflow-hidden rounded-xl border", { "fixed z-50 top-20 left-7 !size-5/6 py-6 overflow-scroll": modal_status.value }],
        ref_key: "modal",
        ref: modal
      }, _attrs))}><div class="${ssrRenderClass([{ "hidden": !modal_status.value }, "w-full *:m-auto items-center flex gap-6 justify-center flex-wrap"])}"><!--[-->`);
      ssrRenderList(__props.products, (item) => {
        _push(ssrRenderComponent(_sfc_main$1, { "order-item": item }, null, _parent));
      });
      _push(`<!--]--></div><div class="${ssrRenderClass([{ "hidden": modal_status.value }, "flex justify-center items-center cursor-pointer m-auto duration-300 size-full rounded-xl border-4 border-adminColor2 dark:border-adminColor3 hover:scale-95 overflow-hidden"])}">نمایش محصولات </div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Transactions/AdminTransactionProductShowModal.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
