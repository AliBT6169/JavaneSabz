import { ref, onMounted, onBeforeUnmount, unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderClass, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
import _sfc_main$2 from "./svg-component-D8Gz7d17.js";
import { P as Pe } from "../ssr.js";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "MailModal",
  __ssrInlineRender: true,
  setup(__props) {
    const mailModalStatus = ref(false);
    const mailModal = ref();
    const mails = ref([]);
    const mailSeen = ref(false);
    const loading = ref(false);
    const closeMailModal = (e) => {
      if (!mailModal.value.contains(e.target) && mailModalStatus.value) {
        mailModalStatus.value = false;
      }
    };
    onMounted(async () => {
      loading.value = true;
      await axios.get(route("admin.getUsersNotSeenMails")).then((res) => {
        loading.value = false;
        mails.value = res.data;
      }).catch((err) => {
        loading.value = false;
      });
      document.addEventListener("click", closeMailModal);
    });
    onBeforeUnmount(() => {
      document.removeEventListener("click", closeMailModal);
    });
    const mailSVGClick = async () => {
      loading.value = true;
      mailModalStatus.value = !mailModalStatus.value;
      if (!mailSeen.value) {
        await axios.post(route("admin.seenAllMails")).then((res) => {
          loading.value = false;
        }).catch((err) => {
          loading.value = false;
        });
        mailSeen.value = true;
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      _push(`<div class="relative cursor"><div class="${ssrRenderClass({ "relative before:absolute before:size-4 before:z-50 before:bg-red-500 before:rounded-full before:bottom-0 before:left-0": !mailSeen.value && mails.value.length > 0 })}">`);
      _push(ssrRenderComponent(_sfc_main$2, {
        name: "mail",
        class: "size-7 sm:size-10",
        onClick: mailSVGClick
      }, null, _parent));
      _push(`</div><div class="${ssrRenderClass([{ "!visible !opacity-100 !top-10": mailModalStatus.value }, "z-30 size-80 overflow-y-auto no-scrollbar duration-300 border-4 bg-adminColor1 border-adminColor3 rounded-xl absolute invisible top-60 right-0 opacity-0 dark:bg-adminColor4"])}"><div class="text-sm py-2 space-y-5 *:border-b-2 *:p-4 *:border-adminColor3">`);
      if (mails.value.length > 0) {
        _push(`<!--[-->`);
        ssrRenderList(mails.value, (item) => {
          _push(`<div class="space-y-1"><div class="flex justify-between gap-2 items-center"><div class="">نام: ${ssrInterpolate(item.name)}</div><div class="">شماره: ${ssrInterpolate(item.phone)}</div></div><div class="border p-2 rounded-xl dark:text-white">${ssrInterpolate(item.text)}</div></div>`);
        });
        _push(`<!--]-->`);
      } else {
        _push(`<div class="text-center"> پیام جدیدی موجود نیست! </div>`);
      }
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("admin.userMails.index"),
        class: "block border-2 rounded-xl text-center mx-5 duration-300 hover:scale-95"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`مشاهده همه پیام ها`);
          } else {
            return [
              createTextVNode("مشاهده همه پیام ها")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/UserMails/MailModal.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
