import { defineComponent, ref, withCtx, createVNode, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import _sfc_main$6 from "./AdminCreateButton-Dd0r4X3q.js";
import _sfc_main$4 from "./EquipmentItem-Bd-shs1K.js";
import _sfc_main$5 from "./AdminPagination-wkFLXFvP.js";
import _sfc_main$3 from "./AdminIndexSearch-B0t_0o4T.js";
import axios from "axios";
import { c as useToast } from "../ssr.js";
import _sfc_main$2 from "./LoadingComponent-DA78cC7l.js";
import _sfc_main$7 from "./ToastWarning-kOxz3Ro_.js";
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
  __name: "Index",
  __ssrInlineRender: true,
  props: {
    equipments: {},
    pagination: {}
  },
  setup(__props) {
    const props = __props;
    const equipmentsHolder = ref(props.equipments);
    const paginationHolder = ref(props.pagination);
    const loading = ref(false);
    const search = (word) => {
      if (word !== "")
        router.get(route("admin.equipments.search", { word }));
      else {
        router.get(route("admin.equipments.index"));
      }
    };
    const deleteEquipment = (id) => {
      const content = {
        component: _sfc_main$7,
        props: {
          message: "آیا مطمعن به ویرایش این جزئیات هستید؟"
        },
        listeners: {
          set: () => {
            loading.value = true;
            axios.delete(route("admin.equipments.destroy", { id })).then((res) => {
              loading.value = false;
              equipmentsHolder.value = equipmentsHolder.value.filter((equipment) => equipment.id !== id);
            }).catch((err) => {
              loading.value = false;
              console.log(err);
            });
          }
        }
      };
      const toast = useToast();
      toast.warning(content);
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, { loading: loading.value }, null, _parent2, _scopeId));
            _push2(`<div class="text-center text-lg font-bold"${_scopeId}>صفحه مشخصات:</div>`);
            _push2(ssrRenderComponent(_sfc_main$3, {
              "onUpdate:modelValue": ($event) => search($event)
            }, null, _parent2, _scopeId));
            if (_ctx.equipments) {
              _push2(`<div class="space-y-5"${_scopeId}><!--[-->`);
              ssrRenderList(equipmentsHolder.value, (item, index) => {
                _push2(ssrRenderComponent(_sfc_main$4, {
                  onDelete: ($event) => deleteEquipment($event),
                  equipment: item,
                  key: "equipmentItem_" + index
                }, null, _parent2, _scopeId));
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<div class="text-center text-lg font-bold"${_scopeId}> هنوز جزئیاتی نساخته اید!!!</div>`);
            }
            if (_ctx.equipments) {
              _push2(ssrRenderComponent(_sfc_main$5, { pagination: paginationHolder.value }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(ssrRenderComponent(_sfc_main$6, { tableName: "equipments" }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_sfc_main$2, { loading: loading.value }, null, 8, ["loading"]),
              createVNode("div", { class: "text-center text-lg font-bold" }, "صفحه مشخصات:"),
              createVNode(_sfc_main$3, {
                "onUpdate:modelValue": ($event) => search($event)
              }, null, 8, ["onUpdate:modelValue"]),
              _ctx.equipments ? (openBlock(), createBlock("div", {
                key: 0,
                class: "space-y-5"
              }, [
                (openBlock(true), createBlock(Fragment, null, renderList(equipmentsHolder.value, (item, index) => {
                  return openBlock(), createBlock(_sfc_main$4, {
                    onDelete: ($event) => deleteEquipment($event),
                    equipment: item,
                    key: "equipmentItem_" + index
                  }, null, 8, ["onDelete", "equipment"]);
                }), 128))
              ])) : (openBlock(), createBlock("div", {
                key: 1,
                class: "text-center text-lg font-bold"
              }, " هنوز جزئیاتی نساخته اید!!!")),
              _ctx.equipments ? (openBlock(), createBlock(_sfc_main$5, {
                key: 2,
                pagination: paginationHolder.value
              }, null, 8, ["pagination"])) : createCommentVNode("", true),
              createVNode(_sfc_main$6, { tableName: "equipments" })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/Equipments/Index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
