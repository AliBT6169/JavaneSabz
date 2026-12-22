import { withCtx, createVNode, useSSRContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-BXPHpwQd.js";
import _sfc_main$2 from "./UpdateProfileInformationForm-CEAjEvnG.js";
import _sfc_main$3 from "./UpdatePasswordForm-D6WJK4lz.js";
import _sfc_main$4 from "./DeleteUserForm-BXE1zA41.js";
import "./ApplicationLogo-3H3I4iid.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "../ssr.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
import "./TextInput-Bqh7tKp0.js";
import "./PrimaryButton-Cygj-hvK.js";
const _sfc_main = {
  __name: "Edit",
  __ssrInlineRender: true,
  props: { mustVerifyEmail: Boolean, status: String },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<main class="max-w-3xl mx-auto py-10 space-y-8"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              "must-verify-email": __props.mustVerifyEmail,
              status: __props.status
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$3, null, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$4, null, null, _parent2, _scopeId));
            _push2(`</main>`);
          } else {
            return [
              createVNode("main", { class: "max-w-3xl mx-auto py-10 space-y-8" }, [
                createVNode(_sfc_main$2, {
                  "must-verify-email": __props.mustVerifyEmail,
                  status: __props.status
                }, null, 8, ["must-verify-email", "status"]),
                createVNode(_sfc_main$3),
                createVNode(_sfc_main$4)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Profile/Edit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
