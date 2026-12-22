import { ref, computed, onMounted, onBeforeUnmount, unref, withCtx, createVNode, createTextVNode, openBlock, createBlock, toDisplayString, createCommentVNode, Fragment, renderList, withModifiers, withDirectives, vModelText, useSSRContext, nextTick } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderList, ssrRenderAttr } from "vue/server-renderer";
import axios from "axios";
import { a as useAuthStore, d as de, P as Pe } from "../ssr.js";
import IndexLayout from "./IndexLyout-e-F6fpTo.js";
import _sfc_main$1 from "./svg-component-D8Gz7d17.js";
import DarkLight from "./DarkLight-D4LHBIHJ.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "./Header-B2Y0ZlVF.js";
import "./Helper-DTz5p_aX.js";
import "./Favorite-CTF2i9D1.js";
import "./LandingProductCard-oB2myEtF.js";
import "./useProductFavorites-bB469Xhp.js";
import "./searchResultBox-DOSKBbma.js";
import "./index-BEVRD4t2.js";
import "@vueuse/shared";
import "./navigation-d6MrSvr1.js";
import "./connect-modal-C2j4Kryx.js";
import "./Footer-B3--rxBc.js";
const _sfc_main = {
  __name: "SalesAssistant",
  __ssrInlineRender: true,
  props: { canSend: Boolean, sendTimeoutMs: { type: Number, required: true } },
  setup(__props) {
    const props = __props;
    const auth = useAuthStore();
    const turns = ref([]);
    const before = ref(null);
    const draft = ref("");
    const busy = ref("");
    const failed = ref("");
    const requestId = ref("");
    const expired = ref(false);
    const ready = ref(false);
    const announcement = ref("");
    const scroller = ref(null);
    const composer = ref(null);
    const workspace = ref(null);
    const deleteDialog = ref(null);
    const atLatest = ref(true);
    const requests = new AbortController();
    const last = computed(() => turns.value.at(-1));
    const sending = computed(() => busy.value === "send");
    const number = new Intl.NumberFormat("fa-IR");
    const cartCount = computed(() => auth.Products.reduce((total, item) => total + Number(item.quantity || 0), 0));
    const examples = [
      { label: "برگ‌های گیاه زرد شده", prompt: "برگ‌های گیاه آپارتمانی‌ام زرد شده‌اند. چه چیزهایی را بررسی کنم؟", icon: "show" },
      { label: "به دنبال خاک مناسبم", prompt: "برای انتخاب خاک مناسب گلدان راهنمایی می‌خواهم.", icon: "products" },
      { label: "برای انتخاب کود کمک می‌خوام", prompt: "برای انتخاب کود مناسب گیاهان آپارتمانی چه اطلاعاتی لازم است؟", icon: "magic" }
    ];
    const requestConfig = {
      headers: { Accept: "application/json" },
      signal: requests.signal,
      timeout: 15e3
    };
    function showError(error, fallback) {
      var _a, _b, _c, _d, _e;
      if (requests.signal.aborted) return;
      const status = (_a = error.response) == null ? void 0 : _a.status;
      requestId.value = ((_c = (_b = error.response) == null ? void 0 : _b.headers) == null ? void 0 : _c["x-request-id"]) || "";
      expired.value = [401, 403, 419].includes(status);
      if (expired.value) failed.value = "برای ادامه دوباره وارد حساب خود شوید.";
      else if (status === 429) failed.value = "به سقف ارسال درخواست رسیدید. بعداً دوباره تلاش کنید.";
      else if (status === 409) failed.value = ((_e = (_d = error.response) == null ? void 0 : _d.data) == null ? void 0 : _e.message) || fallback;
      else if (busy.value === "send" && status === 502) failed.value = "پاسخ چابکان در قالب قابل‌خواندن دریافت نشد. می‌توانید همین پیام را دوباره بفرستید.";
      else if (busy.value === "send" && status === 504) failed.value = "مهلت دریافت پاسخ از چابکان تمام شد. می‌توانید همین پیام را دوباره بفرستید.";
      else if (busy.value === "send" && status === 503) failed.value = "دستیار موقتاً در دسترس نیست. کمی بعد همین پیام را دوباره بفرستید.";
      else if (busy.value === "send" && ["ECONNABORTED", "ETIMEDOUT"].includes(error.code)) {
        failed.value = "مرورگر در زمان مقرر پاسخی نگرفت. ارسال دوباره، پاسخ ثبت‌شدهٔ همین پیام را هم بازیابی می‌کند.";
      } else failed.value = fallback;
    }
    async function scrollToLatest() {
      await nextTick();
      if (scroller.value) scroller.value.scrollTop = scroller.value.scrollHeight;
      trackScroll();
    }
    function trackScroll() {
      const pane = scroller.value;
      if (pane) atLatest.value = pane.scrollHeight - pane.clientHeight - pane.scrollTop < 80;
    }
    function fitViewport() {
      const viewport = window.visualViewport;
      if (!viewport || !workspace.value) return;
      const follow = atLatest.value;
      workspace.value.style.setProperty("--visible-height", `${Math.floor(viewport.height)}px`);
      if (follow) void scrollToLatest();
    }
    async function loadHistory(older = false) {
      var _a, _b;
      if (busy.value) return;
      busy.value = "history";
      failed.value = "";
      const previousHeight = ((_a = scroller.value) == null ? void 0 : _a.scrollHeight) ?? 0;
      const previousTop = ((_b = scroller.value) == null ? void 0 : _b.scrollTop) ?? 0;
      try {
        const { data } = await axios.get(route("sales-assistant.history"), {
          ...requestConfig,
          params: older ? { before: before.value } : {}
        });
        turns.value = older ? [...data.turns, ...turns.value] : data.turns;
        before.value = data.before;
        ready.value = true;
        if (older) {
          await nextTick();
          if (scroller.value) scroller.value.scrollTop = scroller.value.scrollHeight - previousHeight + previousTop;
          trackScroll();
        } else {
          await scrollToLatest();
        }
      } catch (error) {
        showError(error, "تاریخچه باز نشد. دوباره تلاش کنید.");
      } finally {
        busy.value = "";
      }
    }
    async function send(retry = null) {
      if (!props.canSend || !ready.value || expired.value || busy.value) return;
      const message = (retry == null ? void 0 : retry.question) ?? draft.value.trim();
      if (!message) return;
      const key = (retry == null ? void 0 : retry.request_key) ?? window.crypto.randomUUID();
      if (!retry) {
        turns.value.push({ request_key: key, question: message, answer: null });
        draft.value = "";
      }
      busy.value = "send";
      announcement.value = "دستیار در حال آماده‌کردن پاسخ است.";
      failed.value = "";
      void scrollToLatest();
      try {
        const { data } = await axios.post(route("sales-assistant.send"), { message, request_key: key }, {
          ...requestConfig,
          timeout: props.sendTimeoutMs
        });
        const position = turns.value.findIndex((turn) => turn.request_key === key);
        if (position >= 0) turns.value.splice(position, 1, data);
        announcement.value = "پاسخ دستیار در گفت‌وگو آماده است.";
        if (atLatest.value) await scrollToLatest();
      } catch (error) {
        announcement.value = "";
        showError(error, "پاسخ آماده نشد. می‌توانید همین پیام را دوباره بفرستید.");
      } finally {
        busy.value = "";
      }
    }
    function chooseExample(example) {
      var _a;
      draft.value = example;
      (_a = composer.value) == null ? void 0 : _a.focus();
    }
    async function clearHistory() {
      var _a;
      if (busy.value) return;
      (_a = deleteDialog.value) == null ? void 0 : _a.close();
      busy.value = "clear";
      failed.value = "";
      try {
        await axios.delete(route("sales-assistant.clear"), requestConfig);
        turns.value = [];
        before.value = null;
        draft.value = "";
      } catch (error) {
        showError(error, "حذف گفت‌وگو انجام نشد. دوباره تلاش کنید.");
      } finally {
        busy.value = "";
      }
    }
    function start() {
      var _a;
      fitViewport();
      (_a = window.visualViewport) == null ? void 0 : _a.addEventListener("resize", fitViewport);
      void loadHistory();
    }
    function stop() {
      var _a;
      (_a = window.visualViewport) == null ? void 0 : _a.removeEventListener("resize", fitViewport);
      requests.abort();
    }
    onMounted(start);
    onBeforeUnmount(stop);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(de), { title: "دستیار خرید جوانه سبز" }, null, _parent));
      _push(ssrRenderComponent(IndexLayout, { conversation: "" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<main class="assistant-page" dir="rtl" data-v-804f8569${_scopeId}><aside class="guide" data-v-804f8569${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("index"),
              class: "guide-home"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<img src="/images/default/logo.png" width="36" height="36" alt="" data-v-804f8569${_scopeId2}> جوانه سبز `);
                } else {
                  return [
                    createVNode("img", {
                      src: "/images/default/logo.png",
                      width: "36",
                      height: "36",
                      alt: ""
                    }),
                    createTextVNode(" جوانه سبز ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="guide-copy" data-v-804f8569${_scopeId}><div class="guide-mark" aria-hidden="true" data-v-804f8569${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "comment",
              class: "size-8"
            }, null, _parent2, _scopeId));
            _push2(`</div><p class="guide-title" data-v-804f8569${_scopeId}>برای گیاه‌تون چه کمکی از دستمون برمیاد؟</p><p data-v-804f8569${_scopeId}>برای شناخت علائم گیاه، انتخاب محصول و روش مصرف از دستیار کمک بگیرید.</p></div>`);
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("cart.show"),
              class: "guide-cart"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, {
                    name: "cart",
                    class: "size-5",
                    "aria-hidden": "true"
                  }, null, _parent3, _scopeId2));
                  _push3(` سبد خرید `);
                  if (cartCount.value) {
                    _push3(`<span class="cart-count" data-v-804f8569${_scopeId2}>${ssrInterpolate(unref(number).format(cartCount.value))}</span>`);
                  } else {
                    _push3(`<!---->`);
                  }
                } else {
                  return [
                    createVNode(_sfc_main$1, {
                      name: "cart",
                      class: "size-5",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" سبد خرید "),
                    cartCount.value ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: "cart-count"
                    }, toDisplayString(unref(number).format(cartCount.value)), 1)) : createCommentVNode("", true)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</aside><section class="chat" aria-labelledby="assistant-heading" data-v-804f8569${_scopeId}><header class="chat-toolbar" data-v-804f8569${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("index"),
              class: "icon-button mobile-action",
              "aria-label": "بازگشت به فروشگاه"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, {
                    name: "arrow-left",
                    class: "size-4 rotate-180",
                    "aria-hidden": "true"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$1, {
                      name: "arrow-left",
                      class: "size-4 rotate-180",
                      "aria-hidden": "true"
                    })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<span class="assistant-avatar toolbar-avatar" aria-hidden="true" data-v-804f8569${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, {
              name: "comment",
              class: "size-5"
            }, null, _parent2, _scopeId));
            _push2(`</span><h1 id="assistant-heading" data-v-804f8569${_scopeId}>دستیار خرید <span data-v-804f8569${_scopeId}>جوانه سبز</span></h1>`);
            _push2(ssrRenderComponent(unref(Pe), {
              href: _ctx.route("cart.show"),
              class: "icon-button mobile-action cart-action",
              "aria-label": cartCount.value ? "سبد خرید، " + unref(number).format(cartCount.value) + " کالا" : "سبد خرید"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, {
                    name: "cart",
                    class: "size-5",
                    "aria-hidden": "true"
                  }, null, _parent3, _scopeId2));
                  if (cartCount.value) {
                    _push3(`<span class="cart-count" aria-hidden="true" data-v-804f8569${_scopeId2}>${ssrInterpolate(unref(number).format(cartCount.value))}</span>`);
                  } else {
                    _push3(`<!---->`);
                  }
                } else {
                  return [
                    createVNode(_sfc_main$1, {
                      name: "cart",
                      class: "size-5",
                      "aria-hidden": "true"
                    }),
                    cartCount.value ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: "cart-count",
                      "aria-hidden": "true"
                    }, toDisplayString(unref(number).format(cartCount.value)), 1)) : createCommentVNode("", true)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(DarkLight, { class: "chat-theme-toggle" }, null, _parent2, _scopeId));
            if (turns.value.length) {
              _push2(`<button type="button" class="icon-button delete-action" aria-label="حذف تاریخچه" title="حذف تاریخچه"${ssrIncludeBooleanAttr(!!busy.value || expired.value) ? " disabled" : ""} data-v-804f8569${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "delete",
                class: "size-5",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(`</button>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</header><div class="transcript-shell" data-v-804f8569${_scopeId}><div class="transcript" tabindex="0" aria-label="پیام‌های گفت‌وگو" data-v-804f8569${_scopeId}><div class="messages" data-v-804f8569${_scopeId}>`);
            if (before.value) {
              _push2(`<button type="button" class="quiet-action older"${ssrIncludeBooleanAttr(!!busy.value) ? " disabled" : ""} data-v-804f8569${_scopeId}>${ssrInterpolate(busy.value === "history" ? "در حال بارگیری…" : "پیام‌های قدیمی‌تر")}</button>`);
            } else {
              _push2(`<!---->`);
            }
            if (!ready.value && !failed.value) {
              _push2(`<div class="welcome loading-state" role="status" data-v-804f8569${_scopeId}><span class="dots" aria-hidden="true" data-v-804f8569${_scopeId}><i data-v-804f8569${_scopeId}></i><i data-v-804f8569${_scopeId}></i><i data-v-804f8569${_scopeId}></i></span> در حال بارگیری گفت‌وگو… </div>`);
            } else {
              _push2(`<!---->`);
            }
            if (ready.value && !turns.value.length) {
              _push2(`<div class="welcome" data-v-804f8569${_scopeId}><span class="assistant-avatar welcome-avatar" aria-hidden="true" data-v-804f8569${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "comment",
                class: "size-8"
              }, null, _parent2, _scopeId));
              _push2(`</span><h2 data-v-804f8569${_scopeId}>سلام! چطور می‌تونم کمک کنم؟</h2><p class="muted" data-v-804f8569${_scopeId}>از گیاه‌تون یا چیزی که دنبالش هستید بگید.</p>`);
              if (__props.canSend) {
                _push2(`<div class="examples" aria-label="پیشنهاد برای شروع گفتگو" data-v-804f8569${_scopeId}><!--[-->`);
                ssrRenderList(examples, (example) => {
                  _push2(`<button type="button"${ssrIncludeBooleanAttr(!!busy.value) ? " disabled" : ""} data-v-804f8569${_scopeId}>`);
                  _push2(ssrRenderComponent(_sfc_main$1, {
                    name: example.icon,
                    class: "size-5",
                    "aria-hidden": "true"
                  }, null, _parent2, _scopeId));
                  _push2(`<span data-v-804f8569${_scopeId}>${ssrInterpolate(example.label)}</span>`);
                  _push2(ssrRenderComponent(_sfc_main$1, {
                    name: "arrow-left",
                    class: "size-3 example-arrow",
                    "aria-hidden": "true"
                  }, null, _parent2, _scopeId));
                  _push2(`</button>`);
                });
                _push2(`<!--]--></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<!--[-->`);
            ssrRenderList(turns.value, (turn) => {
              _push2(`<article class="turn" data-v-804f8569${_scopeId}><div class="bubble question" data-v-804f8569${_scopeId}><span class="sr-only" data-v-804f8569${_scopeId}>شما</span><p dir="auto" data-v-804f8569${_scopeId}>${ssrInterpolate(turn.question)}</p></div><div class="assistant-message" data-v-804f8569${_scopeId}><span class="assistant-avatar message-avatar" aria-hidden="true" data-v-804f8569${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "comment",
                class: "size-4"
              }, null, _parent2, _scopeId));
              _push2(`</span>`);
              if (turn.answer) {
                _push2(`<div class="bubble answer" data-v-804f8569${_scopeId}><span class="sr-only" data-v-804f8569${_scopeId}>دستیار خرید</span><p dir="auto" data-v-804f8569${_scopeId}>${ssrInterpolate(turn.answer)}</p>`);
                if (turn.products.length) {
                  _push2(`<ul class="recommendations" aria-label="محصولات پیشنهادی" data-v-804f8569${_scopeId}><!--[-->`);
                  ssrRenderList(turn.products, (product) => {
                    _push2(`<li class="recommendation" data-v-804f8569${_scopeId}><span class="product-icon" aria-hidden="true" data-v-804f8569${_scopeId}>`);
                    _push2(ssrRenderComponent(_sfc_main$1, {
                      name: "products",
                      class: "size-5"
                    }, null, _parent2, _scopeId));
                    _push2(`</span><div class="product-details" data-v-804f8569${_scopeId}>`);
                    _push2(ssrRenderComponent(unref(Pe), {
                      href: product.url,
                      class: "product-name"
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        if (_push3) {
                          _push3(`${ssrInterpolate(product.name)} ${ssrInterpolate(product.value)}`);
                        } else {
                          return [
                            createTextVNode(toDisplayString(product.name) + " " + toDisplayString(product.value), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent2, _scopeId));
                    if (product.price !== null) {
                      _push2(`<span class="price" data-v-804f8569${_scopeId}>${ssrInterpolate(unref(number).format(product.price))} تومان</span>`);
                    } else {
                      _push2(`<!---->`);
                    }
                    _push2(`</div>`);
                    if (product.available) {
                      _push2(`<button class="primary add-button" type="button"${ssrRenderAttr("aria-label", "افزودن " + product.name + " به سبد")}${ssrIncludeBooleanAttr(!unref(auth).isAuthenticated || expired.value || !!unref(auth).cartBusy["add-" + product.id]) ? " disabled" : ""} data-v-804f8569${_scopeId}>${ssrInterpolate(unref(auth).cartBusy["add-" + product.id] ? "در حال افزودن…" : "افزودن به سبد")}</button>`);
                    } else {
                      _push2(`<span class="muted availability" data-v-804f8569${_scopeId}>فعلاً قابل خرید نیست</span>`);
                    }
                    _push2(`</li>`);
                  });
                  _push2(`<!--]--></ul>`);
                } else {
                  _push2(`<!---->`);
                }
                if (turn.sources.length) {
                  _push2(`<ul class="sources" aria-label="منابع" data-v-804f8569${_scopeId}><!--[-->`);
                  ssrRenderList(turn.sources, (source) => {
                    _push2(`<li data-v-804f8569${_scopeId}><a${ssrRenderAttr("href", source.url)} target="_blank" rel="noopener noreferrer" class="text-link" data-v-804f8569${_scopeId}>${ssrInterpolate(source.title)}</a></li>`);
                  });
                  _push2(`<!--]--></ul>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
              } else {
                _push2(`<div class="bubble pending" data-v-804f8569${_scopeId}>`);
                if (turn === last.value && sending.value) {
                  _push2(`<span class="typing" data-v-804f8569${_scopeId}><span class="dots" aria-hidden="true" data-v-804f8569${_scopeId}><i data-v-804f8569${_scopeId}></i><i data-v-804f8569${_scopeId}></i><i data-v-804f8569${_scopeId}></i></span> در حال آماده‌کردن پاسخ </span>`);
                } else if (turn === last.value && __props.canSend && !expired.value) {
                  _push2(`<button type="button" class="quiet-action"${ssrIncludeBooleanAttr(!!busy.value) ? " disabled" : ""} data-v-804f8569${_scopeId}>ارسال دوبارهٔ همین پیام</button>`);
                } else {
                  _push2(`<span data-v-804f8569${_scopeId}>پاسخی برای این پیام ثبت نشده است.</span>`);
                }
                _push2(`</div>`);
              }
              _push2(`</div></article>`);
            });
            _push2(`<!--]--></div></div>`);
            if (!atLatest.value && turns.value.length) {
              _push2(`<button type="button" class="quiet-action latest" data-v-804f8569${_scopeId}> آخرین پیام <span aria-hidden="true" data-v-804f8569${_scopeId}>↓</span></button>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><p class="sr-only" role="status" data-v-804f8569${_scopeId}>${ssrInterpolate(announcement.value)}</p><div class="chat-bottom" data-v-804f8569${_scopeId}>`);
            if (failed.value) {
              _push2(`<div class="chat-feedback" data-v-804f8569${_scopeId}><p role="alert" data-v-804f8569${_scopeId}>${ssrInterpolate(failed.value)}</p>`);
              if (requestId.value) {
                _push2(`<p class="request-id" data-v-804f8569${_scopeId}>شناسهٔ پیگیری <bdi data-v-804f8569${_scopeId}>${ssrInterpolate(requestId.value)}</bdi></p>`);
              } else {
                _push2(`<!---->`);
              }
              if (expired.value) {
                _push2(ssrRenderComponent(unref(Pe), {
                  href: _ctx.route("login"),
                  class: "quiet-action"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`ورود به حساب`);
                    } else {
                      return [
                        createTextVNode("ورود به حساب")
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else if (!ready.value) {
                _push2(`<button type="button" class="quiet-action" data-v-804f8569${_scopeId}>بارگیری دوباره</button>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            if (__props.canSend && !expired.value) {
              _push2(`<form class="composer" data-v-804f8569${_scopeId}><label class="sr-only" for="assistant-message" data-v-804f8569${_scopeId}>پیام شما</label><div class="compose-row" data-v-804f8569${_scopeId}><textarea id="assistant-message" rows="1" maxlength="1800" dir="auto" placeholder="پیام‌تون رو بنویسید…" aria-describedby="chat-privacy"${ssrIncludeBooleanAttr(!ready.value) ? " readonly" : ""} required data-v-804f8569${_scopeId}>${ssrInterpolate(draft.value)}</textarea><button class="primary send-button" type="submit"${ssrIncludeBooleanAttr(!ready.value || !!busy.value || !draft.value.trim()) ? " disabled" : ""} data-v-804f8569${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$1, {
                name: "arrow-left",
                class: "size-4",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(`<span data-v-804f8569${_scopeId}>ارسال</span></button></div><p id="chat-privacy" class="privacy" data-v-804f8569${_scopeId}> گفتگو ذخیره و برای پاسخ به چابکان ارسال می‌شود. اطلاعات حساس وارد نکنید. `);
              _push2(ssrRenderComponent(unref(Pe), {
                href: _ctx.route("privacy-policy"),
                class: "text-link"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`حریم خصوصی`);
                  } else {
                    return [
                      createTextVNode("حریم خصوصی")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</p></form>`);
            } else if (!__props.canSend) {
              _push2(`<p class="chat-feedback muted" data-v-804f8569${_scopeId}>ارسال پیام موقتاً غیرفعال است.</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></section><dialog class="delete-dialog" aria-labelledby="delete-title" aria-describedby="delete-description" data-v-804f8569${_scopeId}><h2 id="delete-title" data-v-804f8569${_scopeId}>حذف تاریخچهٔ گفت‌وگو</h2><p id="delete-description" data-v-804f8569${_scopeId}>همهٔ پیام‌های این گفت‌وگو از حساب فروشگاه پاک می‌شوند.</p><div class="dialog-actions" data-v-804f8569${_scopeId}><form method="dialog" data-v-804f8569${_scopeId}><button class="quiet-action" autofocus data-v-804f8569${_scopeId}>انصراف</button></form><button type="button" class="primary danger" data-v-804f8569${_scopeId}>حذف تاریخچه</button></div></dialog></main>`);
          } else {
            return [
              createVNode("main", {
                ref_key: "workspace",
                ref: workspace,
                class: "assistant-page",
                dir: "rtl"
              }, [
                createVNode("aside", { class: "guide" }, [
                  createVNode(unref(Pe), {
                    href: _ctx.route("index"),
                    class: "guide-home"
                  }, {
                    default: withCtx(() => [
                      createVNode("img", {
                        src: "/images/default/logo.png",
                        width: "36",
                        height: "36",
                        alt: ""
                      }),
                      createTextVNode(" جوانه سبز ")
                    ]),
                    _: 1
                  }, 8, ["href"]),
                  createVNode("div", { class: "guide-copy" }, [
                    createVNode("div", {
                      class: "guide-mark",
                      "aria-hidden": "true"
                    }, [
                      createVNode(_sfc_main$1, {
                        name: "comment",
                        class: "size-8"
                      })
                    ]),
                    createVNode("p", { class: "guide-title" }, "برای گیاه‌تون چه کمکی از دستمون برمیاد؟"),
                    createVNode("p", null, "برای شناخت علائم گیاه، انتخاب محصول و روش مصرف از دستیار کمک بگیرید.")
                  ]),
                  createVNode(unref(Pe), {
                    href: _ctx.route("cart.show"),
                    class: "guide-cart"
                  }, {
                    default: withCtx(() => [
                      createVNode(_sfc_main$1, {
                        name: "cart",
                        class: "size-5",
                        "aria-hidden": "true"
                      }),
                      createTextVNode(" سبد خرید "),
                      cartCount.value ? (openBlock(), createBlock("span", {
                        key: 0,
                        class: "cart-count"
                      }, toDisplayString(unref(number).format(cartCount.value)), 1)) : createCommentVNode("", true)
                    ]),
                    _: 1
                  }, 8, ["href"])
                ]),
                createVNode("section", {
                  class: "chat",
                  "aria-labelledby": "assistant-heading"
                }, [
                  createVNode("header", { class: "chat-toolbar" }, [
                    createVNode(unref(Pe), {
                      href: _ctx.route("index"),
                      class: "icon-button mobile-action",
                      "aria-label": "بازگشت به فروشگاه"
                    }, {
                      default: withCtx(() => [
                        createVNode(_sfc_main$1, {
                          name: "arrow-left",
                          class: "size-4 rotate-180",
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    }, 8, ["href"]),
                    createVNode("span", {
                      class: "assistant-avatar toolbar-avatar",
                      "aria-hidden": "true"
                    }, [
                      createVNode(_sfc_main$1, {
                        name: "comment",
                        class: "size-5"
                      })
                    ]),
                    createVNode("h1", { id: "assistant-heading" }, [
                      createTextVNode("دستیار خرید "),
                      createVNode("span", null, "جوانه سبز")
                    ]),
                    createVNode(unref(Pe), {
                      href: _ctx.route("cart.show"),
                      class: "icon-button mobile-action cart-action",
                      "aria-label": cartCount.value ? "سبد خرید، " + unref(number).format(cartCount.value) + " کالا" : "سبد خرید"
                    }, {
                      default: withCtx(() => [
                        createVNode(_sfc_main$1, {
                          name: "cart",
                          class: "size-5",
                          "aria-hidden": "true"
                        }),
                        cartCount.value ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "cart-count",
                          "aria-hidden": "true"
                        }, toDisplayString(unref(number).format(cartCount.value)), 1)) : createCommentVNode("", true)
                      ]),
                      _: 1
                    }, 8, ["href", "aria-label"]),
                    createVNode(DarkLight, { class: "chat-theme-toggle" }),
                    turns.value.length ? (openBlock(), createBlock("button", {
                      key: 0,
                      type: "button",
                      class: "icon-button delete-action",
                      "aria-label": "حذف تاریخچه",
                      title: "حذف تاریخچه",
                      disabled: !!busy.value || expired.value,
                      onClick: ($event) => {
                        var _a;
                        return (_a = deleteDialog.value) == null ? void 0 : _a.showModal();
                      }
                    }, [
                      createVNode(_sfc_main$1, {
                        name: "delete",
                        class: "size-5",
                        "aria-hidden": "true"
                      })
                    ], 8, ["disabled", "onClick"])) : createCommentVNode("", true)
                  ]),
                  createVNode("div", { class: "transcript-shell" }, [
                    createVNode("div", {
                      ref_key: "scroller",
                      ref: scroller,
                      class: "transcript",
                      tabindex: "0",
                      "aria-label": "پیام‌های گفت‌وگو",
                      onScrollPassive: trackScroll
                    }, [
                      createVNode("div", { class: "messages" }, [
                        before.value ? (openBlock(), createBlock("button", {
                          key: 0,
                          type: "button",
                          class: "quiet-action older",
                          disabled: !!busy.value,
                          onClick: ($event) => loadHistory(true)
                        }, toDisplayString(busy.value === "history" ? "در حال بارگیری…" : "پیام‌های قدیمی‌تر"), 9, ["disabled", "onClick"])) : createCommentVNode("", true),
                        !ready.value && !failed.value ? (openBlock(), createBlock("div", {
                          key: 1,
                          class: "welcome loading-state",
                          role: "status"
                        }, [
                          createVNode("span", {
                            class: "dots",
                            "aria-hidden": "true"
                          }, [
                            createVNode("i"),
                            createVNode("i"),
                            createVNode("i")
                          ]),
                          createTextVNode(" در حال بارگیری گفت‌وگو… ")
                        ])) : createCommentVNode("", true),
                        ready.value && !turns.value.length ? (openBlock(), createBlock("div", {
                          key: 2,
                          class: "welcome"
                        }, [
                          createVNode("span", {
                            class: "assistant-avatar welcome-avatar",
                            "aria-hidden": "true"
                          }, [
                            createVNode(_sfc_main$1, {
                              name: "comment",
                              class: "size-8"
                            })
                          ]),
                          createVNode("h2", null, "سلام! چطور می‌تونم کمک کنم؟"),
                          createVNode("p", { class: "muted" }, "از گیاه‌تون یا چیزی که دنبالش هستید بگید."),
                          __props.canSend ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "examples",
                            "aria-label": "پیشنهاد برای شروع گفتگو"
                          }, [
                            (openBlock(), createBlock(Fragment, null, renderList(examples, (example) => {
                              return createVNode("button", {
                                key: example.label,
                                type: "button",
                                disabled: !!busy.value,
                                onClick: ($event) => chooseExample(example.prompt)
                              }, [
                                createVNode(_sfc_main$1, {
                                  name: example.icon,
                                  class: "size-5",
                                  "aria-hidden": "true"
                                }, null, 8, ["name"]),
                                createVNode("span", null, toDisplayString(example.label), 1),
                                createVNode(_sfc_main$1, {
                                  name: "arrow-left",
                                  class: "size-3 example-arrow",
                                  "aria-hidden": "true"
                                })
                              ], 8, ["disabled", "onClick"]);
                            }), 64))
                          ])) : createCommentVNode("", true)
                        ])) : createCommentVNode("", true),
                        (openBlock(true), createBlock(Fragment, null, renderList(turns.value, (turn) => {
                          return openBlock(), createBlock("article", {
                            key: turn.request_key,
                            class: "turn"
                          }, [
                            createVNode("div", { class: "bubble question" }, [
                              createVNode("span", { class: "sr-only" }, "شما"),
                              createVNode("p", { dir: "auto" }, toDisplayString(turn.question), 1)
                            ]),
                            createVNode("div", { class: "assistant-message" }, [
                              createVNode("span", {
                                class: "assistant-avatar message-avatar",
                                "aria-hidden": "true"
                              }, [
                                createVNode(_sfc_main$1, {
                                  name: "comment",
                                  class: "size-4"
                                })
                              ]),
                              turn.answer ? (openBlock(), createBlock("div", {
                                key: 0,
                                class: "bubble answer"
                              }, [
                                createVNode("span", { class: "sr-only" }, "دستیار خرید"),
                                createVNode("p", { dir: "auto" }, toDisplayString(turn.answer), 1),
                                turn.products.length ? (openBlock(), createBlock("ul", {
                                  key: 0,
                                  class: "recommendations",
                                  "aria-label": "محصولات پیشنهادی"
                                }, [
                                  (openBlock(true), createBlock(Fragment, null, renderList(turn.products, (product) => {
                                    return openBlock(), createBlock("li", {
                                      key: product.id,
                                      class: "recommendation"
                                    }, [
                                      createVNode("span", {
                                        class: "product-icon",
                                        "aria-hidden": "true"
                                      }, [
                                        createVNode(_sfc_main$1, {
                                          name: "products",
                                          class: "size-5"
                                        })
                                      ]),
                                      createVNode("div", { class: "product-details" }, [
                                        createVNode(unref(Pe), {
                                          href: product.url,
                                          class: "product-name"
                                        }, {
                                          default: withCtx(() => [
                                            createTextVNode(toDisplayString(product.name) + " " + toDisplayString(product.value), 1)
                                          ]),
                                          _: 2
                                        }, 1032, ["href"]),
                                        product.price !== null ? (openBlock(), createBlock("span", {
                                          key: 0,
                                          class: "price"
                                        }, toDisplayString(unref(number).format(product.price)) + " تومان", 1)) : createCommentVNode("", true)
                                      ]),
                                      product.available ? (openBlock(), createBlock("button", {
                                        key: 0,
                                        class: "primary add-button",
                                        type: "button",
                                        "aria-label": "افزودن " + product.name + " به سبد",
                                        disabled: !unref(auth).isAuthenticated || expired.value || !!unref(auth).cartBusy["add-" + product.id],
                                        onClick: ($event) => unref(auth).addToCart(product.id)
                                      }, toDisplayString(unref(auth).cartBusy["add-" + product.id] ? "در حال افزودن…" : "افزودن به سبد"), 9, ["aria-label", "disabled", "onClick"])) : (openBlock(), createBlock("span", {
                                        key: 1,
                                        class: "muted availability"
                                      }, "فعلاً قابل خرید نیست"))
                                    ]);
                                  }), 128))
                                ])) : createCommentVNode("", true),
                                turn.sources.length ? (openBlock(), createBlock("ul", {
                                  key: 1,
                                  class: "sources",
                                  "aria-label": "منابع"
                                }, [
                                  (openBlock(true), createBlock(Fragment, null, renderList(turn.sources, (source) => {
                                    return openBlock(), createBlock("li", {
                                      key: source.url
                                    }, [
                                      createVNode("a", {
                                        href: source.url,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        class: "text-link"
                                      }, toDisplayString(source.title), 9, ["href"])
                                    ]);
                                  }), 128))
                                ])) : createCommentVNode("", true)
                              ])) : (openBlock(), createBlock("div", {
                                key: 1,
                                class: "bubble pending"
                              }, [
                                turn === last.value && sending.value ? (openBlock(), createBlock("span", {
                                  key: 0,
                                  class: "typing"
                                }, [
                                  createVNode("span", {
                                    class: "dots",
                                    "aria-hidden": "true"
                                  }, [
                                    createVNode("i"),
                                    createVNode("i"),
                                    createVNode("i")
                                  ]),
                                  createTextVNode(" در حال آماده‌کردن پاسخ ")
                                ])) : turn === last.value && __props.canSend && !expired.value ? (openBlock(), createBlock("button", {
                                  key: 1,
                                  type: "button",
                                  class: "quiet-action",
                                  disabled: !!busy.value,
                                  onClick: ($event) => send(turn)
                                }, "ارسال دوبارهٔ همین پیام", 8, ["disabled", "onClick"])) : (openBlock(), createBlock("span", { key: 2 }, "پاسخی برای این پیام ثبت نشده است."))
                              ]))
                            ])
                          ]);
                        }), 128))
                      ])
                    ], 544),
                    !atLatest.value && turns.value.length ? (openBlock(), createBlock("button", {
                      key: 0,
                      type: "button",
                      class: "quiet-action latest",
                      onClick: scrollToLatest
                    }, [
                      createTextVNode(" آخرین پیام "),
                      createVNode("span", { "aria-hidden": "true" }, "↓")
                    ])) : createCommentVNode("", true)
                  ]),
                  createVNode("p", {
                    class: "sr-only",
                    role: "status"
                  }, toDisplayString(announcement.value), 1),
                  createVNode("div", { class: "chat-bottom" }, [
                    failed.value ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "chat-feedback"
                    }, [
                      createVNode("p", { role: "alert" }, toDisplayString(failed.value), 1),
                      requestId.value ? (openBlock(), createBlock("p", {
                        key: 0,
                        class: "request-id"
                      }, [
                        createTextVNode("شناسهٔ پیگیری "),
                        createVNode("bdi", null, toDisplayString(requestId.value), 1)
                      ])) : createCommentVNode("", true),
                      expired.value ? (openBlock(), createBlock(unref(Pe), {
                        key: 1,
                        href: _ctx.route("login"),
                        class: "quiet-action"
                      }, {
                        default: withCtx(() => [
                          createTextVNode("ورود به حساب")
                        ]),
                        _: 1
                      }, 8, ["href"])) : !ready.value ? (openBlock(), createBlock("button", {
                        key: 2,
                        type: "button",
                        class: "quiet-action",
                        onClick: ($event) => loadHistory()
                      }, "بارگیری دوباره", 8, ["onClick"])) : createCommentVNode("", true)
                    ])) : createCommentVNode("", true),
                    __props.canSend && !expired.value ? (openBlock(), createBlock("form", {
                      key: 1,
                      class: "composer",
                      onSubmit: withModifiers(($event) => send(), ["prevent"])
                    }, [
                      createVNode("label", {
                        class: "sr-only",
                        for: "assistant-message"
                      }, "پیام شما"),
                      createVNode("div", { class: "compose-row" }, [
                        withDirectives(createVNode("textarea", {
                          id: "assistant-message",
                          ref_key: "composer",
                          ref: composer,
                          "onUpdate:modelValue": ($event) => draft.value = $event,
                          rows: "1",
                          maxlength: "1800",
                          dir: "auto",
                          placeholder: "پیام‌تون رو بنویسید…",
                          "aria-describedby": "chat-privacy",
                          readonly: !ready.value,
                          required: ""
                        }, null, 8, ["onUpdate:modelValue", "readonly"]), [
                          [vModelText, draft.value]
                        ]),
                        createVNode("button", {
                          class: "primary send-button",
                          type: "submit",
                          disabled: !ready.value || !!busy.value || !draft.value.trim()
                        }, [
                          createVNode(_sfc_main$1, {
                            name: "arrow-left",
                            class: "size-4",
                            "aria-hidden": "true"
                          }),
                          createVNode("span", null, "ارسال")
                        ], 8, ["disabled"])
                      ]),
                      createVNode("p", {
                        id: "chat-privacy",
                        class: "privacy"
                      }, [
                        createTextVNode(" گفتگو ذخیره و برای پاسخ به چابکان ارسال می‌شود. اطلاعات حساس وارد نکنید. "),
                        createVNode(unref(Pe), {
                          href: _ctx.route("privacy-policy"),
                          class: "text-link"
                        }, {
                          default: withCtx(() => [
                            createTextVNode("حریم خصوصی")
                          ]),
                          _: 1
                        }, 8, ["href"])
                      ])
                    ], 40, ["onSubmit"])) : !__props.canSend ? (openBlock(), createBlock("p", {
                      key: 2,
                      class: "chat-feedback muted"
                    }, "ارسال پیام موقتاً غیرفعال است.")) : createCommentVNode("", true)
                  ])
                ]),
                createVNode("dialog", {
                  ref_key: "deleteDialog",
                  ref: deleteDialog,
                  class: "delete-dialog",
                  "aria-labelledby": "delete-title",
                  "aria-describedby": "delete-description"
                }, [
                  createVNode("h2", { id: "delete-title" }, "حذف تاریخچهٔ گفت‌وگو"),
                  createVNode("p", { id: "delete-description" }, "همهٔ پیام‌های این گفت‌وگو از حساب فروشگاه پاک می‌شوند."),
                  createVNode("div", { class: "dialog-actions" }, [
                    createVNode("form", { method: "dialog" }, [
                      createVNode("button", {
                        class: "quiet-action",
                        autofocus: ""
                      }, "انصراف")
                    ]),
                    createVNode("button", {
                      type: "button",
                      class: "primary danger",
                      onClick: clearHistory
                    }, "حذف تاریخچه")
                  ])
                ], 512)
              ], 512)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/SalesAssistant.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const SalesAssistant = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-804f8569"]]);
export {
  SalesAssistant as default
};
