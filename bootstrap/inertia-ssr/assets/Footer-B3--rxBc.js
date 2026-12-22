import { computed, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderList } from "vue/server-renderer";
import { n as ne, P as Pe } from "../ssr.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import "./Helper-DTz5p_aX.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
function socialLinks(settings) {
  var _a, _b, _c;
  return [
    { icon: "instagram", name: "اینستاگرام", domain: "https://www.instagram.com/", handle: (_a = settings.instagram) == null ? void 0 : _a.trim().replace(/^@/, "") },
    { icon: "telegram", name: "تلگرام", domain: "https://t.me/", handle: (_b = settings.telegram) == null ? void 0 : _b.trim().replace(/^@/, "") },
    { icon: "whatsapp", name: "واتساپ", domain: "https://wa.me/", handle: (_c = settings.whatsapp) == null ? void 0 : _c.replace(/\D/g, "") }
  ].filter((item) => item.handle).map(({ icon, name, domain, handle }) => ({
    icon,
    name,
    href: domain + encodeURIComponent(handle)
  }));
}
function mapSearchUrl(address) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address);
}
const _sfc_main = {
  __name: "Footer",
  __ssrInlineRender: true,
  props: { settings: { type: Object, required: true } },
  setup(__props) {
    const props = __props;
    const page = ne();
    const socials = computed(() => socialLinks(props.settings));
    const shopLinks = [
      { route: "products.showAll", label: "همهٔ محصولات" },
      { route: "searchPage", label: "جست‌وجوی محصولات" },
      { route: "about-us", label: "دربارهٔ جوانه سبز" },
      { route: "blogs", label: "وبلاگ" }
    ];
    const trust = computed(() => {
      var _a, _b;
      return ((_b = (_a = page.props.site) == null ? void 0 : _a.host) == null ? void 0 : _b.endsWith(".com")) ? { id: 684132, code: "Wt5jPY4YRGXtd0eqqvH07xKke2ZQkncZ" } : { id: 686725, code: "1stzOUDUUtzTIfIzsaXxeSKkT18cPmlb" };
    });
    const trustUrl = computed(() => "https://trustseal.enamad.ir/?id=" + trust.value.id + "&Code=" + trust.value.code);
    const trustLogo = computed(() => "https://trustseal.enamad.ir/logo.aspx?id=" + trust.value.id + "&Code=" + trust.value.code);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "store-footer" }, _attrs))} data-v-f9e1b29f><div class="footer-grid" data-v-f9e1b29f><section class="footer-intro" data-v-f9e1b29f>`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("index"),
        class: "footer-brand"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img${ssrRenderAttr("src", __props.settings.icon || "/images/default/logo.png")} width="54" height="54" alt="" loading="lazy" data-v-f9e1b29f${_scopeId}><strong data-v-f9e1b29f${_scopeId}>جوانه سبز</strong>`);
          } else {
            return [
              createVNode("img", {
                src: __props.settings.icon || "/images/default/logo.png",
                width: "54",
                height: "54",
                alt: "",
                loading: "lazy"
              }, null, 8, ["src"]),
              createVNode("strong", null, "جوانه سبز")
            ];
          }
        }),
        _: 1
      }, _parent));
      if (__props.settings.about) {
        _push(`<p data-v-f9e1b29f>${ssrInterpolate(__props.settings.about)}</p>`);
      } else {
        _push(`<!---->`);
      }
      if (socials.value.length) {
        _push(`<div class="footer-socials" aria-label="شبکه‌های اجتماعی" data-v-f9e1b29f><!--[-->`);
        ssrRenderList(socials.value, (social) => {
          _push(`<a${ssrRenderAttr("href", social.href)}${ssrRenderAttr("aria-label", social.name)}${ssrRenderAttr("title", social.name)} data-v-f9e1b29f>`);
          _push(ssrRenderComponent(_sfc_main$1, {
            name: social.icon,
            class: "size-5",
            "aria-hidden": "true"
          }, null, _parent));
          _push(`</a>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</section><nav aria-label="دسترسی‌های فوتر" data-v-f9e1b29f><h2 class="footer-title" data-v-f9e1b29f>فروشگاه</h2><ul class="footer-links" data-v-f9e1b29f><!--[-->`);
      ssrRenderList(shopLinks, (item) => {
        _push(`<li data-v-f9e1b29f>`);
        _push(ssrRenderComponent(unref(Pe), {
          href: _ctx.route(item.route)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(item.label)}`);
            } else {
              return [
                createTextVNode(toDisplayString(item.label), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--></ul></nav><section data-v-f9e1b29f><h2 class="footer-title" data-v-f9e1b29f>تماس با ما</h2><ul class="footer-links" data-v-f9e1b29f>`);
      if (__props.settings.phone) {
        _push(`<li data-v-f9e1b29f><a${ssrRenderAttr("href", "tel:" + __props.settings.phone)} data-v-f9e1b29f>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "tell",
          class: "size-4 shrink-0",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`<bdi dir="ltr" data-v-f9e1b29f>${ssrInterpolate(__props.settings.phone)}</bdi></a></li>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.settings.email) {
        _push(`<li data-v-f9e1b29f><a${ssrRenderAttr("href", "mailto:" + __props.settings.email)} data-v-f9e1b29f>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "mail",
          class: "size-4 shrink-0",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`<bdi dir="ltr" data-v-f9e1b29f>${ssrInterpolate(__props.settings.email)}</bdi></a></li>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.settings.address) {
        _push(`<li data-v-f9e1b29f><a${ssrRenderAttr("href", unref(mapSearchUrl)(__props.settings.address))} target="_blank" rel="noopener noreferrer" data-v-f9e1b29f>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          name: "location",
          class: "size-4 shrink-0",
          "aria-hidden": "true"
        }, null, _parent));
        _push(` ${ssrInterpolate(__props.settings.address)}</a></li>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<li data-v-f9e1b29f><button type="button" class="footer-message" data-v-f9e1b29f>ارسال پیام</button></li></ul></section><section class="footer-trust" data-v-f9e1b29f><h2 class="footer-title" data-v-f9e1b29f>نماد اعتماد</h2><a${ssrRenderAttr("href", trustUrl.value)} referrerpolicy="origin" target="_blank" rel="noopener" aria-label="استعلام نماد اعتماد جوانه سبز" data-v-f9e1b29f><img${ssrRenderAttr("src", trustLogo.value)}${ssrRenderAttr("code", trust.value.code)} width="72" height="72" alt="نماد اعتماد الکترونیکی" loading="lazy" referrerpolicy="origin" data-v-f9e1b29f></a></section></div><div class="footer-bottom" data-v-f9e1b29f><span data-v-f9e1b29f>فروشگاه محصولات کشاورزی جوانه سبز</span><nav aria-label="شرایط خرید و حریم خصوصی" data-v-f9e1b29f>`);
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("terms-conditions")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`شرایط و خدمات`);
          } else {
            return [
              createTextVNode("شرایط و خدمات")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Pe), {
        href: _ctx.route("privacy-policy")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`حریم خصوصی`);
          } else {
            return [
              createTextVNode("حریم خصوصی")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</nav></div></footer>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Parts/Footer.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Footer = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f9e1b29f"]]);
const Footer$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Footer
}, Symbol.toStringTag, { value: "Module" }));
export {
  Footer as F,
  Footer$1 as a,
  mapSearchUrl as m,
  socialLinks as s
};
