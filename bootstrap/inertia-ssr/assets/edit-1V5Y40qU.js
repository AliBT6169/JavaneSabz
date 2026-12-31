import { mergeProps, useSSRContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
import BlogForm from "./BlogForm-DDv4KVeI.js";
import "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./Layout-CzG_FDwH.js";
import "./AdminHeader-BQnq3nTG.js";
import "./DarkLight-D4LHBIHJ.js";
import "./svg-component-D8Gz7d17.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./MailModal-CkkIlOmP.js";
import "./LoadingComponent-DA78cC7l.js";
import "./AdminSideBar-CP-7sOni.js";
import "./AdminSidbarItem-BL4pCIjw.js";
import "./ToastWarning-kOxz3Ro_.js";
import "./CKEditorInput-CJETY2lI.js";
const _sfc_main = {
  __name: "edit",
  __ssrInlineRender: true,
  props: { data: { type: Object, required: true } },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(BlogForm, mergeProps({
        blog: __props.data.data
      }, _attrs), null, _parent));
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Blogs/edit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
