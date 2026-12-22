import { defineComponent, ref, withCtx, createVNode, openBlock, createBlock, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$2 from "./LoadingComponent-DA78cC7l.js";
import _sfc_main$3 from "./AdminCreateButton-Dd0r4X3q.js";
import _sfc_main$4 from "./CourseAdminItem-DhKH8K59.js";
import _sfc_main$5 from "./ToastWarning-kOxz3Ro_.js";
import axios from "axios";
import { c as useToast } from "../ssr.js";
import { router } from "@inertiajs/core";
import "./AdminHeader-BQnq3nTG.js";
import "./DarkLight-D4LHBIHJ.js";
import "./svg-component-D8Gz7d17.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./MailModal-CkkIlOmP.js";
import "node:http";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "./AdminSideBar-CP-7sOni.js";
import "./AdminSidbarItem-BL4pCIjw.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  props: {
    courses: {}
  },
  setup(__props) {
    const props = __props;
    const loading = ref(false);
    const coursesData = ref(props.courses.data);
    const deleteCourse = (id) => {
      const content = {
        component: _sfc_main$5,
        props: {
          message: "آیا مطمعن به حذف این آموزش هستید؟"
        },
        listeners: {
          set: async () => {
            loading.value = true;
            await axios.delete(route("admin.courses.destroy", { id })).then((res) => {
              loading.value = false;
              useToast().success("حذف آموزش مورد نظر موفقیت آمیز بود!");
              coursesData.value = coursesData.value.filter((item) => item.id !== id);
            }).catch((err) => {
              loading.value = false;
              useToast().error(err.response.data.message);
            });
          }
        }
      };
      const toast = useToast();
      toast.warning(content);
    };
    const showPage = (id) => {
      router.get(route("courses.show", { id }));
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, { loading: loading.value }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$3, { "table-name": "courses" }, null, _parent2, _scopeId));
            _push2(`<div class="space-y-5"${_scopeId}><!--[-->`);
            ssrRenderList(coursesData.value, (item) => {
              _push2(ssrRenderComponent(_sfc_main$4, {
                onClick: ($event) => showPage(item.id),
                onDelete: ($event) => deleteCourse($event),
                course: item
              }, null, _parent2, _scopeId));
            });
            _push2(`<!--]--></div>`);
          } else {
            return [
              createVNode(_sfc_main$2, { loading: loading.value }, null, 8, ["loading"]),
              createVNode(_sfc_main$3, { "table-name": "courses" }),
              createVNode("div", { class: "space-y-5" }, [
                (openBlock(true), createBlock(Fragment, null, renderList(coursesData.value, (item) => {
                  return openBlock(), createBlock(_sfc_main$4, {
                    onClick: ($event) => showPage(item.id),
                    onDelete: ($event) => deleteCourse($event),
                    course: item
                  }, null, 8, ["onClick", "onDelete", "course"]);
                }), 256))
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Courses/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
