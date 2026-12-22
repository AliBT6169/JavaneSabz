import { unref, withCtx, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, Fragment, createCommentVNode, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr } from "vue/server-renderer";
import { d as de, P as Pe } from "../ssr.js";
import _sfc_main$1 from "./Layout-CzG_FDwH.js";
import "node:http";
import "@inertiajs/core";
import "lodash.clonedeep";
import "lodash.isequal";
import "pinia";
import "axios";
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
const _sfc_main = {
  __name: "SalesChats",
  __ssrInlineRender: true,
  props: ["customer", "items", "search"],
  setup(__props) {
    const date = (value) => value ? new Date(value).toLocaleString("fa-IR", {
      dateStyle: "medium",
      timeStyle: "short"
    }) : "";
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(de), { title: "چت دستیار فروش" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<main dir="rtl" class="mx-auto max-w-4xl space-y-5 pb-10 text-sm text-gray-800 dark:text-gray-100"${_scopeId}><h1 class="text-xl font-bold"${_scopeId}>گفتگوهای دستیار فروش</h1>`);
            if (__props.customer) {
              _push2(`<!--[-->`);
              _push2(ssrRenderComponent(unref(Pe), {
                class: "text-emerald-600 dark:text-emerald-300",
                href: _ctx.route("admin.sales-chats.index", { q: __props.search })
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`→ همه گفتگوها`);
                  } else {
                    return [
                      createTextVNode("→ همه گفتگوها")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<h2 class="font-bold"${_scopeId}>${ssrInterpolate(__props.customer.full_name || __props.customer.name)} · ${ssrInterpolate(__props.customer.cellphone)}</h2>`);
              if (__props.items.prev_page_url) {
                _push2(ssrRenderComponent(unref(Pe), {
                  href: __props.items.prev_page_url,
                  class: "block underline"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`پیام‌های قدیمی‌تر`);
                    } else {
                      return [
                        createTextVNode("پیام‌های قدیمی‌تر")
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`<!--[-->`);
              ssrRenderList([...__props.items.data].reverse(), (turn) => {
                _push2(`<article class="space-y-3 leading-7"${_scopeId}><div class="text-center text-xs opacity-70"${_scopeId}>${ssrInterpolate(date(turn.created_at))}</div><div class="ml-auto w-fit max-w-[90%] rounded-2xl rounded-tr-none bg-emerald-700 p-4 text-white"${_scopeId}><strong class="text-xs"${_scopeId}>کاربر</strong><p dir="auto" class="whitespace-pre-wrap break-words"${_scopeId}>${ssrInterpolate(turn.question)}</p></div><div class="mr-auto w-fit max-w-[90%] rounded-2xl rounded-tl-none bg-white p-4 shadow dark:bg-adminColor2"${_scopeId}><strong class="text-xs"${_scopeId}>دستیار فروش</strong><p dir="auto" class="whitespace-pre-wrap break-words"${_scopeId}>${ssrInterpolate(turn.answer ?? "پاسخی ثبت نشده است")}</p></div></article>`);
              });
              _push2(`<!--]--><!--]-->`);
            } else {
              _push2(`<!--[--><form${ssrRenderAttr("action", _ctx.route("admin.sales-chats.index"))} class="flex gap-2"${_scopeId}><input name="q"${ssrRenderAttr("value", __props.search)} maxlength="100" placeholder="نام یا شماره موبایل" aria-label="نام یا شماره موبایل" class="min-w-0 flex-1 rounded-lg border-gray-300 dark:bg-adminColor2"${_scopeId}><button class="rounded-lg bg-emerald-700 px-4 text-white"${_scopeId}>جستجو</button></form><div class="divide-y rounded-xl bg-white shadow dark:bg-adminColor2 dark:divide-gray-600"${_scopeId}><!--[-->`);
              ssrRenderList(__props.items.data, (person) => {
                _push2(ssrRenderComponent(unref(Pe), {
                  key: person.id,
                  href: _ctx.route("admin.sales-chats.index", { user: person.id, q: __props.search }),
                  class: "flex flex-wrap items-center justify-between gap-3 p-4 hover:bg-emerald-500/10"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<div${_scopeId2}><strong${_scopeId2}>${ssrInterpolate(person.full_name || person.name)}</strong><div${_scopeId2}>${ssrInterpolate(person.cellphone)}</div></div><div class="text-xs leading-6"${_scopeId2}>${ssrInterpolate(person.total)} پرسش<div${_scopeId2}>${ssrInterpolate(date(person.last_at))}</div></div>`);
                    } else {
                      return [
                        createVNode("div", null, [
                          createVNode("strong", null, toDisplayString(person.full_name || person.name), 1),
                          createVNode("div", null, toDisplayString(person.cellphone), 1)
                        ]),
                        createVNode("div", { class: "text-xs leading-6" }, [
                          createTextVNode(toDisplayString(person.total) + " پرسش", 1),
                          createVNode("div", null, toDisplayString(date(person.last_at)), 1)
                        ])
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
              });
              _push2(`<!--]--></div>`);
              if (__props.items.prev_page_url) {
                _push2(ssrRenderComponent(unref(Pe), {
                  href: __props.items.prev_page_url,
                  class: "underline"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`صفحه قبل`);
                    } else {
                      return [
                        createTextVNode("صفحه قبل")
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`<!--]-->`);
            }
            if (!__props.items.data.length) {
              _push2(`<p${_scopeId}>گفتگویی پیدا نشد.</p>`);
            } else {
              _push2(`<!---->`);
            }
            if (__props.items.next_page_url) {
              _push2(ssrRenderComponent(unref(Pe), {
                href: __props.items.next_page_url,
                class: "inline-block px-4 underline"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(__props.customer ? "پیام‌های جدیدتر" : "صفحه بعد")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(__props.customer ? "پیام‌های جدیدتر" : "صفحه بعد"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</main>`);
          } else {
            return [
              createVNode("main", {
                dir: "rtl",
                class: "mx-auto max-w-4xl space-y-5 pb-10 text-sm text-gray-800 dark:text-gray-100"
              }, [
                createVNode("h1", { class: "text-xl font-bold" }, "گفتگوهای دستیار فروش"),
                __props.customer ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                  createVNode(unref(Pe), {
                    class: "text-emerald-600 dark:text-emerald-300",
                    href: _ctx.route("admin.sales-chats.index", { q: __props.search })
                  }, {
                    default: withCtx(() => [
                      createTextVNode("→ همه گفتگوها")
                    ]),
                    _: 1
                  }, 8, ["href"]),
                  createVNode("h2", { class: "font-bold" }, toDisplayString(__props.customer.full_name || __props.customer.name) + " · " + toDisplayString(__props.customer.cellphone), 1),
                  __props.items.prev_page_url ? (openBlock(), createBlock(unref(Pe), {
                    key: 0,
                    href: __props.items.prev_page_url,
                    class: "block underline"
                  }, {
                    default: withCtx(() => [
                      createTextVNode("پیام‌های قدیمی‌تر")
                    ]),
                    _: 1
                  }, 8, ["href"])) : createCommentVNode("", true),
                  (openBlock(true), createBlock(Fragment, null, renderList([...__props.items.data].reverse(), (turn) => {
                    return openBlock(), createBlock("article", {
                      key: turn.id,
                      class: "space-y-3 leading-7"
                    }, [
                      createVNode("div", { class: "text-center text-xs opacity-70" }, toDisplayString(date(turn.created_at)), 1),
                      createVNode("div", { class: "ml-auto w-fit max-w-[90%] rounded-2xl rounded-tr-none bg-emerald-700 p-4 text-white" }, [
                        createVNode("strong", { class: "text-xs" }, "کاربر"),
                        createVNode("p", {
                          dir: "auto",
                          class: "whitespace-pre-wrap break-words"
                        }, toDisplayString(turn.question), 1)
                      ]),
                      createVNode("div", { class: "mr-auto w-fit max-w-[90%] rounded-2xl rounded-tl-none bg-white p-4 shadow dark:bg-adminColor2" }, [
                        createVNode("strong", { class: "text-xs" }, "دستیار فروش"),
                        createVNode("p", {
                          dir: "auto",
                          class: "whitespace-pre-wrap break-words"
                        }, toDisplayString(turn.answer ?? "پاسخی ثبت نشده است"), 1)
                      ])
                    ]);
                  }), 128))
                ], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                  createVNode("form", {
                    action: _ctx.route("admin.sales-chats.index"),
                    class: "flex gap-2"
                  }, [
                    createVNode("input", {
                      name: "q",
                      value: __props.search,
                      maxlength: "100",
                      placeholder: "نام یا شماره موبایل",
                      "aria-label": "نام یا شماره موبایل",
                      class: "min-w-0 flex-1 rounded-lg border-gray-300 dark:bg-adminColor2"
                    }, null, 8, ["value"]),
                    createVNode("button", { class: "rounded-lg bg-emerald-700 px-4 text-white" }, "جستجو")
                  ], 8, ["action"]),
                  createVNode("div", { class: "divide-y rounded-xl bg-white shadow dark:bg-adminColor2 dark:divide-gray-600" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(__props.items.data, (person) => {
                      return openBlock(), createBlock(unref(Pe), {
                        key: person.id,
                        href: _ctx.route("admin.sales-chats.index", { user: person.id, q: __props.search }),
                        class: "flex flex-wrap items-center justify-between gap-3 p-4 hover:bg-emerald-500/10"
                      }, {
                        default: withCtx(() => [
                          createVNode("div", null, [
                            createVNode("strong", null, toDisplayString(person.full_name || person.name), 1),
                            createVNode("div", null, toDisplayString(person.cellphone), 1)
                          ]),
                          createVNode("div", { class: "text-xs leading-6" }, [
                            createTextVNode(toDisplayString(person.total) + " پرسش", 1),
                            createVNode("div", null, toDisplayString(date(person.last_at)), 1)
                          ])
                        ]),
                        _: 2
                      }, 1032, ["href"]);
                    }), 128))
                  ]),
                  __props.items.prev_page_url ? (openBlock(), createBlock(unref(Pe), {
                    key: 0,
                    href: __props.items.prev_page_url,
                    class: "underline"
                  }, {
                    default: withCtx(() => [
                      createTextVNode("صفحه قبل")
                    ]),
                    _: 1
                  }, 8, ["href"])) : createCommentVNode("", true)
                ], 64)),
                !__props.items.data.length ? (openBlock(), createBlock("p", { key: 2 }, "گفتگویی پیدا نشد.")) : createCommentVNode("", true),
                __props.items.next_page_url ? (openBlock(), createBlock(unref(Pe), {
                  key: 3,
                  href: __props.items.next_page_url,
                  class: "inline-block px-4 underline"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(__props.customer ? "پیام‌های جدیدتر" : "صفحه بعد"), 1)
                  ]),
                  _: 1
                }, 8, ["href"])) : createCommentVNode("", true)
              ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Admin/pages/SalesChats.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
