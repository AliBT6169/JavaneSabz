import { createServer } from "node:http";
import { createHeadManager, router, mergeDataIntoQueryString, shouldIntercept, setupProgress } from "@inertiajs/core";
import { ref, shallowRef, defineComponent, markRaw, h as h$1, onMounted, onUnmounted, computed, createSSRApp, reactive, watch, toRaw, unref, openBlock, createElementBlock, normalizeStyle, normalizeClass, createBlock, resolveDynamicComponent, mergeProps, withCtx, createTextVNode, toDisplayString, resolveComponent, createCommentVNode, createElementVNode, Fragment, toHandlers, withModifiers, TransitionGroup, renderSlot, renderList, createVNode, getCurrentInstance, inject, nextTick, createApp } from "vue";
import P from "lodash.clonedeep";
import G from "lodash.isequal";
import { renderToString } from "vue/server-renderer";
import { defineStore, createPinia } from "pinia";
import axios$1 from "axios";
var z = { created() {
  if (!this.$options.remember) return;
  Array.isArray(this.$options.remember) && (this.$options.remember = { data: this.$options.remember }), typeof this.$options.remember == "string" && (this.$options.remember = { data: [this.$options.remember] }), typeof this.$options.remember.data == "string" && (this.$options.remember = { data: [this.$options.remember.data] });
  let e2 = this.$options.remember.key instanceof Function ? this.$options.remember.key.call(this) : this.$options.remember.key, t4 = router.restore(e2), n2 = this.$options.remember.data.filter((o2) => !(this[o2] !== null && typeof this[o2] == "object" && this[o2].__rememberable === false)), s2 = (o2) => this[o2] !== null && typeof this[o2] == "object" && typeof this[o2].__remember == "function" && typeof this[o2].__restore == "function";
  n2.forEach((o2) => {
    this[o2] !== void 0 && t4 !== void 0 && t4[o2] !== void 0 && (s2(o2) ? this[o2].__restore(t4[o2]) : this[o2] = t4[o2]), this.$watch(o2, () => {
      router.remember(n2.reduce((l2, u2) => ({ ...l2, [u2]: P(s2(u2) ? this[u2].__remember() : this[u2]) }), {}), e2);
    }, { immediate: true, deep: true });
  });
} }, R$1 = z;
function C(e2, t4) {
  let n2 = typeof e2 == "string" ? e2 : null, s2 = typeof e2 == "string" ? t4 : e2, o2 = n2 ? router.restore(n2) : null, l2 = typeof s2 == "object" ? P(s2) : P(s2()), u2 = null, f2 = null, d2 = (r2) => r2, y2 = reactive({ ...o2 ? o2.data : P(l2), isDirty: false, errors: o2 ? o2.errors : {}, hasErrors: false, processing: false, progress: null, wasSuccessful: false, recentlySuccessful: false, data() {
    return Object.keys(l2).reduce((r2, i2) => (r2[i2] = this[i2], r2), {});
  }, transform(r2) {
    return d2 = r2, this;
  }, defaults(r2, i2) {
    if (typeof s2 == "function") throw new Error("You cannot call `defaults()` when using a function to define your form data.");
    return typeof r2 > "u" ? l2 = this.data() : l2 = Object.assign({}, P(l2), typeof r2 == "string" ? { [r2]: i2 } : r2), this;
  }, reset(...r2) {
    let i2 = typeof s2 == "object" ? P(l2) : P(s2()), a2 = P(i2);
    return r2.length === 0 ? (l2 = a2, Object.assign(this, i2)) : Object.keys(i2).filter((c2) => r2.includes(c2)).forEach((c2) => {
      l2[c2] = a2[c2], this[c2] = i2[c2];
    }), this;
  }, setError(r2, i2) {
    return Object.assign(this.errors, typeof r2 == "string" ? { [r2]: i2 } : r2), this.hasErrors = Object.keys(this.errors).length > 0, this;
  }, clearErrors(...r2) {
    return this.errors = Object.keys(this.errors).reduce((i2, a2) => ({ ...i2, ...r2.length > 0 && !r2.includes(a2) ? { [a2]: this.errors[a2] } : {} }), {}), this.hasErrors = Object.keys(this.errors).length > 0, this;
  }, submit(r2, i2, a2 = {}) {
    let c2 = d2(this.data()), v2 = { ...a2, onCancelToken: (p2) => {
      if (u2 = p2, a2.onCancelToken) return a2.onCancelToken(p2);
    }, onBefore: (p2) => {
      if (this.wasSuccessful = false, this.recentlySuccessful = false, clearTimeout(f2), a2.onBefore) return a2.onBefore(p2);
    }, onStart: (p2) => {
      if (this.processing = true, a2.onStart) return a2.onStart(p2);
    }, onProgress: (p2) => {
      if (this.progress = p2, a2.onProgress) return a2.onProgress(p2);
    }, onSuccess: async (p2) => {
      this.processing = false, this.progress = null, this.clearErrors(), this.wasSuccessful = true, this.recentlySuccessful = true, f2 = setTimeout(() => this.recentlySuccessful = false, 2e3);
      let F = a2.onSuccess ? await a2.onSuccess(p2) : null;
      return l2 = P(this.data()), this.isDirty = false, F;
    }, onError: (p2) => {
      if (this.processing = false, this.progress = null, this.clearErrors().setError(p2), a2.onError) return a2.onError(p2);
    }, onCancel: () => {
      if (this.processing = false, this.progress = null, a2.onCancel) return a2.onCancel();
    }, onFinish: (p2) => {
      if (this.processing = false, this.progress = null, u2 = null, a2.onFinish) return a2.onFinish(p2);
    } };
    r2 === "delete" ? router.delete(i2, { ...v2, data: c2 }) : router[r2](i2, c2, v2);
  }, get(r2, i2) {
    this.submit("get", r2, i2);
  }, post(r2, i2) {
    this.submit("post", r2, i2);
  }, put(r2, i2) {
    this.submit("put", r2, i2);
  }, patch(r2, i2) {
    this.submit("patch", r2, i2);
  }, delete(r2, i2) {
    this.submit("delete", r2, i2);
  }, cancel() {
    u2 && u2.cancel();
  }, __rememberable: n2 === null, __remember() {
    return { data: this.data(), errors: this.errors };
  }, __restore(r2) {
    Object.assign(this, r2.data), this.setError(r2.errors);
  } });
  return watch(y2, (r2) => {
    y2.isDirty = !G(y2.data(), l2), n2 && router.remember(P(r2.__remember()), n2);
  }, { immediate: true, deep: true }), y2;
}
var g$1 = ref(null), m$1 = ref(null), w$1 = shallowRef(null), k$1 = ref(null), O$1 = null, oe = defineComponent({ name: "Inertia", props: { initialPage: { type: Object, required: true }, initialComponent: { type: Object, required: false }, resolveComponent: { type: Function, required: false }, titleCallback: { type: Function, required: false, default: (e2) => e2 }, onHeadUpdate: { type: Function, required: false, default: () => () => {
} } }, setup({ initialPage: e2, initialComponent: t4, resolveComponent: n2, titleCallback: s2, onHeadUpdate: o2 }) {
  g$1.value = t4 ? markRaw(t4) : null, m$1.value = e2, k$1.value = null;
  let l2 = typeof window > "u";
  return O$1 = createHeadManager(l2, s2, o2), l2 || (router.init({ initialPage: e2, resolveComponent: n2, swapComponent: async (u2) => {
    g$1.value = markRaw(u2.component), m$1.value = u2.page, k$1.value = u2.preserveState ? k$1.value : Date.now();
  } }), router.on("navigate", () => O$1.forceUpdate())), () => {
    if (g$1.value) {
      g$1.value.inheritAttrs = !!g$1.value.inheritAttrs;
      let u2 = h$1(g$1.value, { ...m$1.value.props, key: k$1.value });
      return w$1.value && (g$1.value.layout = w$1.value, w$1.value = null), g$1.value.layout ? typeof g$1.value.layout == "function" ? g$1.value.layout(h$1, u2) : (Array.isArray(g$1.value.layout) ? g$1.value.layout : [g$1.value.layout]).concat(u2).reverse().reduce((f2, d2) => (d2.inheritAttrs = !!d2.inheritAttrs, h$1(d2, { ...m$1.value.props }, () => f2))) : u2;
    }
  };
} }), M = oe, N$1 = { install(e2) {
  router.form = C, Object.defineProperty(e2.config.globalProperties, "$inertia", { get: () => router }), Object.defineProperty(e2.config.globalProperties, "$page", { get: () => m$1.value }), Object.defineProperty(e2.config.globalProperties, "$headManager", { get: () => O$1 }), e2.mixin(R$1);
} };
function ne() {
  return reactive({ props: computed(() => {
    var _a;
    return (_a = m$1.value) == null ? void 0 : _a.props;
  }), url: computed(() => {
    var _a;
    return (_a = m$1.value) == null ? void 0 : _a.url;
  }), component: computed(() => {
    var _a;
    return (_a = m$1.value) == null ? void 0 : _a.component;
  }), version: computed(() => {
    var _a;
    return (_a = m$1.value) == null ? void 0 : _a.version;
  }), clearHistory: computed(() => {
    var _a;
    return (_a = m$1.value) == null ? void 0 : _a.clearHistory;
  }), deferredProps: computed(() => {
    var _a;
    return (_a = m$1.value) == null ? void 0 : _a.deferredProps;
  }), mergeProps: computed(() => {
    var _a;
    return (_a = m$1.value) == null ? void 0 : _a.mergeProps;
  }), scrollRegions: computed(() => {
    var _a;
    return (_a = m$1.value) == null ? void 0 : _a.scrollRegions;
  }), rememberedState: computed(() => {
    var _a;
    return (_a = m$1.value) == null ? void 0 : _a.rememberedState;
  }), encryptHistory: computed(() => {
    var _a;
    return (_a = m$1.value) == null ? void 0 : _a.encryptHistory;
  }) });
}
async function L({ id: e2 = "app", resolve: t4, setup: n2, title: s2, progress: o2 = {}, page: l2, render: u2 }) {
  let f2 = typeof window > "u", d2 = f2 ? null : document.getElementById(e2), y2 = l2 || JSON.parse(d2.dataset.page), r2 = (c2) => Promise.resolve(t4(c2)).then((v2) => v2.default || v2), i2 = [], a2 = await Promise.all([r2(y2.component), router.decryptHistory().catch(() => {
  })]).then(([c2]) => n2({ el: d2, App: M, props: { initialPage: y2, initialComponent: c2, resolveComponent: r2, titleCallback: s2, onHeadUpdate: f2 ? (v2) => i2 = v2 : null }, plugin: N$1 }));
  if (!f2 && o2 && setupProgress(o2), f2) {
    let c2 = await u2(createSSRApp({ render: () => h$1("div", { id: e2, "data-page": JSON.stringify(y2), innerHTML: a2 ? u2(a2) : "" }) }));
    return { head: i2, body: c2 };
  }
}
defineComponent({ name: "Deferred", props: { data: { type: [String, Array], required: true } }, render() {
  let e2 = Array.isArray(this.$props.data) ? this.$props.data : [this.$props.data];
  if (!this.$slots.fallback) throw new Error("`<Deferred>` requires a `<template #fallback>` slot");
  return e2.every((t4) => this.$page.props[t4] !== void 0) ? this.$slots.default() : this.$slots.fallback();
} });
var fe = defineComponent({ props: { title: { type: String, required: false } }, data() {
  return { provider: this.$headManager.createProvider() };
}, beforeUnmount() {
  this.provider.disconnect();
}, methods: { isUnaryTag(e2) {
  return ["area", "base", "br", "col", "embed", "hr", "img", "input", "keygen", "link", "meta", "param", "source", "track", "wbr"].indexOf(e2.type) > -1;
}, renderTagStart(e2) {
  e2.props = e2.props || {}, e2.props.inertia = e2.props["head-key"] !== void 0 ? e2.props["head-key"] : "";
  let t4 = Object.keys(e2.props).reduce((n2, s2) => {
    let o2 = e2.props[s2];
    return ["key", "head-key"].includes(s2) ? n2 : o2 === "" ? n2 + ` ${s2}` : n2 + ` ${s2}="${o2}"`;
  }, "");
  return `<${e2.type}${t4}>`;
}, renderTagChildren(e2) {
  return typeof e2.children == "string" ? e2.children : e2.children.reduce((t4, n2) => t4 + this.renderTag(n2), "");
}, isFunctionNode(e2) {
  return typeof e2.type == "function";
}, isComponentNode(e2) {
  return typeof e2.type == "object";
}, isCommentNode(e2) {
  return /(comment|cmt)/i.test(e2.type.toString());
}, isFragmentNode(e2) {
  return /(fragment|fgt|symbol\(\))/i.test(e2.type.toString());
}, isTextNode(e2) {
  return /(text|txt)/i.test(e2.type.toString());
}, renderTag(e2) {
  if (this.isTextNode(e2)) return e2.children;
  if (this.isFragmentNode(e2)) return "";
  if (this.isCommentNode(e2)) return "";
  let t4 = this.renderTagStart(e2);
  return e2.children && (t4 += this.renderTagChildren(e2)), this.isUnaryTag(e2) || (t4 += `</${e2.type}>`), t4;
}, addTitleElement(e2) {
  return this.title && !e2.find((t4) => t4.startsWith("<title")) && e2.push(`<title inertia>${this.title}</title>`), e2;
}, renderNodes(e2) {
  return this.addTitleElement(e2.flatMap((t4) => this.resolveNode(t4)).map((t4) => this.renderTag(t4)).filter((t4) => t4));
}, resolveNode(e2) {
  return this.isFunctionNode(e2) ? this.resolveNode(e2.type()) : this.isComponentNode(e2) ? (console.warn("Using components in the <Head> component is not supported."), []) : this.isTextNode(e2) && e2.children ? e2 : this.isFragmentNode(e2) && e2.children ? e2.children.flatMap((t4) => this.resolveNode(t4)) : this.isCommentNode(e2) ? [] : e2;
} }, render() {
  this.provider.update(this.renderNodes(this.$slots.default ? this.$slots.default() : []));
} }), de = fe;
var be = defineComponent({ name: "Link", props: { as: { type: String, default: "a" }, data: { type: Object, default: () => ({}) }, href: { type: String, required: true }, method: { type: String, default: "get" }, replace: { type: Boolean, default: false }, preserveScroll: { type: Boolean, default: false }, preserveState: { type: Boolean, default: null }, only: { type: Array, default: () => [] }, except: { type: Array, default: () => [] }, headers: { type: Object, default: () => ({}) }, queryStringArrayFormat: { type: String, default: "brackets" }, async: { type: Boolean, default: false }, prefetch: { type: [Boolean, String, Array], default: false }, cacheFor: { type: [Number, String, Array], default: 0 }, onStart: { type: Function, default: (e2) => {
} }, onProgress: { type: Function, default: () => {
} }, onFinish: { type: Function, default: () => {
} }, onBefore: { type: Function, default: () => {
} }, onCancel: { type: Function, default: () => {
} }, onSuccess: { type: Function, default: () => {
} }, onError: { type: Function, default: () => {
} }, onCancelToken: { type: Function, default: () => {
} } }, setup(e2, { slots: t4, attrs: n2 }) {
  let s2 = ref(0), o2 = ref(null), l2 = (() => e2.prefetch === true ? ["hover"] : e2.prefetch === false ? [] : Array.isArray(e2.prefetch) ? e2.prefetch : [e2.prefetch])(), u2 = (() => e2.cacheFor !== 0 ? e2.cacheFor : l2.length === 1 && l2[0] === "click" ? 0 : 3e4)();
  onMounted(() => {
    l2.includes("mount") && p2();
  }), onUnmounted(() => {
    clearTimeout(o2.value);
  });
  let f2 = e2.method.toLowerCase(), d2 = f2 !== "get" ? "button" : e2.as.toLowerCase(), y2 = computed(() => mergeDataIntoQueryString(f2, e2.href || "", e2.data, e2.queryStringArrayFormat)), r2 = computed(() => y2.value[0]), i2 = computed(() => y2.value[1]), a2 = computed(() => ({ a: { href: r2.value }, button: { type: "button" } })), c2 = { data: i2.value, method: f2, replace: e2.replace, preserveScroll: e2.preserveScroll, preserveState: e2.preserveState ?? f2 !== "get", only: e2.only, except: e2.except, headers: e2.headers, async: e2.async }, v2 = { ...c2, onCancelToken: e2.onCancelToken, onBefore: e2.onBefore, onStart: (h2) => {
    s2.value++, e2.onStart(h2);
  }, onProgress: e2.onProgress, onFinish: (h2) => {
    s2.value--, e2.onFinish(h2);
  }, onCancel: e2.onCancel, onSuccess: e2.onSuccess, onError: e2.onError }, p2 = () => {
    router.prefetch(r2.value, c2, { cacheFor: u2 });
  }, F = { onClick: (h2) => {
    shouldIntercept(h2) && (h2.preventDefault(), router.visit(r2.value, v2));
  } }, J = { onMouseenter: () => {
    o2.value = setTimeout(() => {
      p2();
    }, 75);
  }, onMouseleave: () => {
    clearTimeout(o2.value);
  }, onClick: F.onClick }, Y = { onMousedown: (h2) => {
    shouldIntercept(h2) && (h2.preventDefault(), p2());
  }, onMouseup: (h2) => {
    h2.preventDefault(), router.visit(r2.value, v2);
  }, onClick: (h2) => {
    shouldIntercept(h2) && h2.preventDefault();
  } };
  return () => h$1(d2, { ...n2, ...a2.value[d2] || {}, "data-loading": s2.value > 0 ? "" : void 0, ...(() => l2.includes("hover") ? J : l2.includes("click") ? Y : F)() }, t4);
} }), Pe = be;
defineComponent({ name: "WhenVisible", props: { data: { type: [String, Array] }, params: { type: Object }, buffer: { type: Number, default: 0 }, as: { type: String, default: "div" }, always: { type: Boolean, default: false } }, data() {
  return { loaded: false, fetching: false, observer: null };
}, unmounted() {
  var _a;
  (_a = this.observer) == null ? void 0 : _a.disconnect();
}, mounted() {
  this.observer = new IntersectionObserver((e2) => {
    if (!e2[0].isIntersecting || (this.$props.always || this.observer.disconnect(), this.fetching)) return;
    this.fetching = true;
    let t4 = this.getReloadParams();
    router.reload({ ...t4, onStart: (n2) => {
      var _a;
      this.fetching = true, (_a = t4.onStart) == null ? void 0 : _a.call(t4, n2);
    }, onFinish: (n2) => {
      var _a;
      this.loaded = true, this.fetching = false, (_a = t4.onFinish) == null ? void 0 : _a.call(t4, n2);
    } });
  }, { rootMargin: `${this.$props.buffer}px` }), this.observer.observe(this.$el.nextSibling);
}, methods: { getReloadParams() {
  if (this.$props.data) return { only: Array.isArray(this.$props.data) ? this.$props.data : [this.$props.data] };
  if (!this.$props.params) throw new Error("You must provide either a `data` or `params` prop.");
  return this.$props.params;
} }, render() {
  let e2 = [];
  return (this.$props.always || !this.loaded) && e2.push(h$1(this.$props.as)), this.loaded ? this.$slots.default && e2.push(this.$slots.default()) : e2.push(this.$slots.fallback ? this.$slots.fallback() : null), e2;
} });
function t() {
  return t = Object.assign ? Object.assign.bind() : function(t4) {
    for (var e2 = 1; e2 < arguments.length; e2++) {
      var r2 = arguments[e2];
      for (var n2 in r2) ({}).hasOwnProperty.call(r2, n2) && (t4[n2] = r2[n2]);
    }
    return t4;
  }, t.apply(null, arguments);
}
var e = String.prototype.replace, r = /%20/g, n = "RFC3986", o = { default: n, formatters: { RFC1738: function(t4) {
  return e.call(t4, r, "+");
}, RFC3986: function(t4) {
  return String(t4);
} }, RFC1738: "RFC1738", RFC3986: n }, i = Object.prototype.hasOwnProperty, u = Array.isArray, a = function() {
  for (var t4 = [], e2 = 0; e2 < 256; ++e2) t4.push("%" + ((e2 < 16 ? "0" : "") + e2.toString(16)).toUpperCase());
  return t4;
}(), s = function(t4, e2) {
  for (var r2 = e2 && e2.plainObjects ? /* @__PURE__ */ Object.create(null) : {}, n2 = 0; n2 < t4.length; ++n2) void 0 !== t4[n2] && (r2[n2] = t4[n2]);
  return r2;
}, f = { arrayToObject: s, assign: function(t4, e2) {
  return Object.keys(e2).reduce(function(t5, r2) {
    return t5[r2] = e2[r2], t5;
  }, t4);
}, combine: function(t4, e2) {
  return [].concat(t4, e2);
}, compact: function(t4) {
  for (var e2 = [{ obj: { o: t4 }, prop: "o" }], r2 = [], n2 = 0; n2 < e2.length; ++n2) for (var o2 = e2[n2], i2 = o2.obj[o2.prop], a2 = Object.keys(i2), s2 = 0; s2 < a2.length; ++s2) {
    var f2 = a2[s2], c2 = i2[f2];
    "object" == typeof c2 && null !== c2 && -1 === r2.indexOf(c2) && (e2.push({ obj: i2, prop: f2 }), r2.push(c2));
  }
  return function(t5) {
    for (; t5.length > 1; ) {
      var e3 = t5.pop(), r3 = e3.obj[e3.prop];
      if (u(r3)) {
        for (var n3 = [], o3 = 0; o3 < r3.length; ++o3) void 0 !== r3[o3] && n3.push(r3[o3]);
        e3.obj[e3.prop] = n3;
      }
    }
  }(e2), t4;
}, decode: function(t4, e2, r2) {
  var n2 = t4.replace(/\+/g, " ");
  if ("iso-8859-1" === r2) return n2.replace(/%[0-9a-f]{2}/gi, unescape);
  try {
    return decodeURIComponent(n2);
  } catch (t5) {
    return n2;
  }
}, encode: function(t4, e2, r2, n2, i2) {
  if (0 === t4.length) return t4;
  var u2 = t4;
  if ("symbol" == typeof t4 ? u2 = Symbol.prototype.toString.call(t4) : "string" != typeof t4 && (u2 = String(t4)), "iso-8859-1" === r2) return escape(u2).replace(/%u[0-9a-f]{4}/gi, function(t5) {
    return "%26%23" + parseInt(t5.slice(2), 16) + "%3B";
  });
  for (var s2 = "", f2 = 0; f2 < u2.length; ++f2) {
    var c2 = u2.charCodeAt(f2);
    45 === c2 || 46 === c2 || 95 === c2 || 126 === c2 || c2 >= 48 && c2 <= 57 || c2 >= 65 && c2 <= 90 || c2 >= 97 && c2 <= 122 || i2 === o.RFC1738 && (40 === c2 || 41 === c2) ? s2 += u2.charAt(f2) : c2 < 128 ? s2 += a[c2] : c2 < 2048 ? s2 += a[192 | c2 >> 6] + a[128 | 63 & c2] : c2 < 55296 || c2 >= 57344 ? s2 += a[224 | c2 >> 12] + a[128 | c2 >> 6 & 63] + a[128 | 63 & c2] : (c2 = 65536 + ((1023 & c2) << 10 | 1023 & u2.charCodeAt(f2 += 1)), s2 += a[240 | c2 >> 18] + a[128 | c2 >> 12 & 63] + a[128 | c2 >> 6 & 63] + a[128 | 63 & c2]);
  }
  return s2;
}, isBuffer: function(t4) {
  return !(!t4 || "object" != typeof t4 || !(t4.constructor && t4.constructor.isBuffer && t4.constructor.isBuffer(t4)));
}, isRegExp: function(t4) {
  return "[object RegExp]" === Object.prototype.toString.call(t4);
}, maybeMap: function(t4, e2) {
  if (u(t4)) {
    for (var r2 = [], n2 = 0; n2 < t4.length; n2 += 1) r2.push(e2(t4[n2]));
    return r2;
  }
  return e2(t4);
}, merge: function t2(e2, r2, n2) {
  if (!r2) return e2;
  if ("object" != typeof r2) {
    if (u(e2)) e2.push(r2);
    else {
      if (!e2 || "object" != typeof e2) return [e2, r2];
      (n2 && (n2.plainObjects || n2.allowPrototypes) || !i.call(Object.prototype, r2)) && (e2[r2] = true);
    }
    return e2;
  }
  if (!e2 || "object" != typeof e2) return [e2].concat(r2);
  var o2 = e2;
  return u(e2) && !u(r2) && (o2 = s(e2, n2)), u(e2) && u(r2) ? (r2.forEach(function(r3, o3) {
    if (i.call(e2, o3)) {
      var u2 = e2[o3];
      u2 && "object" == typeof u2 && r3 && "object" == typeof r3 ? e2[o3] = t2(u2, r3, n2) : e2.push(r3);
    } else e2[o3] = r3;
  }), e2) : Object.keys(r2).reduce(function(e3, o3) {
    var u2 = r2[o3];
    return e3[o3] = i.call(e3, o3) ? t2(e3[o3], u2, n2) : u2, e3;
  }, o2);
} }, c = Object.prototype.hasOwnProperty, l = { brackets: function(t4) {
  return t4 + "[]";
}, comma: "comma", indices: function(t4, e2) {
  return t4 + "[" + e2 + "]";
}, repeat: function(t4) {
  return t4;
} }, p = Array.isArray, h = String.prototype.split, y = Array.prototype.push, d = function(t4, e2) {
  y.apply(t4, p(e2) ? e2 : [e2]);
}, g = Date.prototype.toISOString, b = o.default, v = { addQueryPrefix: false, allowDots: false, charset: "utf-8", charsetSentinel: false, delimiter: "&", encode: true, encoder: f.encode, encodeValuesOnly: false, format: b, formatter: o.formatters[b], indices: false, serializeDate: function(t4) {
  return g.call(t4);
}, skipNulls: false, strictNullHandling: false }, m = function t3(e2, r2, n2, o2, i2, u2, a2, s2, c2, l2, y2, g2, b2, m2) {
  var j2, w2 = e2;
  if ("function" == typeof a2 ? w2 = a2(r2, w2) : w2 instanceof Date ? w2 = l2(w2) : "comma" === n2 && p(w2) && (w2 = f.maybeMap(w2, function(t4) {
    return t4 instanceof Date ? l2(t4) : t4;
  })), null === w2) {
    if (o2) return u2 && !b2 ? u2(r2, v.encoder, m2, "key", y2) : r2;
    w2 = "";
  }
  if ("string" == typeof (j2 = w2) || "number" == typeof j2 || "boolean" == typeof j2 || "symbol" == typeof j2 || "bigint" == typeof j2 || f.isBuffer(w2)) {
    if (u2) {
      var $2 = b2 ? r2 : u2(r2, v.encoder, m2, "key", y2);
      if ("comma" === n2 && b2) {
        for (var O2 = h.call(String(w2), ","), E2 = "", R2 = 0; R2 < O2.length; ++R2) E2 += (0 === R2 ? "" : ",") + g2(u2(O2[R2], v.encoder, m2, "value", y2));
        return [g2($2) + "=" + E2];
      }
      return [g2($2) + "=" + g2(u2(w2, v.encoder, m2, "value", y2))];
    }
    return [g2(r2) + "=" + g2(String(w2))];
  }
  var S2, x2 = [];
  if (void 0 === w2) return x2;
  if ("comma" === n2 && p(w2)) S2 = [{ value: w2.length > 0 ? w2.join(",") || null : void 0 }];
  else if (p(a2)) S2 = a2;
  else {
    var N2 = Object.keys(w2);
    S2 = s2 ? N2.sort(s2) : N2;
  }
  for (var T2 = 0; T2 < S2.length; ++T2) {
    var k2 = S2[T2], C2 = "object" == typeof k2 && void 0 !== k2.value ? k2.value : w2[k2];
    if (!i2 || null !== C2) {
      var _ = p(w2) ? "function" == typeof n2 ? n2(r2, k2) : r2 : r2 + (c2 ? "." + k2 : "[" + k2 + "]");
      d(x2, t3(C2, _, n2, o2, i2, u2, a2, s2, c2, l2, y2, g2, b2, m2));
    }
  }
  return x2;
}, j = Object.prototype.hasOwnProperty, w = Array.isArray, $ = { allowDots: false, allowPrototypes: false, arrayLimit: 20, charset: "utf-8", charsetSentinel: false, comma: false, decoder: f.decode, delimiter: "&", depth: 5, ignoreQueryPrefix: false, interpretNumericEntities: false, parameterLimit: 1e3, parseArrays: true, plainObjects: false, strictNullHandling: false }, O = function(t4) {
  return t4.replace(/&#(\d+);/g, function(t5, e2) {
    return String.fromCharCode(parseInt(e2, 10));
  });
}, E = function(t4, e2) {
  return t4 && "string" == typeof t4 && e2.comma && t4.indexOf(",") > -1 ? t4.split(",") : t4;
}, R = function(t4, e2, r2, n2) {
  if (t4) {
    var o2 = r2.allowDots ? t4.replace(/\.([^.[]+)/g, "[$1]") : t4, i2 = /(\[[^[\]]*])/g, u2 = r2.depth > 0 && /(\[[^[\]]*])/.exec(o2), a2 = u2 ? o2.slice(0, u2.index) : o2, s2 = [];
    if (a2) {
      if (!r2.plainObjects && j.call(Object.prototype, a2) && !r2.allowPrototypes) return;
      s2.push(a2);
    }
    for (var f2 = 0; r2.depth > 0 && null !== (u2 = i2.exec(o2)) && f2 < r2.depth; ) {
      if (f2 += 1, !r2.plainObjects && j.call(Object.prototype, u2[1].slice(1, -1)) && !r2.allowPrototypes) return;
      s2.push(u2[1]);
    }
    return u2 && s2.push("[" + o2.slice(u2.index) + "]"), function(t5, e3, r3, n3) {
      for (var o3 = n3 ? e3 : E(e3, r3), i3 = t5.length - 1; i3 >= 0; --i3) {
        var u3, a3 = t5[i3];
        if ("[]" === a3 && r3.parseArrays) u3 = [].concat(o3);
        else {
          u3 = r3.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
          var s3 = "[" === a3.charAt(0) && "]" === a3.charAt(a3.length - 1) ? a3.slice(1, -1) : a3, f3 = parseInt(s3, 10);
          r3.parseArrays || "" !== s3 ? !isNaN(f3) && a3 !== s3 && String(f3) === s3 && f3 >= 0 && r3.parseArrays && f3 <= r3.arrayLimit ? (u3 = [])[f3] = o3 : "__proto__" !== s3 && (u3[s3] = o3) : u3 = { 0: o3 };
        }
        o3 = u3;
      }
      return o3;
    }(s2, e2, r2, n2);
  }
}, S = function(t4, e2) {
  var r2 = /* @__PURE__ */ function(t5) {
    return $;
  }();
  if ("" === t4 || null == t4) return r2.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
  for (var n2 = "string" == typeof t4 ? function(t5, e3) {
    var r3, n3 = {}, o3 = (e3.ignoreQueryPrefix ? t5.replace(/^\?/, "") : t5).split(e3.delimiter, Infinity === e3.parameterLimit ? void 0 : e3.parameterLimit), i3 = -1, u3 = e3.charset;
    if (e3.charsetSentinel) for (r3 = 0; r3 < o3.length; ++r3) 0 === o3[r3].indexOf("utf8=") && ("utf8=%E2%9C%93" === o3[r3] ? u3 = "utf-8" : "utf8=%26%2310003%3B" === o3[r3] && (u3 = "iso-8859-1"), i3 = r3, r3 = o3.length);
    for (r3 = 0; r3 < o3.length; ++r3) if (r3 !== i3) {
      var a3, s3, c2 = o3[r3], l2 = c2.indexOf("]="), p2 = -1 === l2 ? c2.indexOf("=") : l2 + 1;
      -1 === p2 ? (a3 = e3.decoder(c2, $.decoder, u3, "key"), s3 = e3.strictNullHandling ? null : "") : (a3 = e3.decoder(c2.slice(0, p2), $.decoder, u3, "key"), s3 = f.maybeMap(E(c2.slice(p2 + 1), e3), function(t6) {
        return e3.decoder(t6, $.decoder, u3, "value");
      })), s3 && e3.interpretNumericEntities && "iso-8859-1" === u3 && (s3 = O(s3)), c2.indexOf("[]=") > -1 && (s3 = w(s3) ? [s3] : s3), n3[a3] = j.call(n3, a3) ? f.combine(n3[a3], s3) : s3;
    }
    return n3;
  }(t4, r2) : t4, o2 = r2.plainObjects ? /* @__PURE__ */ Object.create(null) : {}, i2 = Object.keys(n2), u2 = 0; u2 < i2.length; ++u2) {
    var a2 = i2[u2], s2 = R(a2, n2[a2], r2, "string" == typeof t4);
    o2 = f.merge(o2, s2, r2);
  }
  return f.compact(o2);
};
class x {
  constructor(t4, e2, r2) {
    var n2, o2;
    this.name = t4, this.definition = e2, this.bindings = null != (n2 = e2.bindings) ? n2 : {}, this.wheres = null != (o2 = e2.wheres) ? o2 : {}, this.config = r2;
  }
  get template() {
    const t4 = `${this.origin}/${this.definition.uri}`.replace(/\/+$/, "");
    return "" === t4 ? "/" : t4;
  }
  get origin() {
    return this.config.absolute ? this.definition.domain ? `${this.config.url.match(/^\w+:\/\//)[0]}${this.definition.domain}${this.config.port ? `:${this.config.port}` : ""}` : this.config.url : "";
  }
  get parameterSegments() {
    var t4, e2;
    return null != (t4 = null == (e2 = this.template.match(/{[^}?]+\??}/g)) ? void 0 : e2.map((t5) => ({ name: t5.replace(/{|\??}/g, ""), required: !/\?}$/.test(t5) }))) ? t4 : [];
  }
  matchesUrl(t4) {
    var e2;
    if (!this.definition.methods.includes("GET")) return false;
    const r2 = this.template.replace(/[.*+$()[\]]/g, "\\$&").replace(/(\/?){([^}?]*)(\??)}/g, (t5, e3, r3, n3) => {
      var o3;
      const i3 = `(?<${r3}>${(null == (o3 = this.wheres[r3]) ? void 0 : o3.replace(/(^\^)|(\$$)/g, "")) || "[^/?]+"})`;
      return n3 ? `(${e3}${i3})?` : `${e3}${i3}`;
    }).replace(/^\w+:\/\//, ""), [n2, o2] = t4.replace(/^\w+:\/\//, "").split("?"), i2 = null != (e2 = new RegExp(`^${r2}/?$`).exec(n2)) ? e2 : new RegExp(`^${r2}/?$`).exec(decodeURI(n2));
    if (i2) {
      for (const t5 in i2.groups) i2.groups[t5] = "string" == typeof i2.groups[t5] ? decodeURIComponent(i2.groups[t5]) : i2.groups[t5];
      return { params: i2.groups, query: S(o2) };
    }
    return false;
  }
  compile(t4) {
    return this.parameterSegments.length ? this.template.replace(/{([^}?]+)(\??)}/g, (e2, r2, n2) => {
      var o2, i2;
      if (!n2 && [null, void 0].includes(t4[r2])) throw new Error(`Ziggy error: '${r2}' parameter is required for route '${this.name}'.`);
      if (this.wheres[r2] && !new RegExp(`^${n2 ? `(${this.wheres[r2]})?` : this.wheres[r2]}$`).test(null != (i2 = t4[r2]) ? i2 : "")) throw new Error(`Ziggy error: '${r2}' parameter '${t4[r2]}' does not match required format '${this.wheres[r2]}' for route '${this.name}'.`);
      return encodeURI(null != (o2 = t4[r2]) ? o2 : "").replace(/%7C/g, "|").replace(/%25/g, "%").replace(/\$/g, "%24");
    }).replace(this.config.absolute ? /(\.[^/]+?)(\/\/)/ : /(^)(\/\/)/, "$1/").replace(/\/+$/, "") : this.template;
  }
}
class N extends String {
  constructor(e2, r2, n2 = true, o2) {
    if (super(), this.t = null != o2 ? o2 : "undefined" != typeof Ziggy ? Ziggy : null == globalThis ? void 0 : globalThis.Ziggy, this.t = t({}, this.t, { absolute: n2 }), e2) {
      if (!this.t.routes[e2]) throw new Error(`Ziggy error: route '${e2}' is not in the route list.`);
      this.i = new x(e2, this.t.routes[e2], this.t), this.u = this.l(r2);
    }
  }
  toString() {
    const e2 = Object.keys(this.u).filter((t4) => !this.i.parameterSegments.some(({ name: e3 }) => e3 === t4)).filter((t4) => "_query" !== t4).reduce((e3, r2) => t({}, e3, { [r2]: this.u[r2] }), {});
    return this.i.compile(this.u) + function(t4, e3) {
      var r2, n2 = t4, i2 = function(t5) {
        if (!t5) return v;
        if (null != t5.encoder && "function" != typeof t5.encoder) throw new TypeError("Encoder has to be a function.");
        var e4 = t5.charset || v.charset;
        if (void 0 !== t5.charset && "utf-8" !== t5.charset && "iso-8859-1" !== t5.charset) throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
        var r3 = o.default;
        if (void 0 !== t5.format) {
          if (!c.call(o.formatters, t5.format)) throw new TypeError("Unknown format option provided.");
          r3 = t5.format;
        }
        var n3 = o.formatters[r3], i3 = v.filter;
        return ("function" == typeof t5.filter || p(t5.filter)) && (i3 = t5.filter), { addQueryPrefix: "boolean" == typeof t5.addQueryPrefix ? t5.addQueryPrefix : v.addQueryPrefix, allowDots: void 0 === t5.allowDots ? v.allowDots : !!t5.allowDots, charset: e4, charsetSentinel: "boolean" == typeof t5.charsetSentinel ? t5.charsetSentinel : v.charsetSentinel, delimiter: void 0 === t5.delimiter ? v.delimiter : t5.delimiter, encode: "boolean" == typeof t5.encode ? t5.encode : v.encode, encoder: "function" == typeof t5.encoder ? t5.encoder : v.encoder, encodeValuesOnly: "boolean" == typeof t5.encodeValuesOnly ? t5.encodeValuesOnly : v.encodeValuesOnly, filter: i3, format: r3, formatter: n3, serializeDate: "function" == typeof t5.serializeDate ? t5.serializeDate : v.serializeDate, skipNulls: "boolean" == typeof t5.skipNulls ? t5.skipNulls : v.skipNulls, sort: "function" == typeof t5.sort ? t5.sort : null, strictNullHandling: "boolean" == typeof t5.strictNullHandling ? t5.strictNullHandling : v.strictNullHandling };
      }(e3);
      "function" == typeof i2.filter ? n2 = (0, i2.filter)("", n2) : p(i2.filter) && (r2 = i2.filter);
      var u2 = [];
      if ("object" != typeof n2 || null === n2) return "";
      var a2 = l[e3.arrayFormat in l ? e3.arrayFormat : "indices" in e3 ? e3.indices ? "indices" : "repeat" : "indices"];
      r2 || (r2 = Object.keys(n2)), i2.sort && r2.sort(i2.sort);
      for (var s2 = 0; s2 < r2.length; ++s2) {
        var f2 = r2[s2];
        i2.skipNulls && null === n2[f2] || d(u2, m(n2[f2], f2, a2, i2.strictNullHandling, i2.skipNulls, i2.encode ? i2.encoder : null, i2.filter, i2.sort, i2.allowDots, i2.serializeDate, i2.format, i2.formatter, i2.encodeValuesOnly, i2.charset));
      }
      var h2 = u2.join(i2.delimiter), y2 = true === i2.addQueryPrefix ? "?" : "";
      return i2.charsetSentinel && (y2 += "iso-8859-1" === i2.charset ? "utf8=%26%2310003%3B&" : "utf8=%E2%9C%93&"), h2.length > 0 ? y2 + h2 : "";
    }(t({}, e2, this.u._query), { addQueryPrefix: true, arrayFormat: "indices", encodeValuesOnly: true, skipNulls: true, encoder: (t4, e3) => "boolean" == typeof t4 ? Number(t4) : e3(t4) });
  }
  p(e2) {
    e2 ? this.t.absolute && e2.startsWith("/") && (e2 = this.h().host + e2) : e2 = this.v();
    let r2 = {};
    const [n2, o2] = Object.entries(this.t.routes).find(([t4, n3]) => r2 = new x(t4, n3, this.t).matchesUrl(e2)) || [void 0, void 0];
    return t({ name: n2 }, r2, { route: o2 });
  }
  v() {
    const { host: t4, pathname: e2, search: r2 } = this.h();
    return (this.t.absolute ? t4 + e2 : e2.replace(this.t.url.replace(/^\w*:\/\/[^/]+/, ""), "").replace(/^\/+/, "/")) + r2;
  }
  current(e2, r2) {
    const { name: n2, params: o2, query: i2, route: u2 } = this.p();
    if (!e2) return n2;
    const a2 = new RegExp(`^${e2.replace(/\./g, "\\.").replace(/\*/g, ".*")}$`).test(n2);
    if ([null, void 0].includes(r2) || !a2) return a2;
    const s2 = new x(n2, u2, this.t);
    r2 = this.l(r2, s2);
    const f2 = t({}, o2, i2);
    if (Object.values(r2).every((t4) => !t4) && !Object.values(f2).some((t4) => void 0 !== t4)) return true;
    const c2 = (t4, e3) => Object.entries(t4).every(([t5, r3]) => Array.isArray(r3) && Array.isArray(e3[t5]) ? r3.every((r4) => e3[t5].includes(r4)) : "object" == typeof r3 && "object" == typeof e3[t5] && null !== r3 && null !== e3[t5] ? c2(r3, e3[t5]) : e3[t5] == r3);
    return c2(r2, f2);
  }
  h() {
    var t4, e2, r2, n2, o2, i2;
    const { host: u2 = "", pathname: a2 = "", search: s2 = "" } = "undefined" != typeof window ? window.location : {};
    return { host: null != (t4 = null == (e2 = this.t.location) ? void 0 : e2.host) ? t4 : u2, pathname: null != (r2 = null == (n2 = this.t.location) ? void 0 : n2.pathname) ? r2 : a2, search: null != (o2 = null == (i2 = this.t.location) ? void 0 : i2.search) ? o2 : s2 };
  }
  get params() {
    const { params: e2, query: r2 } = this.p();
    return t({}, e2, r2);
  }
  get routeParams() {
    return this.p().params;
  }
  get queryParams() {
    return this.p().query;
  }
  has(t4) {
    return this.t.routes.hasOwnProperty(t4);
  }
  l(e2 = {}, r2 = this.i) {
    null != e2 || (e2 = {}), e2 = ["string", "number"].includes(typeof e2) ? [e2] : e2;
    const n2 = r2.parameterSegments.filter(({ name: t4 }) => !this.t.defaults[t4]);
    return Array.isArray(e2) ? e2 = e2.reduce((e3, r3, o2) => t({}, e3, n2[o2] ? { [n2[o2].name]: r3 } : "object" == typeof r3 ? r3 : { [r3]: "" }), {}) : 1 !== n2.length || e2[n2[0].name] || !e2.hasOwnProperty(Object.values(r2.bindings)[0]) && !e2.hasOwnProperty("id") || (e2 = { [n2[0].name]: e2 }), t({}, this.m(r2), this.j(e2, r2));
  }
  m(e2) {
    return e2.parameterSegments.filter(({ name: t4 }) => this.t.defaults[t4]).reduce((e3, { name: r2 }, n2) => t({}, e3, { [r2]: this.t.defaults[r2] }), {});
  }
  j(e2, { bindings: r2, parameterSegments: n2 }) {
    return Object.entries(e2).reduce((e3, [o2, i2]) => {
      if (!i2 || "object" != typeof i2 || Array.isArray(i2) || !n2.some(({ name: t4 }) => t4 === o2)) return t({}, e3, { [o2]: i2 });
      if (!i2.hasOwnProperty(r2[o2])) {
        if (!i2.hasOwnProperty("id")) throw new Error(`Ziggy error: object passed as '${o2}' parameter is missing route model binding key '${r2[o2]}'.`);
        r2[o2] = "id";
      }
      return t({}, e3, { [o2]: i2[r2[o2]] });
    }, {});
  }
  valueOf() {
    return this.toString();
  }
}
function T(t4, e2, r2, n2) {
  const o2 = new N(t4, e2, r2, n2);
  return t4 ? o2.toString() : o2;
}
const k = { install(t4, e2) {
  const r2 = (t5, r3, n2, o2 = e2) => T(t5, r3, n2, o2);
  parseInt(t4.version) > 2 ? (t4.config.globalProperties.route = r2, t4.provide("route", r2)) : t4.mixin({ methods: { route: r2 } });
} };
async function resolvePageComponent(path, pages2) {
  for (const p2 of Array.isArray(path) ? path : [path]) {
    const page = pages2[p2];
    if (typeof page === "undefined") {
      continue;
    }
    return typeof page === "function" ? page() : page;
  }
  throw new Error(`Page not found: ${path}`);
}
var __defProp = Object.defineProperty;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a2, b2) => {
  for (var prop in b2 || (b2 = {}))
    if (__hasOwnProp.call(b2, prop))
      __defNormalProp(a2, prop, b2[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b2)) {
      if (__propIsEnum.call(b2, prop))
        __defNormalProp(a2, prop, b2[prop]);
    }
  return a2;
};
var isFunction = (value) => typeof value === "function";
var isString = (value) => typeof value === "string";
var isNonEmptyString = (value) => isString(value) && value.trim().length > 0;
var isNumber = (value) => typeof value === "number";
var isUndefined = (value) => typeof value === "undefined";
var isObject = (value) => typeof value === "object" && value !== null;
var isJSX = (obj) => hasProp(obj, "tag") && isNonEmptyString(obj.tag);
var isTouchEvent = (event) => window.TouchEvent && event instanceof TouchEvent;
var isToastComponent = (obj) => hasProp(obj, "component") && isToastContent(obj.component);
var isVueComponent = (c2) => isFunction(c2) || isObject(c2);
var isToastContent = (obj) => !isUndefined(obj) && (isString(obj) || isVueComponent(obj) || isToastComponent(obj));
var isDOMRect = (obj) => isObject(obj) && ["height", "width", "right", "left", "top", "bottom"].every((p2) => isNumber(obj[p2]));
var hasProp = (obj, propKey) => (isObject(obj) || isFunction(obj)) && propKey in obj;
var getId = /* @__PURE__ */ ((i2) => () => i2++)(0);
function getX(event) {
  return isTouchEvent(event) ? event.targetTouches[0].clientX : event.clientX;
}
function getY(event) {
  return isTouchEvent(event) ? event.targetTouches[0].clientY : event.clientY;
}
var removeElement = (el) => {
  if (!isUndefined(el.remove)) {
    el.remove();
  } else if (el.parentNode) {
    el.parentNode.removeChild(el);
  }
};
var getVueComponentFromObj = (obj) => {
  if (isToastComponent(obj)) {
    return getVueComponentFromObj(obj.component);
  }
  if (isJSX(obj)) {
    return defineComponent({
      render() {
        return obj;
      }
    });
  }
  return typeof obj === "string" ? obj : toRaw(unref(obj));
};
var normalizeToastComponent = (obj) => {
  if (typeof obj === "string") {
    return obj;
  }
  const props = hasProp(obj, "props") && isObject(obj.props) ? obj.props : {};
  const listeners = hasProp(obj, "listeners") && isObject(obj.listeners) ? obj.listeners : {};
  return { component: getVueComponentFromObj(obj), props, listeners };
};
var isBrowser = () => typeof window !== "undefined";
var EventBus = class {
  constructor() {
    this.allHandlers = {};
  }
  getHandlers(eventType) {
    return this.allHandlers[eventType] || [];
  }
  on(eventType, handler) {
    const handlers = this.getHandlers(eventType);
    handlers.push(handler);
    this.allHandlers[eventType] = handlers;
  }
  off(eventType, handler) {
    const handlers = this.getHandlers(eventType);
    handlers.splice(handlers.indexOf(handler) >>> 0, 1);
  }
  emit(eventType, event) {
    const handlers = this.getHandlers(eventType);
    handlers.forEach((handler) => handler(event));
  }
};
var isEventBusInterface = (e2) => ["on", "off", "emit"].every((f2) => hasProp(e2, f2) && isFunction(e2[f2]));
var TYPE;
(function(TYPE2) {
  TYPE2["SUCCESS"] = "success";
  TYPE2["ERROR"] = "error";
  TYPE2["WARNING"] = "warning";
  TYPE2["INFO"] = "info";
  TYPE2["DEFAULT"] = "default";
})(TYPE || (TYPE = {}));
var POSITION;
(function(POSITION2) {
  POSITION2["TOP_LEFT"] = "top-left";
  POSITION2["TOP_CENTER"] = "top-center";
  POSITION2["TOP_RIGHT"] = "top-right";
  POSITION2["BOTTOM_LEFT"] = "bottom-left";
  POSITION2["BOTTOM_CENTER"] = "bottom-center";
  POSITION2["BOTTOM_RIGHT"] = "bottom-right";
})(POSITION || (POSITION = {}));
var EVENTS;
(function(EVENTS2) {
  EVENTS2["ADD"] = "add";
  EVENTS2["DISMISS"] = "dismiss";
  EVENTS2["UPDATE"] = "update";
  EVENTS2["CLEAR"] = "clear";
  EVENTS2["UPDATE_DEFAULTS"] = "update_defaults";
})(EVENTS || (EVENTS = {}));
var VT_NAMESPACE = "Vue-Toastification";
var COMMON = {
  type: {
    type: String,
    default: TYPE.DEFAULT
  },
  classNames: {
    type: [String, Array],
    default: () => []
  },
  trueBoolean: {
    type: Boolean,
    default: true
  }
};
var ICON = {
  type: COMMON.type,
  customIcon: {
    type: [String, Boolean, Object, Function],
    default: true
  }
};
var CLOSE_BUTTON = {
  component: {
    type: [String, Object, Function, Boolean],
    default: "button"
  },
  classNames: COMMON.classNames,
  showOnHover: {
    type: Boolean,
    default: false
  },
  ariaLabel: {
    type: String,
    default: "close"
  }
};
var PROGRESS_BAR = {
  timeout: {
    type: [Number, Boolean],
    default: 5e3
  },
  hideProgressBar: {
    type: Boolean,
    default: false
  },
  isRunning: {
    type: Boolean,
    default: false
  }
};
var TRANSITION = {
  transition: {
    type: [Object, String],
    default: `${VT_NAMESPACE}__bounce`
  }
};
var CORE_TOAST = {
  position: {
    type: String,
    default: POSITION.TOP_RIGHT
  },
  draggable: COMMON.trueBoolean,
  draggablePercent: {
    type: Number,
    default: 0.6
  },
  pauseOnFocusLoss: COMMON.trueBoolean,
  pauseOnHover: COMMON.trueBoolean,
  closeOnClick: COMMON.trueBoolean,
  timeout: PROGRESS_BAR.timeout,
  hideProgressBar: PROGRESS_BAR.hideProgressBar,
  toastClassName: COMMON.classNames,
  bodyClassName: COMMON.classNames,
  icon: ICON.customIcon,
  closeButton: CLOSE_BUTTON.component,
  closeButtonClassName: CLOSE_BUTTON.classNames,
  showCloseButtonOnHover: CLOSE_BUTTON.showOnHover,
  accessibility: {
    type: Object,
    default: () => ({
      toastRole: "alert",
      closeButtonLabel: "close"
    })
  },
  rtl: {
    type: Boolean,
    default: false
  },
  eventBus: {
    type: Object,
    required: false,
    default: () => new EventBus()
  }
};
var TOAST = {
  id: {
    type: [String, Number],
    required: true,
    default: 0
  },
  type: COMMON.type,
  content: {
    type: [String, Object, Function],
    required: true,
    default: ""
  },
  onClick: {
    type: Function,
    default: void 0
  },
  onClose: {
    type: Function,
    default: void 0
  }
};
var CONTAINER = {
  container: {
    type: [
      Object,
      Function
    ],
    default: () => document.body
  },
  newestOnTop: COMMON.trueBoolean,
  maxToasts: {
    type: Number,
    default: 20
  },
  transition: TRANSITION.transition,
  toastDefaults: Object,
  filterBeforeCreate: {
    type: Function,
    default: (toast) => toast
  },
  filterToasts: {
    type: Function,
    default: (toasts) => toasts
  },
  containerClassName: COMMON.classNames,
  onMounted: Function,
  shareAppContext: [Boolean, Object]
};
var propValidators_default = {
  CORE_TOAST,
  TOAST,
  CONTAINER,
  PROGRESS_BAR,
  ICON,
  TRANSITION,
  CLOSE_BUTTON
};
var VtProgressBar_default = defineComponent({
  name: "VtProgressBar",
  props: propValidators_default.PROGRESS_BAR,
  data() {
    return {
      hasClass: true
    };
  },
  computed: {
    style() {
      return {
        animationDuration: `${this.timeout}ms`,
        animationPlayState: this.isRunning ? "running" : "paused",
        opacity: this.hideProgressBar ? 0 : 1
      };
    },
    cpClass() {
      return this.hasClass ? `${VT_NAMESPACE}__progress-bar` : "";
    }
  },
  watch: {
    timeout() {
      this.hasClass = false;
      this.$nextTick(() => this.hasClass = true);
    }
  },
  mounted() {
    this.$el.addEventListener("animationend", this.animationEnded);
  },
  beforeUnmount() {
    this.$el.removeEventListener("animationend", this.animationEnded);
  },
  methods: {
    animationEnded() {
      this.$emit("close-toast");
    }
  }
});
function render$1(_ctx, _cache) {
  return openBlock(), createElementBlock("div", {
    style: normalizeStyle(_ctx.style),
    class: normalizeClass(_ctx.cpClass)
  }, null, 6);
}
VtProgressBar_default.render = render$1;
var VtProgressBar_default2 = VtProgressBar_default;
var VtCloseButton_default = defineComponent({
  name: "VtCloseButton",
  props: propValidators_default.CLOSE_BUTTON,
  computed: {
    buttonComponent() {
      if (this.component !== false) {
        return getVueComponentFromObj(this.component);
      }
      return "button";
    },
    classes() {
      const classes = [`${VT_NAMESPACE}__close-button`];
      if (this.showOnHover) {
        classes.push("show-on-hover");
      }
      return classes.concat(this.classNames);
    }
  }
});
var _hoisted_1 = /* @__PURE__ */ createTextVNode(" × ");
function render2(_ctx, _cache) {
  return openBlock(), createBlock(resolveDynamicComponent(_ctx.buttonComponent), mergeProps({
    "aria-label": _ctx.ariaLabel,
    class: _ctx.classes
  }, _ctx.$attrs), {
    default: withCtx(() => [
      _hoisted_1
    ]),
    _: 1
  }, 16, ["aria-label", "class"]);
}
VtCloseButton_default.render = render2;
var VtCloseButton_default2 = VtCloseButton_default;
var VtSuccessIcon_default = {};
var _hoisted_12 = {
  "aria-hidden": "true",
  focusable: "false",
  "data-prefix": "fas",
  "data-icon": "check-circle",
  class: "svg-inline--fa fa-check-circle fa-w-16",
  role: "img",
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 512"
};
var _hoisted_2 = /* @__PURE__ */ createElementVNode("path", {
  fill: "currentColor",
  d: "M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"
}, null, -1);
var _hoisted_3 = [
  _hoisted_2
];
function render3(_ctx, _cache) {
  return openBlock(), createElementBlock("svg", _hoisted_12, _hoisted_3);
}
VtSuccessIcon_default.render = render3;
var VtSuccessIcon_default2 = VtSuccessIcon_default;
var VtInfoIcon_default = {};
var _hoisted_13 = {
  "aria-hidden": "true",
  focusable: "false",
  "data-prefix": "fas",
  "data-icon": "info-circle",
  class: "svg-inline--fa fa-info-circle fa-w-16",
  role: "img",
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 512"
};
var _hoisted_22 = /* @__PURE__ */ createElementVNode("path", {
  fill: "currentColor",
  d: "M256 8C119.043 8 8 119.083 8 256c0 136.997 111.043 248 248 248s248-111.003 248-248C504 119.083 392.957 8 256 8zm0 110c23.196 0 42 18.804 42 42s-18.804 42-42 42-42-18.804-42-42 18.804-42 42-42zm56 254c0 6.627-5.373 12-12 12h-88c-6.627 0-12-5.373-12-12v-24c0-6.627 5.373-12 12-12h12v-64h-12c-6.627 0-12-5.373-12-12v-24c0-6.627 5.373-12 12-12h64c6.627 0 12 5.373 12 12v100h12c6.627 0 12 5.373 12 12v24z"
}, null, -1);
var _hoisted_32 = [
  _hoisted_22
];
function render4(_ctx, _cache) {
  return openBlock(), createElementBlock("svg", _hoisted_13, _hoisted_32);
}
VtInfoIcon_default.render = render4;
var VtInfoIcon_default2 = VtInfoIcon_default;
var VtWarningIcon_default = {};
var _hoisted_14 = {
  "aria-hidden": "true",
  focusable: "false",
  "data-prefix": "fas",
  "data-icon": "exclamation-circle",
  class: "svg-inline--fa fa-exclamation-circle fa-w-16",
  role: "img",
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 512"
};
var _hoisted_23 = /* @__PURE__ */ createElementVNode("path", {
  fill: "currentColor",
  d: "M504 256c0 136.997-111.043 248-248 248S8 392.997 8 256C8 119.083 119.043 8 256 8s248 111.083 248 248zm-248 50c-25.405 0-46 20.595-46 46s20.595 46 46 46 46-20.595 46-46-20.595-46-46-46zm-43.673-165.346l7.418 136c.347 6.364 5.609 11.346 11.982 11.346h48.546c6.373 0 11.635-4.982 11.982-11.346l7.418-136c.375-6.874-5.098-12.654-11.982-12.654h-63.383c-6.884 0-12.356 5.78-11.981 12.654z"
}, null, -1);
var _hoisted_33 = [
  _hoisted_23
];
function render5(_ctx, _cache) {
  return openBlock(), createElementBlock("svg", _hoisted_14, _hoisted_33);
}
VtWarningIcon_default.render = render5;
var VtWarningIcon_default2 = VtWarningIcon_default;
var VtErrorIcon_default = {};
var _hoisted_15 = {
  "aria-hidden": "true",
  focusable: "false",
  "data-prefix": "fas",
  "data-icon": "exclamation-triangle",
  class: "svg-inline--fa fa-exclamation-triangle fa-w-18",
  role: "img",
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 576 512"
};
var _hoisted_24 = /* @__PURE__ */ createElementVNode("path", {
  fill: "currentColor",
  d: "M569.517 440.013C587.975 472.007 564.806 512 527.94 512H48.054c-36.937 0-59.999-40.055-41.577-71.987L246.423 23.985c18.467-32.009 64.72-31.951 83.154 0l239.94 416.028zM288 354c-25.405 0-46 20.595-46 46s20.595 46 46 46 46-20.595 46-46-20.595-46-46-46zm-43.673-165.346l7.418 136c.347 6.364 5.609 11.346 11.982 11.346h48.546c6.373 0 11.635-4.982 11.982-11.346l7.418-136c.375-6.874-5.098-12.654-11.982-12.654h-63.383c-6.884 0-12.356 5.78-11.981 12.654z"
}, null, -1);
var _hoisted_34 = [
  _hoisted_24
];
function render6(_ctx, _cache) {
  return openBlock(), createElementBlock("svg", _hoisted_15, _hoisted_34);
}
VtErrorIcon_default.render = render6;
var VtErrorIcon_default2 = VtErrorIcon_default;
var VtIcon_default = defineComponent({
  name: "VtIcon",
  props: propValidators_default.ICON,
  computed: {
    customIconChildren() {
      return hasProp(this.customIcon, "iconChildren") ? this.trimValue(this.customIcon.iconChildren) : "";
    },
    customIconClass() {
      if (isString(this.customIcon)) {
        return this.trimValue(this.customIcon);
      } else if (hasProp(this.customIcon, "iconClass")) {
        return this.trimValue(this.customIcon.iconClass);
      }
      return "";
    },
    customIconTag() {
      if (hasProp(this.customIcon, "iconTag")) {
        return this.trimValue(this.customIcon.iconTag, "i");
      }
      return "i";
    },
    hasCustomIcon() {
      return this.customIconClass.length > 0;
    },
    component() {
      if (this.hasCustomIcon) {
        return this.customIconTag;
      }
      if (isToastContent(this.customIcon)) {
        return getVueComponentFromObj(this.customIcon);
      }
      return this.iconTypeComponent;
    },
    iconTypeComponent() {
      const types = {
        [TYPE.DEFAULT]: VtInfoIcon_default2,
        [TYPE.INFO]: VtInfoIcon_default2,
        [TYPE.SUCCESS]: VtSuccessIcon_default2,
        [TYPE.ERROR]: VtErrorIcon_default2,
        [TYPE.WARNING]: VtWarningIcon_default2
      };
      return types[this.type];
    },
    iconClasses() {
      const classes = [`${VT_NAMESPACE}__icon`];
      if (this.hasCustomIcon) {
        return classes.concat(this.customIconClass);
      }
      return classes;
    }
  },
  methods: {
    trimValue(value, empty = "") {
      return isNonEmptyString(value) ? value.trim() : empty;
    }
  }
});
function render7(_ctx, _cache) {
  return openBlock(), createBlock(resolveDynamicComponent(_ctx.component), {
    class: normalizeClass(_ctx.iconClasses)
  }, {
    default: withCtx(() => [
      createTextVNode(toDisplayString(_ctx.customIconChildren), 1)
    ]),
    _: 1
  }, 8, ["class"]);
}
VtIcon_default.render = render7;
var VtIcon_default2 = VtIcon_default;
var VtToast_default = defineComponent({
  name: "VtToast",
  components: { ProgressBar: VtProgressBar_default2, CloseButton: VtCloseButton_default2, Icon: VtIcon_default2 },
  inheritAttrs: false,
  props: Object.assign({}, propValidators_default.CORE_TOAST, propValidators_default.TOAST),
  data() {
    const data = {
      isRunning: true,
      disableTransitions: false,
      beingDragged: false,
      dragStart: 0,
      dragPos: { x: 0, y: 0 },
      dragRect: {}
    };
    return data;
  },
  computed: {
    classes() {
      const classes = [
        `${VT_NAMESPACE}__toast`,
        `${VT_NAMESPACE}__toast--${this.type}`,
        `${this.position}`
      ].concat(this.toastClassName);
      if (this.disableTransitions) {
        classes.push("disable-transition");
      }
      if (this.rtl) {
        classes.push(`${VT_NAMESPACE}__toast--rtl`);
      }
      return classes;
    },
    bodyClasses() {
      const classes = [
        `${VT_NAMESPACE}__toast-${isString(this.content) ? "body" : "component-body"}`
      ].concat(this.bodyClassName);
      return classes;
    },
    draggableStyle() {
      if (this.dragStart === this.dragPos.x) {
        return {};
      } else if (this.beingDragged) {
        return {
          transform: `translateX(${this.dragDelta}px)`,
          opacity: 1 - Math.abs(this.dragDelta / this.removalDistance)
        };
      } else {
        return {
          transition: "transform 0.2s, opacity 0.2s",
          transform: "translateX(0)",
          opacity: 1
        };
      }
    },
    dragDelta() {
      return this.beingDragged ? this.dragPos.x - this.dragStart : 0;
    },
    removalDistance() {
      if (isDOMRect(this.dragRect)) {
        return (this.dragRect.right - this.dragRect.left) * this.draggablePercent;
      }
      return 0;
    }
  },
  mounted() {
    if (this.draggable) {
      this.draggableSetup();
    }
    if (this.pauseOnFocusLoss) {
      this.focusSetup();
    }
  },
  beforeUnmount() {
    if (this.draggable) {
      this.draggableCleanup();
    }
    if (this.pauseOnFocusLoss) {
      this.focusCleanup();
    }
  },
  methods: {
    hasProp,
    getVueComponentFromObj,
    closeToast() {
      this.eventBus.emit(EVENTS.DISMISS, this.id);
    },
    clickHandler() {
      if (this.onClick) {
        this.onClick(this.closeToast);
      }
      if (this.closeOnClick) {
        if (!this.beingDragged || this.dragStart === this.dragPos.x) {
          this.closeToast();
        }
      }
    },
    timeoutHandler() {
      this.closeToast();
    },
    hoverPause() {
      if (this.pauseOnHover) {
        this.isRunning = false;
      }
    },
    hoverPlay() {
      if (this.pauseOnHover) {
        this.isRunning = true;
      }
    },
    focusPause() {
      this.isRunning = false;
    },
    focusPlay() {
      this.isRunning = true;
    },
    focusSetup() {
      addEventListener("blur", this.focusPause);
      addEventListener("focus", this.focusPlay);
    },
    focusCleanup() {
      removeEventListener("blur", this.focusPause);
      removeEventListener("focus", this.focusPlay);
    },
    draggableSetup() {
      const element = this.$el;
      element.addEventListener("touchstart", this.onDragStart, {
        passive: true
      });
      element.addEventListener("mousedown", this.onDragStart);
      addEventListener("touchmove", this.onDragMove, { passive: false });
      addEventListener("mousemove", this.onDragMove);
      addEventListener("touchend", this.onDragEnd);
      addEventListener("mouseup", this.onDragEnd);
    },
    draggableCleanup() {
      const element = this.$el;
      element.removeEventListener("touchstart", this.onDragStart);
      element.removeEventListener("mousedown", this.onDragStart);
      removeEventListener("touchmove", this.onDragMove);
      removeEventListener("mousemove", this.onDragMove);
      removeEventListener("touchend", this.onDragEnd);
      removeEventListener("mouseup", this.onDragEnd);
    },
    onDragStart(event) {
      this.beingDragged = true;
      this.dragPos = { x: getX(event), y: getY(event) };
      this.dragStart = getX(event);
      this.dragRect = this.$el.getBoundingClientRect();
    },
    onDragMove(event) {
      if (this.beingDragged) {
        event.preventDefault();
        if (this.isRunning) {
          this.isRunning = false;
        }
        this.dragPos = { x: getX(event), y: getY(event) };
      }
    },
    onDragEnd() {
      if (this.beingDragged) {
        if (Math.abs(this.dragDelta) >= this.removalDistance) {
          this.disableTransitions = true;
          this.$nextTick(() => this.closeToast());
        } else {
          setTimeout(() => {
            this.beingDragged = false;
            if (isDOMRect(this.dragRect) && this.pauseOnHover && this.dragRect.bottom >= this.dragPos.y && this.dragPos.y >= this.dragRect.top && this.dragRect.left <= this.dragPos.x && this.dragPos.x <= this.dragRect.right) {
              this.isRunning = false;
            } else {
              this.isRunning = true;
            }
          });
        }
      }
    }
  }
});
var _hoisted_16 = ["role"];
function render8(_ctx, _cache) {
  const _component_Icon = resolveComponent("Icon");
  const _component_CloseButton = resolveComponent("CloseButton");
  const _component_ProgressBar = resolveComponent("ProgressBar");
  return openBlock(), createElementBlock("div", {
    class: normalizeClass(_ctx.classes),
    style: normalizeStyle(_ctx.draggableStyle),
    onClick: _cache[0] || (_cache[0] = (...args) => _ctx.clickHandler && _ctx.clickHandler(...args)),
    onMouseenter: _cache[1] || (_cache[1] = (...args) => _ctx.hoverPause && _ctx.hoverPause(...args)),
    onMouseleave: _cache[2] || (_cache[2] = (...args) => _ctx.hoverPlay && _ctx.hoverPlay(...args))
  }, [
    _ctx.icon ? (openBlock(), createBlock(_component_Icon, {
      key: 0,
      "custom-icon": _ctx.icon,
      type: _ctx.type
    }, null, 8, ["custom-icon", "type"])) : createCommentVNode("v-if", true),
    createElementVNode("div", {
      role: _ctx.accessibility.toastRole || "alert",
      class: normalizeClass(_ctx.bodyClasses)
    }, [
      typeof _ctx.content === "string" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
        createTextVNode(toDisplayString(_ctx.content), 1)
      ], 2112)) : (openBlock(), createBlock(resolveDynamicComponent(_ctx.getVueComponentFromObj(_ctx.content)), mergeProps({
        key: 1,
        "toast-id": _ctx.id
      }, _ctx.hasProp(_ctx.content, "props") ? _ctx.content.props : {}, toHandlers(_ctx.hasProp(_ctx.content, "listeners") ? _ctx.content.listeners : {}), { onCloseToast: _ctx.closeToast }), null, 16, ["toast-id", "onCloseToast"]))
    ], 10, _hoisted_16),
    !!_ctx.closeButton ? (openBlock(), createBlock(_component_CloseButton, {
      key: 1,
      component: _ctx.closeButton,
      "class-names": _ctx.closeButtonClassName,
      "show-on-hover": _ctx.showCloseButtonOnHover,
      "aria-label": _ctx.accessibility.closeButtonLabel,
      onClick: withModifiers(_ctx.closeToast, ["stop"])
    }, null, 8, ["component", "class-names", "show-on-hover", "aria-label", "onClick"])) : createCommentVNode("v-if", true),
    _ctx.timeout ? (openBlock(), createBlock(_component_ProgressBar, {
      key: 2,
      "is-running": _ctx.isRunning,
      "hide-progress-bar": _ctx.hideProgressBar,
      timeout: _ctx.timeout,
      onCloseToast: _ctx.timeoutHandler
    }, null, 8, ["is-running", "hide-progress-bar", "timeout", "onCloseToast"])) : createCommentVNode("v-if", true)
  ], 38);
}
VtToast_default.render = render8;
var VtToast_default2 = VtToast_default;
var VtTransition_default = defineComponent({
  name: "VtTransition",
  props: propValidators_default.TRANSITION,
  emits: ["leave"],
  methods: {
    hasProp,
    leave(el) {
      if (el instanceof HTMLElement) {
        el.style.left = el.offsetLeft + "px";
        el.style.top = el.offsetTop + "px";
        el.style.width = getComputedStyle(el).width;
        el.style.position = "absolute";
      }
    }
  }
});
function render9(_ctx, _cache) {
  return openBlock(), createBlock(TransitionGroup, {
    tag: "div",
    "enter-active-class": _ctx.transition.enter ? _ctx.transition.enter : `${_ctx.transition}-enter-active`,
    "move-class": _ctx.transition.move ? _ctx.transition.move : `${_ctx.transition}-move`,
    "leave-active-class": _ctx.transition.leave ? _ctx.transition.leave : `${_ctx.transition}-leave-active`,
    onLeave: _ctx.leave
  }, {
    default: withCtx(() => [
      renderSlot(_ctx.$slots, "default")
    ]),
    _: 3
  }, 8, ["enter-active-class", "move-class", "leave-active-class", "onLeave"]);
}
VtTransition_default.render = render9;
var VtTransition_default2 = VtTransition_default;
var VtToastContainer_default = defineComponent({
  name: "VueToastification",
  devtools: {
    hide: true
  },
  components: { Toast: VtToast_default2, VtTransition: VtTransition_default2 },
  props: Object.assign({}, propValidators_default.CORE_TOAST, propValidators_default.CONTAINER, propValidators_default.TRANSITION),
  data() {
    const data = {
      count: 0,
      positions: Object.values(POSITION),
      toasts: {},
      defaults: {}
    };
    return data;
  },
  computed: {
    toastArray() {
      return Object.values(this.toasts);
    },
    filteredToasts() {
      return this.defaults.filterToasts(this.toastArray);
    }
  },
  beforeMount() {
    const events = this.eventBus;
    events.on(EVENTS.ADD, this.addToast);
    events.on(EVENTS.CLEAR, this.clearToasts);
    events.on(EVENTS.DISMISS, this.dismissToast);
    events.on(EVENTS.UPDATE, this.updateToast);
    events.on(EVENTS.UPDATE_DEFAULTS, this.updateDefaults);
    this.defaults = this.$props;
  },
  mounted() {
    this.setup(this.container);
  },
  methods: {
    async setup(container) {
      if (isFunction(container)) {
        container = await container();
      }
      removeElement(this.$el);
      container.appendChild(this.$el);
    },
    setToast(props) {
      if (!isUndefined(props.id)) {
        this.toasts[props.id] = props;
      }
    },
    addToast(params) {
      params.content = normalizeToastComponent(params.content);
      const props = Object.assign({}, this.defaults, params.type && this.defaults.toastDefaults && this.defaults.toastDefaults[params.type], params);
      const toast = this.defaults.filterBeforeCreate(props, this.toastArray);
      toast && this.setToast(toast);
    },
    dismissToast(id) {
      const toast = this.toasts[id];
      if (!isUndefined(toast) && !isUndefined(toast.onClose)) {
        toast.onClose();
      }
      delete this.toasts[id];
    },
    clearToasts() {
      Object.keys(this.toasts).forEach((id) => {
        this.dismissToast(id);
      });
    },
    getPositionToasts(position) {
      const toasts = this.filteredToasts.filter((toast) => toast.position === position).slice(0, this.defaults.maxToasts);
      return this.defaults.newestOnTop ? toasts.reverse() : toasts;
    },
    updateDefaults(update) {
      if (!isUndefined(update.container)) {
        this.setup(update.container);
      }
      this.defaults = Object.assign({}, this.defaults, update);
    },
    updateToast({
      id,
      options,
      create
    }) {
      if (this.toasts[id]) {
        if (options.timeout && options.timeout === this.toasts[id].timeout) {
          options.timeout++;
        }
        this.setToast(Object.assign({}, this.toasts[id], options));
      } else if (create) {
        this.addToast(Object.assign({}, { id }, options));
      }
    },
    getClasses(position) {
      const classes = [`${VT_NAMESPACE}__container`, position];
      return classes.concat(this.defaults.containerClassName);
    }
  }
});
function render10(_ctx, _cache) {
  const _component_Toast = resolveComponent("Toast");
  const _component_VtTransition = resolveComponent("VtTransition");
  return openBlock(), createElementBlock("div", null, [
    (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.positions, (pos) => {
      return openBlock(), createElementBlock("div", { key: pos }, [
        createVNode(_component_VtTransition, {
          transition: _ctx.defaults.transition,
          class: normalizeClass(_ctx.getClasses(pos))
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.getPositionToasts(pos), (toast) => {
              return openBlock(), createBlock(_component_Toast, mergeProps({
                key: toast.id
              }, toast), null, 16);
            }), 128))
          ]),
          _: 2
        }, 1032, ["transition", "class"])
      ]);
    }), 128))
  ]);
}
VtToastContainer_default.render = render10;
var VtToastContainer_default2 = VtToastContainer_default;
var buildInterface = (globalOptions = {}, mountContainer = true) => {
  const events = globalOptions.eventBus = globalOptions.eventBus || new EventBus();
  if (mountContainer) {
    nextTick(() => {
      const app = createApp(VtToastContainer_default2, __spreadValues({}, globalOptions));
      const component = app.mount(document.createElement("div"));
      const onMounted2 = globalOptions.onMounted;
      if (!isUndefined(onMounted2)) {
        onMounted2(component, app);
      }
      if (globalOptions.shareAppContext) {
        const baseApp = globalOptions.shareAppContext;
        if (baseApp === true) {
          console.warn(`[${VT_NAMESPACE}] App to share context with was not provided.`);
        } else {
          app._context.components = baseApp._context.components;
          app._context.directives = baseApp._context.directives;
          app._context.mixins = baseApp._context.mixins;
          app._context.provides = baseApp._context.provides;
          app.config.globalProperties = baseApp.config.globalProperties;
        }
      }
    });
  }
  const toast = (content, options) => {
    const props = Object.assign({}, { id: getId(), type: TYPE.DEFAULT }, options, {
      content
    });
    events.emit(EVENTS.ADD, props);
    return props.id;
  };
  toast.clear = () => events.emit(EVENTS.CLEAR, void 0);
  toast.updateDefaults = (update) => {
    events.emit(EVENTS.UPDATE_DEFAULTS, update);
  };
  toast.dismiss = (id) => {
    events.emit(EVENTS.DISMISS, id);
  };
  function updateToast(id, { content, options }, create = false) {
    const opt = Object.assign({}, options, { content });
    events.emit(EVENTS.UPDATE, {
      id,
      options: opt,
      create
    });
  }
  toast.update = updateToast;
  toast.success = (content, options) => toast(content, Object.assign({}, options, { type: TYPE.SUCCESS }));
  toast.info = (content, options) => toast(content, Object.assign({}, options, { type: TYPE.INFO }));
  toast.error = (content, options) => toast(content, Object.assign({}, options, { type: TYPE.ERROR }));
  toast.warning = (content, options) => toast(content, Object.assign({}, options, { type: TYPE.WARNING }));
  return toast;
};
var createMockToastInterface = () => {
  const toast = () => console.warn(`[${VT_NAMESPACE}] This plugin does not support SSR!`);
  return new Proxy(toast, {
    get() {
      return toast;
    }
  });
};
function createToastInterface(optionsOrEventBus) {
  if (!isBrowser()) {
    return createMockToastInterface();
  }
  if (isEventBusInterface(optionsOrEventBus)) {
    return buildInterface({ eventBus: optionsOrEventBus }, false);
  }
  return buildInterface(optionsOrEventBus, true);
}
var toastInjectionKey = Symbol("VueToastification");
var globalEventBus = new EventBus();
var useToast = (eventBus) => {
  const toast = getCurrentInstance() ? inject(toastInjectionKey, void 0) : void 0;
  return toast ? toast : createToastInterface(globalEventBus);
};
const useAdminStore = defineStore("admin", {
  state: () => ({
    SideBar: true,
    Page: "AdminDashboard",
    PageIndexTop: 16,
    Notifications: {},
    searchWord: ""
  }),
  actions: {
    setNotifications(notifications) {
      this.Notifications = notifications;
    },
    sideBarSelector(name, index) {
      this.Page = name;
      this.PageIndexTop = (index - 1) * 80 + 16;
    },
    logout() {
      this.SideBar = true;
      this.Page = "AdminDashboard";
      this.PageIndexTop = 16;
      this.Notifications = {};
    }
  },
  persist: { pick: ["SideBar", "Page", "PageIndexTop"] }
});
function errorMessage(error) {
  var _a, _b, _c, _d;
  const data = (_a = error == null ? void 0 : error.response) == null ? void 0 : _a.data;
  const first = (data == null ? void 0 : data.errors) && Object.values(data.errors).flat()[0];
  const message = first || (data == null ? void 0 : data.message) || "ارتباط با سرور برقرار نشد؛ دوباره تلاش کنید.";
  const id = (_c = (_b = error == null ? void 0 : error.response) == null ? void 0 : _b.headers) == null ? void 0 : _c["x-request-id"];
  return ((_d = error == null ? void 0 : error.response) == null ? void 0 : _d.status) >= 500 && id ? `${message} (پیگیری: ${id})` : message;
}
const useAuthStore = defineStore("auth", {
  state: () => ({ user: null, Products: [], Orders: [], Transactions: [], WishList: [], isAuthenticated: false, Time: 0, cartBusy: {}, checkoutOrderId: null, checkoutError: "" }),
  actions: {
    setUser(user) {
      if (!user) {
        this.logout();
        return;
      }
      this.user = user;
      this.Products = Object.values(user.user_buy_cart || []);
      this.Orders = Object.values(user.user_orders || []);
      this.Transactions = Object.values(user.user_transactions || []);
      this.WishList = Object.values(user.user_wish_list || []);
      this.isAuthenticated = true;
      this.Time = Date.now();
    },
    async productIncrement(index, id) {
      return this.changeQuantity(id, 1);
    },
    async productDecrement(index, id) {
      return this.changeQuantity(id, -1);
    },
    async changeQuantity(id, delta) {
      if (this.cartBusy[id]) return false;
      this.cartBusy[id] = true;
      try {
        const { data } = await axios$1.post(route(delta > 0 ? "BuyCart.CartItemIncrement" : "BuyCart.CartItemDecrement", id));
        const item = this.Products.find((item2) => item2.id === id);
        if (data === "deleted") this.Products = this.Products.filter((item2) => item2.id !== id);
        else if (item) item.quantity += delta;
        return true;
      } catch (error) {
        useToast().error(errorMessage(error));
        return false;
      } finally {
        delete this.cartBusy[id];
      }
    },
    async deleteItemFromCart(index, id) {
      if (this.cartBusy[id]) return false;
      this.cartBusy[id] = true;
      try {
        await axios$1.delete(route("BuyCart.deleteItemFromCart", id));
        this.Products = this.Products.filter((item) => item.id !== id);
        return true;
      } catch (error) {
        useToast().error(errorMessage(error));
        return false;
      } finally {
        delete this.cartBusy[id];
      }
    },
    async addToCart(id) {
      if (!this.isAuthenticated) {
        window.location.assign(route("login"));
        return false;
      }
      const key = `add-${id}`;
      if (this.cartBusy[key]) return false;
      this.cartBusy[key] = true;
      try {
        const { data } = await axios$1.post(route("BuyCart.adToBuyCart", id));
        if (data.method === "increment") {
          const item = this.Products.find((item2) => item2.id === data.data);
          if (item) item.quantity++;
        } else this.Products.push(data.data[0]);
        useToast().success("سبد خرید به‌روز شد.");
        return true;
      } catch (error) {
        useToast().error(errorMessage(error));
        return false;
      } finally {
        delete this.cartBusy[key];
      }
    },
    async likeOrUnLike(product_id, liked) {
      if (!this.isAuthenticated) {
        window.location.assign(route("login"));
        return liked;
      }
      try {
        if (liked) {
          await axios$1.delete(route("wishlist.destroy", [product_id, this.user.id]));
          this.WishList = this.WishList.filter((item) => item.product.id !== product_id);
        } else {
          const { data } = await axios$1.post(route("wishlist.store", [product_id, this.user.id]));
          if (!this.WishList.some((item) => item.product.id === product_id)) this.WishList.push({ product: data });
        }
        return !liked;
      } catch (error) {
        useToast().error(errorMessage(error));
        return liked;
      }
    },
    async informationUpdate(form) {
      const payload = new FormData();
      for (const [key, value] of Object.entries({ ...form, marketing_sms_consent: form.marketing_sms_consent ? "1" : "0" })) {
        if (value !== null && value !== void 0) payload.append(key, value);
      }
      try {
        const { data } = await axios$1.post(route("user.update"), payload);
        this.setUser(data.data);
        useToast().success("اطلاعات ذخیره شد.");
        return true;
      } catch (error) {
        useToast().error(errorMessage(error));
        return false;
      }
    },
    async orderMaker() {
      if (this.cartBusy.checkout) return false;
      this.cartBusy.checkout = true;
      this.checkoutOrderId = null;
      this.checkoutError = "";
      try {
        const { data, headers } = await axios$1.post(route("BuyCart.completePayment"));
        this.setUser({ ...this.user, user_orders: data, user_buy_cart: [] });
        this.checkoutOrderId = headers["x-checkout-order-id"] ?? null;
        return true;
      } catch (error) {
        this.checkoutError = errorMessage(error);
        return false;
      } finally {
        delete this.cartBusy.checkout;
      }
    },
    async coupon_checker(coupon_code, order_id = -1) {
      try {
        const { data } = await axios$1.post(route("CouponChecker"), { id: order_id, coupon_code });
        this.Orders = data;
        return true;
      } catch (error) {
        useToast().error(errorMessage(error));
        return false;
      }
    },
    toastMessage(method = "", message = "") {
      const toast = useToast();
      if (["error", "success", "warning"].includes(method)) toast[method](message);
      else toast(message);
    },
    logout() {
      useAdminStore().$reset();
      this.$reset();
      if (typeof localStorage !== "undefined") ["auth", "index", "search", "admin"].forEach((key) => localStorage.removeItem(key));
    }
  }
});
const useIndexStore = defineStore("index", {
  state: () => ({
    Products: null,
    ProductShowData: null,
    modal: false,
    Settings: {
      type: Object
    }
  }),
  actions: {
    setData(data) {
      this.Products = data;
    },
    setSetting(setting) {
      this.Settings = setting;
    },
    setProductData(data) {
      this.ProductShowData = data;
    },
    async productShow(id) {
      const data = ref();
      await axios.get(route("getProductData", { "id": id })).then((res) => {
        data.value = res.data;
      }).catch((err) => {
        data.value = err;
      });
      return data.value;
    },
    async updateProductData() {
      await axios.get(route("getProductData", this.ProductShowData.data.id)).then((res) => {
        this.ProductShowData = res.data;
      }).catch((err) => {
      });
    }
  },
  persist: false
});
const pages = /* @__PURE__ */ Object.assign({ "./Pages/404.vue": () => import("./assets/404-B71cY3Wu.js"), "./Pages/About-Us.vue": () => import("./assets/About-Us-CJg8cuK0.js"), "./Pages/Admin/Components/Admin-Address.vue": () => import("./assets/Admin-Address-DKbBU7uZ.js"), "./Pages/Admin/Components/Admin-Button.vue": () => import("./assets/Admin-Button-BJNHb7jI.js"), "./Pages/Admin/Components/AdminActiveDeActiveInput.vue": () => import("./assets/AdminActiveDeActiveInput-CpPYXX90.js"), "./Pages/Admin/Components/AdminCreateButton.vue": () => import("./assets/AdminCreateButton-Dd0r4X3q.js"), "./Pages/Admin/Components/AdminDataList.vue": () => import("./assets/AdminDataList-Bgb17DEx.js"), "./Pages/Admin/Components/AdminHeader.vue": () => import("./assets/AdminHeader-BQnq3nTG.js"), "./Pages/Admin/Components/AdminIndexSearch.vue": () => import("./assets/AdminIndexSearch-B0t_0o4T.js"), "./Pages/Admin/Components/AdminInput.vue": () => import("./assets/AdminInput-B_6PSwEv.js"), "./Pages/Admin/Components/AdminOrderItem.vue": () => import("./assets/AdminOrderItem-CpmF8Y0j.js"), "./Pages/Admin/Components/AdminOrderItemsModal.vue": () => import("./assets/AdminOrderItemsModal-D7hNibk8.js"), "./Pages/Admin/Components/AdminPageShower.vue": () => import("./assets/AdminPageShower-B1D20jaV.js"), "./Pages/Admin/Components/AdminPagination.vue": () => import("./assets/AdminPagination-wkFLXFvP.js"), "./Pages/Admin/Components/AdminPictureInput.vue": () => import("./assets/AdminPictureInput-CGXGd8j2.js"), "./Pages/Admin/Components/AdminSearch.vue": () => import("./assets/AdminSearch-DgISZKpy.js"), "./Pages/Admin/Components/AdminSidbarItem.vue": () => import("./assets/AdminSidbarItem-BL4pCIjw.js"), "./Pages/Admin/Components/AdminSideBar.vue": () => import("./assets/AdminSideBar-CP-7sOni.js"), "./Pages/Admin/Components/AdminStatusInput.vue": () => import("./assets/AdminStatusInput-NQ5OtZaO.js"), "./Pages/Admin/Components/AdminTextArea.vue": () => import("./assets/AdminTextArea-BptYrQik.js"), "./Pages/Admin/Components/AttributeBrandItem.vue": () => import("./assets/AttributeBrandItem-CYqIvYXJ.js"), "./Pages/Admin/Components/AttributeCategoryItem.vue": () => import("./assets/AttributeCategoryItem-B-cl3_NN.js"), "./Pages/Admin/Components/AttributeConnectionItem.vue": () => import("./assets/AttributeConnectionItem-egIslnOF.js"), "./Pages/Admin/Components/AttributeItem.vue": () => import("./assets/AttributeItem-DHh9wNyM.js"), "./Pages/Admin/Components/AttributeProductItem.vue": () => import("./assets/AttributeProductItem-BEbuIW3_.js"), "./Pages/Admin/Components/AttributeProductVariationItem.vue": () => import("./assets/AttributeProductVariationItem-q4LFK_Lk.js"), "./Pages/Admin/Components/Blogs/BlogForm.vue": () => import("./assets/BlogForm-DDv4KVeI.js"), "./Pages/Admin/Components/BrandItem.vue": () => import("./assets/BrandItem-C7xeQHaS.js"), "./Pages/Admin/Components/CategoryItem.vue": () => import("./assets/CategoryItem-adrA_FgD.js"), "./Pages/Admin/Components/Courses/CourseAdminItem.vue": () => import("./assets/CourseAdminItem-D2ZyLcxD.js"), "./Pages/Admin/Components/Courses/CourseForm.vue": () => import("./assets/CourseForm-CXEaDIFY.js"), "./Pages/Admin/Components/Dashboard/AdminProductShow.vue": () => import("./assets/AdminProductShow-DRKFWghj.js"), "./Pages/Admin/Components/Dashboard/DashboardItemsLyout.vue": () => import("./assets/DashboardItemsLyout-CAM7IkeF.js"), "./Pages/Admin/Components/EquipmentItem.vue": () => import("./assets/EquipmentItem-Bd-shs1K.js"), "./Pages/Admin/Components/Layout.vue": () => import("./assets/Layout-CzG_FDwH.js"), "./Pages/Admin/Components/Order/AdminOrderProductSelectItem.vue": () => import("./assets/AdminOrderProductSelectItem-C7Hx4mLw.js"), "./Pages/Admin/Components/Pagination.vue": () => import("./assets/Pagination-DewzfALJ.js"), "./Pages/Admin/Components/Product.vue": () => import("./assets/Product-DNoiDR9m.js"), "./Pages/Admin/Components/SMSCardComponent.vue": () => import("./assets/SMSCardComponent-DH5ejVUx.js"), "./Pages/Admin/Components/ToastWarning.vue": () => import("./assets/ToastWarning-kOxz3Ro_.js"), "./Pages/Admin/Components/Transaction/AdminTransactionItem.vue": () => import("./assets/AdminTransactionItem-pXGla2Nq.js"), "./Pages/Admin/Components/Transaction/AdminTransactionOrderItem.vue": () => import("./assets/AdminTransactionOrderItem-Buv0137I.js"), "./Pages/Admin/Components/adminCheckBoxInput.vue": () => import("./assets/adminCheckBoxInput-DG_eZgs3.js"), "./Pages/Admin/Index.vue": () => import("./assets/Index-DeijjbtG.js"), "./Pages/Admin/pages/Attributes/create.vue": () => import("./assets/create-CmZpVZDd.js"), "./Pages/Admin/pages/Attributes/edit.vue": () => import("./assets/edit-BYkF6vxI.js"), "./Pages/Admin/pages/Attributes/index.vue": () => import("./assets/index-0eKDtoUM.js"), "./Pages/Admin/pages/Blogs/AdminBlogItem.vue": () => import("./assets/AdminBlogItem-CZ_T3zrd.js"), "./Pages/Admin/pages/Blogs/create.vue": () => import("./assets/create-CWbPZHxH.js"), "./Pages/Admin/pages/Blogs/edit.vue": () => import("./assets/edit-1V5Y40qU.js"), "./Pages/Admin/pages/Blogs/index.vue": () => import("./assets/index-BAbuW9ue.js"), "./Pages/Admin/pages/Brands/create.vue": () => import("./assets/create-Bkaru8_Z.js"), "./Pages/Admin/pages/Brands/edit.vue": () => import("./assets/edit-DSSj9Q_N.js"), "./Pages/Admin/pages/Brands/index.vue": () => import("./assets/index-BwZ_CS9x.js"), "./Pages/Admin/pages/Categories/create.vue": () => import("./assets/create-BSljQAlY.js"), "./Pages/Admin/pages/Categories/edit.vue": () => import("./assets/edit-DicCD6lS.js"), "./Pages/Admin/pages/Categories/index.vue": () => import("./assets/index-CyA9L_br.js"), "./Pages/Admin/pages/Comments/AdminCommentItem.vue": () => import("./assets/AdminCommentItem-BJ4j6wAF.js"), "./Pages/Admin/pages/Comments/index.vue": () => import("./assets/index-CLm9JRUZ.js"), "./Pages/Admin/pages/Courses/create.vue": () => import("./assets/create-C65w0mjw.js"), "./Pages/Admin/pages/Courses/edit.vue": () => import("./assets/edit-Bfug5c3B.js"), "./Pages/Admin/pages/Courses/index.vue": () => import("./assets/index-DiIqMEzn.js"), "./Pages/Admin/pages/Equipments/Create.vue": () => import("./assets/Create-D2ls-X5D.js"), "./Pages/Admin/pages/Equipments/Edit.vue": () => import("./assets/Edit-Xol__kqf.js"), "./Pages/Admin/pages/Equipments/Index.vue": () => import("./assets/Index-B-qgVTdR.js"), "./Pages/Admin/pages/Finance.vue": () => import("./assets/Finance-RBfVpMXm.js"), "./Pages/Admin/pages/Notifications/index.vue": () => import("./assets/index-DUFP0WGV.js"), "./Pages/Admin/pages/Order/SelectOrderUserModal.vue": () => import("./assets/SelectOrderUserModal-DlbVcRy8.js"), "./Pages/Admin/pages/Order/create.vue": () => import("./assets/create-DBZXad9g.js"), "./Pages/Admin/pages/Order/edit.vue": () => import("./assets/edit-QPh9nhKV.js"), "./Pages/Admin/pages/Order/index.vue": () => import("./assets/index-CySDbXyq.js"), "./Pages/Admin/pages/Products/ProductAssistant.vue": () => import("./assets/ProductAssistant-CsCjWfyU.js"), "./Pages/Admin/pages/Products/ProductVariationModal.vue": () => import("./assets/ProductVariationModal-CSg3Wshl.js"), "./Pages/Admin/pages/Products/create.vue": () => import("./assets/create-DlOeY1ae.js"), "./Pages/Admin/pages/Products/edit.vue": () => import("./assets/edit-CPPXQS7s.js"), "./Pages/Admin/pages/Products/index.vue": () => import("./assets/index-5rBpdFpX.js"), "./Pages/Admin/pages/SMS/create.vue": () => import("./assets/create-CqAEiin0.js"), "./Pages/Admin/pages/SMS/index.vue": () => import("./assets/index-B6W7uROL.js"), "./Pages/Admin/pages/SalesChats.vue": () => import("./assets/SalesChats-D_u-TNDR.js"), "./Pages/Admin/pages/Settings/AboutSetting.vue": () => import("./assets/AboutSetting-P0MR-G_W.js"), "./Pages/Admin/pages/Settings/AboutUsSetting.vue": () => import("./assets/AboutUsSetting-ChnpRNK_.js"), "./Pages/Admin/pages/Settings/BannerItemSetting.vue": () => import("./assets/BannerItemSetting-DTVL6lIT.js"), "./Pages/Admin/pages/Settings/BannersSetting.vue": () => import("./assets/BannersSetting-DzQYh0P6.js"), "./Pages/Admin/pages/Settings/NavItemSelectionModal.vue": () => import("./assets/NavItemSelectionModal-Ce-MKP70.js"), "./Pages/Admin/pages/Settings/NavSetting.vue": () => import("./assets/NavSetting-iceg8eOv.js"), "./Pages/Admin/pages/Settings/NavSettingItem.vue": () => import("./assets/NavSettingItem-5O4z1Xgt.js"), "./Pages/Admin/pages/Settings/PasswoarsChange.vue": () => import("./assets/PasswoarsChange-P9bw8HCY.js"), "./Pages/Admin/pages/Settings/SliderSettingItems.vue": () => import("./assets/SliderSettingItems-BbyiTkc7.js"), "./Pages/Admin/pages/Settings/SliderSettings.vue": () => import("./assets/SliderSettings-D5haivtj.js"), "./Pages/Admin/pages/Settings/bestBrands.vue": () => import("./assets/bestBrands-DJpkex11.js"), "./Pages/Admin/pages/Settings/index.vue": () => import("./assets/index-BiwFbaVo.js"), "./Pages/Admin/pages/Transactions/AdminTransactionProductShowModal.vue": () => import("./assets/AdminTransactionProductShowModal-DmTn4u6Y.js"), "./Pages/Admin/pages/Transactions/index.vue": () => import("./assets/index-YqYnCh5z.js"), "./Pages/Admin/pages/UserMails/AdminUserMailItem.vue": () => import("./assets/AdminUserMailItem-D6PUmCKj.js"), "./Pages/Admin/pages/UserMails/MailModal.vue": () => import("./assets/MailModal-CkkIlOmP.js"), "./Pages/Admin/pages/UserMails/index.vue": () => import("./assets/index-DGtSmI6w.js"), "./Pages/Admin/pages/Users/AdminUserTable.vue": () => import("./assets/AdminUserTable-DTxvQr-j.js"), "./Pages/Admin/pages/Users/AdminUserTableItems.vue": () => import("./assets/AdminUserTableItems-Bm16V6tP.js"), "./Pages/Admin/pages/Users/create.vue": () => import("./assets/create-D-TaV-ul.js"), "./Pages/Admin/pages/Users/edit.vue": () => import("./assets/edit-DbxrOyGy.js"), "./Pages/Admin/pages/Users/index.vue": () => import("./assets/index-BqI9UYFD.js"), "./Pages/Attribute.vue": () => import("./assets/Attribute-CSzoMDCu.js"), "./Pages/Auth/AdminLogin.vue": () => import("./assets/AdminLogin-Ztocutbq.js"), "./Pages/Auth/ConfirmPassword.vue": () => import("./assets/ConfirmPassword-ZBgXvdK1.js"), "./Pages/Auth/ForgotPassword.vue": () => import("./assets/ForgotPassword-BHUHTjqd.js"), "./Pages/Auth/Login.vue": () => import("./assets/Login-D4wL_K7S.js"), "./Pages/Auth/Register.vue": () => import("./assets/Register-6NUmC4-b.js"), "./Pages/Auth/ResetPassword.vue": () => import("./assets/ResetPassword-DOkmLV4Q.js"), "./Pages/Auth/SignInField.vue": () => import("./assets/SignInField-PfGuRzu6.js"), "./Pages/Auth/StoreSignInLayout.vue": () => import("./assets/StoreSignInLayout-CKOr-wnM.js"), "./Pages/Auth/VerifyEmail.vue": () => import("./assets/VerifyEmail-rIEuKUiB.js"), "./Pages/BlogShow.vue": () => import("./assets/BlogShow-BUhLCa7d.js"), "./Pages/Blogs.vue": () => import("./assets/Blogs-C4eqSKKx.js"), "./Pages/BrandProducts.vue": () => import("./assets/BrandProducts-Dz0b3H1f.js"), "./Pages/CategoryProducts.vue": () => import("./assets/CategoryProducts-DZZP3kO3.js"), "./Pages/Checkout/Cart.vue": () => import("./assets/Cart-BS6s0Pu5.js"), "./Pages/Checkout/CheckoutLayout.vue": () => import("./assets/CheckoutLayout-nJ63tUmz.js"), "./Pages/Checkout/ShippingAddressForm.vue": () => import("./assets/ShippingAddressForm-DMB200az.js"), "./Pages/Components/Form/ButtonBT2.vue": () => import("./assets/ButtonBT2-DlW6E_nf.js"), "./Pages/Components/Form/CKEditorInput.vue": () => import("./assets/CKEditorInput-CJETY2lI.js"), "./Pages/Components/Form/CheckBoxBT.vue": () => import("./assets/CheckBoxBT-B3FfvkFe.js"), "./Pages/Components/Form/Input-BT1.vue": () => import("./assets/Input-BT1-Dsk5m6xe.js"), "./Pages/Components/Form/Input-BT2.vue": () => import("./assets/Input-BT2-Bbv0TTV3.js"), "./Pages/Components/Form/ProvinceCityFields.vue": () => import("./assets/ProvinceCityFields-Bj7969lS.js"), "./Pages/Components/Form/TipTapInput.vue": () => import("./assets/TipTapInput-BNmlc__b.js"), "./Pages/Components/Form/addressSelectOptionBT.vue": () => import("./assets/addressSelectOptionBT-DgeUKAf2.js"), "./Pages/Components/Home/BlogItem.vue": () => import("./assets/BlogItem-BbMVbPOD.js"), "./Pages/Components/Home/Brands.vue": () => import("./assets/Brands-cljNXBzF.js"), "./Pages/Components/Home/CatalogCategoryLinks.vue": () => import("./assets/CatalogCategoryLinks-C45evu9V.js"), "./Pages/Components/Home/CatalogPageIntro.vue": () => import("./assets/CatalogPageIntro-Da2X-pLs.js"), "./Pages/Components/Home/CatalogProductList.vue": () => import("./assets/CatalogProductList-DAO9bqh8.js"), "./Pages/Components/Home/Categories.vue": () => import("./assets/Categories-tC_apJMn.js"), "./Pages/Components/Home/CommentItems.vue": () => import("./assets/CommentItems-Cl_AE2AB.js"), "./Pages/Components/Home/Comments.vue": () => import("./assets/Comments-Cya9ekAz.js"), "./Pages/Components/Home/CourseCard.vue": () => import("./assets/CourseCard-Bxg0TCSH.js"), "./Pages/Components/Home/DarkLight.vue": () => import("./assets/DarkLight-D4LHBIHJ.js"), "./Pages/Components/Home/LandingCollections.vue": () => import("./assets/LandingCollections-DFeJnJPi.js"), "./Pages/Components/Home/LandingProductCard.vue": () => import("./assets/LandingProductCard-oB2myEtF.js"), "./Pages/Components/Home/Loader.vue": () => import("./assets/Loader-ByuMJ30c.js"), "./Pages/Components/Home/LoadingComponent.vue": () => import("./assets/LoadingComponent-DA78cC7l.js"), "./Pages/Components/Home/Product.vue": () => import("./assets/Product-Ca3nnyt7.js"), "./Pages/Components/Home/ProductShowModal.vue": () => import("./assets/ProductShowModal-DlMR1uo-.js"), "./Pages/Components/Home/Slider1.vue": () => import("./assets/Slider1-BElRgNKn.js"), "./Pages/Components/Home/StorePolicyPage.vue": () => import("./assets/StorePolicyPage-0p8uRzej.js"), "./Pages/Components/Home/connect-modal.vue": () => import("./assets/connect-modal-C2j4Kryx.js"), "./Pages/Components/Home/intro.vue": () => import("./assets/intro-CYNSxZyG.js"), "./Pages/Components/Home/live-cards.vue": () => import("./assets/live-cards-B3cIPcE7.js"), "./Pages/Components/Home/navigation.vue": () => import("./assets/navigation-d6MrSvr1.js"), "./Pages/Components/Home/product-slider1.vue": () => import("./assets/product-slider1-DGmw4iUg.js"), "./Pages/Components/Panel/OrderItem.vue": () => import("./assets/OrderItem--Ya3R1aK.js"), "./Pages/Components/Panel/PanelCommentItem.vue": () => import("./assets/PanelCommentItem-B0QU5vZp.js"), "./Pages/Components/Panel/TransactionItems.vue": () => import("./assets/TransactionItems-BtT1obPE.js"), "./Pages/Components/Panel/panel-input.vue": () => import("./assets/panel-input-zkhPJTSj.js"), "./Pages/Components/searchResultBox.vue": () => import("./assets/searchResultBox-DOSKBbma.js"), "./Pages/Components/svg-component.vue": () => import("./assets/svg-component-D8Gz7d17.js"), "./Pages/ContinueToPayment.vue": () => import("./assets/ContinueToPayment-CLdo_mEA.js"), "./Pages/CourseShow.vue": () => import("./assets/CourseShow-BoDjaLkL.js"), "./Pages/Courses.vue": () => import("./assets/Courses-CSHRZYG5.js"), "./Pages/Dashboard.vue": () => import("./assets/Dashboard-BVGsAUzj.js"), "./Pages/Index.vue": () => import("./assets/Index-BqkR5Qj0.js"), "./Pages/IndexLyout.vue": () => import("./assets/IndexLyout-e-F6fpTo.js"), "./Pages/Parts/Footer.vue": () => import("./assets/Footer-B3--rxBc.js").then((n2) => n2.a), "./Pages/Parts/Header.vue": () => import("./assets/Header-B2Y0ZlVF.js"), "./Pages/PaymentResult.vue": () => import("./assets/PaymentResult-DEs3_fhi.js"), "./Pages/PrivacyPolicy.vue": () => import("./assets/PrivacyPolicy-XPhqSJNl.js"), "./Pages/ProductShow.vue": () => import("./assets/ProductShow-Tr5CSR1K.js"), "./Pages/Products.vue": () => import("./assets/Products-gMeIYcpm.js"), "./Pages/Profile/Edit.vue": () => import("./assets/Edit-Cq3nBrOo.js"), "./Pages/Profile/Index.vue": () => import("./assets/Index-Bx6GxKYD.js"), "./Pages/Profile/Pages/Comments.vue": () => import("./assets/Comments-CMnhlnCO.js"), "./Pages/Profile/Pages/Favorite.vue": () => import("./assets/Favorite-CTF2i9D1.js"), "./Pages/Profile/Pages/InformationEdit.vue": () => import("./assets/InformationEdit-ug9OJXa7.js"), "./Pages/Profile/Pages/Order.vue": () => import("./assets/Order-Ckb74NlV.js"), "./Pages/Profile/Pages/OrderDetails.vue": () => import("./assets/OrderDetails-Y4farjiM.js"), "./Pages/Profile/Pages/Payment.vue": () => import("./assets/Payment-BgGa5Fyg.js"), "./Pages/Profile/Pages/ShowProfile.vue": () => import("./assets/ShowProfile-C_EpzZNB.js"), "./Pages/Profile/Pages/Transaction.vue": () => import("./assets/Transaction-D3ySroCt.js"), "./Pages/Profile/Partials/DeleteUserForm.vue": () => import("./assets/DeleteUserForm-BXE1zA41.js"), "./Pages/Profile/Partials/UpdatePasswordForm.vue": () => import("./assets/UpdatePasswordForm-D6WJK4lz.js"), "./Pages/Profile/Partials/UpdateProfileInformationForm.vue": () => import("./assets/UpdateProfileInformationForm-CEAjEvnG.js"), "./Pages/Profile/Parts/AccountPagination.vue": () => import("./assets/AccountPagination-DM9bfgv8.js"), "./Pages/Profile/Parts/AccountStatus.vue": () => import("./assets/AccountStatus-Cgw1bjWq.js"), "./Pages/SalesAssistant.vue": () => import("./assets/SalesAssistant-CsgXN0fq.js"), "./Pages/SearchPage.vue": () => import("./assets/SearchPage-Chd-lhfx.js"), "./Pages/TermsConditions.vue": () => import("./assets/TermsConditions-D2Yck8Th.js") });
const appName = "جوانه سبز";
const resolve = (name) => resolvePageComponent(`./Pages/${name}.vue`, pages);
function title(pageTitle) {
  var _a;
  const seo = (_a = ne().props) == null ? void 0 : _a.seo;
  if (seo == null ? void 0 : seo.title) {
    const fullTitle = seo.fullTitle ?? `${seo.title} - ${appName}`;
    return fullTitle.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  }
  return pageTitle ? `${pageTitle} - ${appName}` : appName;
}
function createPageStore(page) {
  var _a;
  const pinia = createPinia();
  const user = (_a = page.props.auth) == null ? void 0 : _a.user;
  if (user) useAuthStore(pinia).setUser(user);
  if (page.props.site) useIndexStore(pinia).setSetting(page.props.site);
  return pinia;
}
let ziggy;
let pendingRender = Promise.resolve();
globalThis.route = (name, params, absolute) => T(name, params, absolute, ziggy);
function render(page) {
  const result = pendingRender.then(async () => {
    ziggy = { ...page.props.ziggy, location: new URL(page.props.ziggy.location) };
    try {
      return await L({
        page,
        resolve,
        title,
        render: renderToString,
        setup: ({ App, props, plugin }) => createSSRApp({ render: () => h$1(App, props) }).use(plugin).use(k, ziggy).use(createPageStore(page))
      });
    } finally {
      ziggy = void 0;
    }
  });
  pendingRender = result.catch(() => {
  });
  return result;
}
const server = createServer(async (request, response) => {
  var _a;
  try {
    if (request.method === "GET" && request.url === "/shutdown") {
      request.socket.destroy();
      server.close();
    } else if (request.method === "GET" && request.url === "/health") {
      response.writeHead(200, { "Content-Type": "application/json" }).end('{"status":"OK"}');
    } else if (request.method === "POST" && request.url === "/render") {
      const chunks = [];
      for await (const chunk of request) chunks.push(chunk);
      const page = JSON.parse(Buffer.concat(chunks).toString("utf8"));
      const result = await render(page);
      response.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(result));
    } else {
      response.writeHead(404).end();
    }
  } catch (error) {
    console.error("Inertia SSR render failed:", error.name, (_a = error.stack) == null ? void 0 : _a.split("\n").slice(1).join("\n"));
    response.writeHead(500).end();
  }
});
server.listen(13714, "127.0.0.1", () => console.log("Inertia SSR listening on 127.0.0.1:13714"));
export {
  C,
  Pe as P,
  useAuthStore as a,
  useAdminStore as b,
  useToast as c,
  de as d,
  errorMessage as e,
  ne as n,
  useIndexStore as u
};
