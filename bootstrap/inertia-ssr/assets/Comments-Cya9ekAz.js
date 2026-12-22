import { ref, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderComponent } from "vue/server-renderer";
import { a as useAuthStore, P as Pe } from "../ssr.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
const _sfc_main = {
  __name: "Comments",
  __ssrInlineRender: true,
  props: {
    comments: { type: Array, required: true },
    product_id: { type: Number, required: true }
  },
  setup(__props) {
    const auth = useAuthStore();
    const comment = ref("");
    const submitting = ref(false);
    const sent = ref(false);
    const error = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "comments" }, _attrs))} data-v-5cc9fa9e>`);
      if (!__props.comments.length) {
        _push(`<p class="empty" data-v-5cc9fa9e>هنوز نظری برای این محصول ثبت نشده است.</p>`);
      } else {
        _push(`<ul class="comment-list" data-v-5cc9fa9e><!--[-->`);
        ssrRenderList(__props.comments, (item, index) => {
          _push(`<li data-v-5cc9fa9e><div class="comment-author" data-v-5cc9fa9e><img${ssrRenderAttr("src", item.user_image)} alt="" width="34" height="34" loading="lazy" data-v-5cc9fa9e><strong data-v-5cc9fa9e>${ssrInterpolate(item.user_name || "کاربر فروشگاه")}</strong></div><p data-v-5cc9fa9e>${ssrInterpolate(item.comment)}</p></li>`);
        });
        _push(`<!--]--></ul>`);
      }
      if (unref(auth).isAuthenticated) {
        _push(`<details class="comment-entry" data-v-5cc9fa9e><summary data-v-5cc9fa9e>نوشتن نظر</summary><form data-v-5cc9fa9e><label for="product-comment" data-v-5cc9fa9e>نظر شما دربارهٔ محصول</label><textarea id="product-comment" rows="3" required minlength="20" maxlength="500" aria-describedby="product-comment-help" placeholder="تجربهٔ خود را بنویسید" data-v-5cc9fa9e>${ssrInterpolate(comment.value)}</textarea><p id="product-comment-help" class="hint" data-v-5cc9fa9e>۲۰ تا ۵۰۰ نویسه</p><button type="submit"${ssrIncludeBooleanAttr(submitting.value) ? " disabled" : ""} data-v-5cc9fa9e>${ssrInterpolate(submitting.value ? "در حال ثبت…" : "ثبت نظر")}</button>`);
        if (sent.value) {
          _push(`<p role="status" data-v-5cc9fa9e>نظر شما ثبت شد و پس از تأیید نمایش داده می‌شود.</p>`);
        } else {
          _push(`<!---->`);
        }
        if (error.value) {
          _push(`<p role="alert" class="comment-error" data-v-5cc9fa9e>${ssrInterpolate(error.value)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</form></details>`);
      } else {
        _push(ssrRenderComponent(unref(Pe), {
          href: _ctx.route("login"),
          class: "login-link"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`ورود برای ثبت نظر و امتیاز`);
            } else {
              return [
                createTextVNode("ورود برای ثبت نظر و امتیاز")
              ];
            }
          }),
          _: 1
        }, _parent));
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Home/Comments.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Comments = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-5cc9fa9e"]]);
export {
  Comments as default
};
