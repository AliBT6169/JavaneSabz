import { defineComponent, ref, watch, unref, useSSRContext } from "vue";
import { ssrRenderComponent, ssrIncludeBooleanAttr, ssrRenderClass } from "vue/server-renderer";
import { useEditor, EditorContent } from "@tiptap/vue-3";
import StarterKit from "@tiptap/starter-kit";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import Highlight from "@tiptap/extension-highlight";
import { Table } from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableHeader from "@tiptap/extension-table-header";
import TableCell from "@tiptap/extension-table-cell";
import TextAlign from "@tiptap/extension-text-align";
import FontFamily from "@tiptap/extension-font-family";
import Placeholder from "@tiptap/extension-placeholder";
import { Node, mergeAttributes } from "@tiptap/core";
import _sfc_main$1 from "./LoadingComponent-DA78cC7l.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./svg-component-D8Gz7d17.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "TipTapInput",
  __ssrInlineRender: true,
  props: {
    content: {},
    label: { default: "متن" },
    mediaUpload: { type: Boolean, default: true }
  },
  emits: ["update:content"],
  setup(__props, { emit: __emit }) {
    ref(null);
    const loading = ref(false);
    const props = __props;
    const emits = __emit;
    const ResizableMedia = Node.create({
      name: "resizableMedia",
      group: "block",
      draggable: true,
      atom: true,
      addAttributes() {
        return {
          src: { default: null },
          mediaType: { default: "image" },
          width: { default: "100%" },
          alt: { default: null },
          title: { default: null }
        };
      },
      parseHTML() {
        return [
          {
            tag: "img[src]",
            getAttrs: (el) => ({
              src: el.getAttribute("src"),
              mediaType: "image",
              width: el.style.width || "100%",
              alt: el.getAttribute("alt"),
              title: el.getAttribute("title")
            })
          },
          { tag: "video[src]", getAttrs: (el) => ({ src: el.getAttribute("src"), mediaType: "video", width: el.style.width || "100%" }) }
        ];
      },
      renderHTML({ HTMLAttributes }) {
        const { mediaType, width, ...attrs } = HTMLAttributes;
        if (mediaType === "video") {
          return ["div", { style: `width: ${width}; display: inline-block; position: relative;` }, ["video", mergeAttributes(attrs, { controls: true, style: "width: 100%; border-radius: 8px;" })]];
        }
        return ["div", { style: `width: ${width}; display: inline-block; position: relative;` }, ["img", mergeAttributes(attrs, { style: "width: 100%; border-radius: 8px;" })]];
      },
      addNodeView() {
        return ({ node, getPos, editor: editor2 }) => {
          const dom = document.createElement("div");
          dom.style.position = "relative";
          dom.style.display = "inline-block";
          dom.style.width = node.attrs.width;
          dom.style.maxWidth = "100%";
          dom.style.margin = "1em 0";
          dom.style.lineHeight = "0";
          let mediaDom;
          if (node.attrs.mediaType === "video") {
            mediaDom = document.createElement("video");
            mediaDom.controls = true;
          } else {
            mediaDom = document.createElement("img");
          }
          mediaDom.src = node.attrs.src;
          mediaDom.style.width = "100%";
          mediaDom.style.display = "block";
          mediaDom.style.borderRadius = "8px";
          dom.appendChild(mediaDom);
          const handle = document.createElement("div");
          handle.style.position = "absolute";
          handle.style.width = "18px";
          handle.style.height = "18px";
          handle.style.backgroundColor = "#2563eb";
          handle.style.bottom = "-9px";
          handle.style.left = "-9px";
          handle.style.cursor = "sw-resize";
          handle.style.borderRadius = "50%";
          handle.style.border = "2px solid #ffffff";
          handle.style.boxShadow = "0 0 4px rgba(0,0,0,0.4)";
          handle.style.zIndex = "10";
          handle.style.display = "none";
          dom.appendChild(handle);
          let startX, startWidth;
          const onMouseMove = (e) => {
            const dx = startX - e.clientX;
            let newWidth = startWidth + dx;
            if (newWidth < 100) newWidth = 100;
            dom.style.width = `${newWidth}px`;
          };
          const onMouseUp = () => {
            document.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseup", onMouseUp);
            if (typeof getPos === "function") {
              editor2.commands.command(({ tr }) => {
                tr.setNodeMarkup(getPos(), void 0, {
                  ...node.attrs,
                  width: dom.style.width
                });
                return true;
              });
            }
          };
          handle.addEventListener("mousedown", (e) => {
            e.preventDefault();
            startX = e.clientX;
            startWidth = dom.offsetWidth;
            document.addEventListener("mousemove", onMouseMove);
            document.addEventListener("mouseup", onMouseUp);
          });
          return {
            dom,
            selectNode() {
              handle.style.display = "block";
              mediaDom.style.outline = "3px solid #bfdbfe";
            },
            deselectNode() {
              handle.style.display = "none";
              mediaDom.style.outline = "none";
            },
            update(newNode) {
              if (newNode.type !== node.type) return false;
              node = newNode;
              dom.style.width = node.attrs.width;
              mediaDom.src = node.attrs.src;
              return true;
            }
          };
        };
      }
    });
    const editor = useEditor({
      content: props.content,
      extensions: [
        StarterKit.configure({
          heading: {
            levels: [1, 2, 3, 4, 5, 6]
          },
          link: { openOnClick: false }
        }),
        TextStyle,
        Color,
        Highlight.configure({ multicolor: true }),
        ResizableMedia,
        // افزونه جایگزین تصویر و ویدیو
        Table.configure({ resizable: true }),
        TableRow,
        TableHeader,
        TableCell,
        TextAlign.configure({ types: ["heading", "paragraph"], alignments: ["left", "center", "right", "justify"] }),
        FontFamily,
        Placeholder.configure({
          placeholder: "شروع به نوشتن کنید..."
        })
      ],
      editorProps: {
        attributes: { role: "textbox", "aria-label": props.label, "aria-multiline": "true", dir: "rtl" },
        transformPastedHTML(html) {
          return html.replace(/<o:p>.*?<\/o:p>/g, "").replace(/class="Mso[a-zA-Z0-9]+"/g, "").replace(/<!--\[if[^\]]*\]>[\s\S]*?<!\[endif\]-->/gi, "");
        }
      },
      onUpdate: ({ editor: editor2 }) => {
        emits("update:content", editor2.isEmpty ? "" : editor2.getHTML());
      }
    });
    watch(() => props.content, (content) => {
      const instance = editor.value;
      if (instance && content !== (instance.isEmpty ? "" : instance.getHTML())) {
        instance.commands.setContent(content, { emitUpdate: false });
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, { loading: loading.value }, null, _parent));
      if (unref(editor)) {
        _push(`<div class="tiptap-container" data-v-ec3c8b19>`);
        if (_ctx.mediaUpload) {
          _push(`<input type="file" hidden data-v-ec3c8b19>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="toolbar" data-v-ec3c8b19><div class="button-group" data-v-ec3c8b19><button type="button"${ssrIncludeBooleanAttr(!unref(editor).can().chain().focus().undo().run()) ? " disabled" : ""} title="بازگردانی (Undo)" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><path d="M3 7v6h6" data-v-ec3c8b19></path><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" data-v-ec3c8b19></path></svg></button><button type="button"${ssrIncludeBooleanAttr(!unref(editor).can().chain().focus().redo().run()) ? " disabled" : ""} title="انجام مجدد (Redo)" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><path d="M21 7v6h-6" data-v-ec3c8b19></path><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" data-v-ec3c8b19></path></svg></button></div><div class="separator" data-v-ec3c8b19></div><div class="button-group" data-v-ec3c8b19><button type="button" class="${ssrRenderClass([{ active: unref(editor).isActive("paragraph") }, "text-btn"])}" title="پاراگراف (P)" data-v-ec3c8b19> P </button><button type="button" class="${ssrRenderClass([{ active: unref(editor).isActive("heading", { level: 1 }) }, "text-btn h1-btn"])}" title="تیتر ۱ (H1)" data-v-ec3c8b19> H1 </button><button type="button" class="${ssrRenderClass([{ active: unref(editor).isActive("heading", { level: 2 }) }, "text-btn h2-btn"])}" title="تیتر ۲ (H2)" data-v-ec3c8b19> H2 </button><button type="button" class="${ssrRenderClass([{ active: unref(editor).isActive("heading", { level: 3 }) }, "text-btn h3-btn"])}" title="تیتر ۳ (H3)" data-v-ec3c8b19> H3 </button><button type="button" class="${ssrRenderClass([{ active: unref(editor).isActive("heading", { level: 4 }) }, "text-btn"])}" title="تیتر ۴ (H4)" data-v-ec3c8b19> H4 </button><button type="button" class="${ssrRenderClass([{ active: unref(editor).isActive("heading", { level: 5 }) }, "text-btn"])}" title="تیتر ۵ (H5)" data-v-ec3c8b19> H5 </button><button type="button" class="${ssrRenderClass([{ active: unref(editor).isActive("heading", { level: 6 }) }, "text-btn"])}" title="تیتر ۶ (H6)" data-v-ec3c8b19> H6 </button></div><div class="separator" data-v-ec3c8b19></div><div class="button-group" data-v-ec3c8b19><button type="button" class="${ssrRenderClass({ active: unref(editor).isActive("bold") })}" title="ضخیم (Bold)" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" data-v-ec3c8b19></path><path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" data-v-ec3c8b19></path></svg></button><button type="button" class="${ssrRenderClass({ active: unref(editor).isActive("italic") })}" title="مورب (Italic)" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><line x1="19" y1="4" x2="10" y2="4" data-v-ec3c8b19></line><line x1="14" y1="20" x2="5" y2="20" data-v-ec3c8b19></line><line x1="15" y1="4" x2="9" y2="20" data-v-ec3c8b19></line></svg></button><button type="button" class="${ssrRenderClass({ active: unref(editor).isActive("underline") })}" title="زیرخط (Underline)" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><path d="M6 3v7a6 6 0 0 0 6 6 6 6 0 0 0 6-6V3" data-v-ec3c8b19></path><line x1="4" y1="21" x2="20" y2="21" data-v-ec3c8b19></line></svg></button><button type="button" class="${ssrRenderClass({ active: unref(editor).isActive("strike") })}" title="خط‌خورده (Strike)" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><path d="M17.3 19c-1.4 1.4-3.3 2-5.3 2-4 0-7-3-7-7 0-.7.1-1.4.3-2" data-v-ec3c8b19></path><path d="M14.6 5c1.4-1.4 3.3-2 5.3-2 4 0 7 3 7 7 0 .7-.1 1.4-.3 2" data-v-ec3c8b19></path><line x1="4" y1="12" x2="20" y2="12" data-v-ec3c8b19></line></svg></button><button type="button" class="${ssrRenderClass({ active: unref(editor).isActive("highlight") })}" title="هایلایت (Highlight)" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><path d="m9 11-6 6v3h9l3-3" data-v-ec3c8b19></path><path d="m22 7-4.6 4.6" data-v-ec3c8b19></path><path d="M15 3.5l2.5 2.5" data-v-ec3c8b19></path><path d="M9 11 16.5 3.5a2.12 2.12 0 0 1 3 3L12 14" data-v-ec3c8b19></path></svg></button><button type="button" title="پاک‌سازی فرمت" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><path d="M3 3l18 18" data-v-ec3c8b19></path><path d="M8 8H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-2" data-v-ec3c8b19></path><path d="M12 8v4" data-v-ec3c8b19></path><path d="M16 8h4" data-v-ec3c8b19></path></svg></button></div><div class="separator" data-v-ec3c8b19></div><div class="button-group" data-v-ec3c8b19><button type="button" class="${ssrRenderClass({ active: unref(editor).isActive({ textAlign: "right" }) })}" title="راست‌چین" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><line x1="21" y1="10" x2="7" y2="10" data-v-ec3c8b19></line><line x1="21" y1="6" x2="3" y2="6" data-v-ec3c8b19></line><line x1="21" y1="14" x2="3" y2="14" data-v-ec3c8b19></line><line x1="21" y1="18" x2="7" y2="18" data-v-ec3c8b19></line></svg></button><button type="button" class="${ssrRenderClass({ active: unref(editor).isActive({ textAlign: "center" }) })}" title="وسط‌چین" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><line x1="21" y1="6" x2="3" y2="6" data-v-ec3c8b19></line><line x1="19" y1="12" x2="5" y2="12" data-v-ec3c8b19></line><line x1="21" y1="18" x2="3" y2="18" data-v-ec3c8b19></line></svg></button><button type="button" class="${ssrRenderClass({ active: unref(editor).isActive({ textAlign: "left" }) })}" title="چپ‌چین" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><line x1="17" y1="10" x2="3" y2="10" data-v-ec3c8b19></line><line x1="21" y1="6" x2="3" y2="6" data-v-ec3c8b19></line><line x1="21" y1="14" x2="3" y2="14" data-v-ec3c8b19></line><line x1="17" y1="18" x2="3" y2="18" data-v-ec3c8b19></line></svg></button><button type="button" class="${ssrRenderClass({ active: unref(editor).isActive({ textAlign: "justify" }) })}" title="تراز کامل (Justify)" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><line x1="21" y1="6" x2="3" y2="6" data-v-ec3c8b19></line><line x1="21" y1="12" x2="3" y2="12" data-v-ec3c8b19></line><line x1="21" y1="18" x2="3" y2="18" data-v-ec3c8b19></line></svg></button></div><div class="separator" data-v-ec3c8b19></div><div class="button-group" data-v-ec3c8b19><button type="button" class="${ssrRenderClass({ active: unref(editor).isActive("bulletList") })}" title="لیست نقطه‌ای" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><line x1="8" y1="6" x2="21" y2="6" data-v-ec3c8b19></line><line x1="8" y1="12" x2="21" y2="12" data-v-ec3c8b19></line><line x1="8" y1="18" x2="21" y2="18" data-v-ec3c8b19></line><line x1="3" y1="6" x2="3.01" y2="6" data-v-ec3c8b19></line><line x1="3" y1="12" x2="3.01" y2="12" data-v-ec3c8b19></line><line x1="3" y1="18" x2="3.01" y2="18" data-v-ec3c8b19></line></svg></button><button type="button" class="${ssrRenderClass({ active: unref(editor).isActive("orderedList") })}" title="لیست عددی" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><line x1="10" y1="6" x2="21" y2="6" data-v-ec3c8b19></line><line x1="10" y1="12" x2="21" y2="12" data-v-ec3c8b19></line><line x1="10" y1="18" x2="21" y2="18" data-v-ec3c8b19></line><path d="M4 6h1v4" data-v-ec3c8b19></path><path d="M4 10h2" data-v-ec3c8b19></path><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1" data-v-ec3c8b19></path></svg></button></div><div class="separator" data-v-ec3c8b19></div><div class="button-group" data-v-ec3c8b19><button type="button" class="${ssrRenderClass({ active: unref(editor).isActive("blockquote") })}" title="نقل قول (Blockquote)" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" data-v-ec3c8b19></path><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" data-v-ec3c8b19></path></svg></button><button type="button" title="خط افقی (HR)" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><line x1="5" y1="12" x2="19" y2="12" data-v-ec3c8b19></line></svg></button>`);
        if (_ctx.mediaUpload) {
          _push(`<button type="button" title="آپلود عکس" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><rect x="3" y="3" width="18" height="18" rx="2" ry="2" data-v-ec3c8b19></rect><circle cx="8.5" cy="8.5" r="1.5" data-v-ec3c8b19></circle><polyline points="21 15 16 10 5 21" data-v-ec3c8b19></polyline></svg></button>`);
        } else {
          _push(`<!---->`);
        }
        if (_ctx.mediaUpload) {
          _push(`<button type="button" title="آپلود ویدیو" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><polygon points="23 7 16 12 23 17 23 7" data-v-ec3c8b19></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2" data-v-ec3c8b19></rect></svg></button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<button type="button" title="افزودن جدول" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><rect x="3" y="3" width="18" height="18" rx="2" ry="2" data-v-ec3c8b19></rect><line x1="3" y1="9" x2="21" y2="9" data-v-ec3c8b19></line><line x1="3" y1="15" x2="21" y2="15" data-v-ec3c8b19></line><line x1="9" y1="3" x2="9" y2="21" data-v-ec3c8b19></line><line x1="15" y1="3" x2="15" y2="21" data-v-ec3c8b19></line></svg></button></div><div class="separator" data-v-ec3c8b19></div><div class="button-group" data-v-ec3c8b19><button type="button" title="افزودن از Word" class="word-btn" data-v-ec3c8b19><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-ec3c8b19><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-ec3c8b19></path><polyline points="14 2 14 8 20 8" data-v-ec3c8b19></polyline><path d="M9 12l1 5 1-2.5L12 12l1 2.5L14 17l1-5" data-v-ec3c8b19></path></svg><span data-v-ec3c8b19>از Word</span></button></div></div>`);
        _push(ssrRenderComponent(unref(EditorContent), {
          editor: unref(editor),
          class: "editor-content"
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<p class="editor-loading" role="status" data-v-ec3c8b19>در حال آماده‌سازی ویرایشگر…</p>`);
      }
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Components/Form/TipTapInput.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const TipTapInput = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ec3c8b19"]]);
export {
  TipTapInput as default
};
