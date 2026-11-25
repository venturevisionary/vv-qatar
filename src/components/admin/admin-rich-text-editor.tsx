"use client";

import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import { Table } from "@tiptap/extension-table";
import { TableCell } from "@tiptap/extension-table-cell";
import { TableHeader } from "@tiptap/extension-table-header";
import { TableRow } from "@tiptap/extension-table-row";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Heading2,
  Heading3,
  Italic,
  Link2,
  Link2Off,
  List,
  ListOrdered,
  Plus,
  Rows3,
  Table2,
  Trash2,
  Underline as UnderlineIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { blogLinkPresets, normalizeBlogLinkUrl } from "@/lib/blog-links";
import { siteConfig } from "@/data/site";

type AdminRichTextEditorProps = {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
};

function ToolbarButton({
  active,
  onClick,
  label,
  children,
}: {
  active?: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      className={`rounded-lg p-1.5 transition ${
        active
          ? "bg-[#073646] text-white"
          : "text-[#073646] hover:bg-[#edf4f6]"
      }`}
    >
      {children}
    </button>
  );
}

export function AdminRichTextEditor({
  value,
  onChange,
  placeholder = "Write formatted content…",
}: AdminRichTextEditorProps) {
  const [linkOpen, setLinkOpen] = useState(false);
  const [href, setHref] = useState("");
  const [text, setText] = useState("");
  const [newTab, setNewTab] = useState(true);
  const savedSelection = useRef<{ from: number; to: number } | null>(null);
  const urlInputRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
      }),
      Underline,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Link.configure({
        openOnClick: false,
        autolink: true,
        defaultProtocol: "https",
        protocols: ["http", "https", "mailto", "tel"],
        HTMLAttributes: {
          class: "text-[#087d8c] underline underline-offset-2",
          rel: "noopener noreferrer",
          target: null,
        },
      }),
      Table.configure({
        resizable: true,
        HTMLAttributes: { class: "blog-table" },
      }),
      TableRow,
      TableHeader,
      TableCell,
      Placeholder.configure({ placeholder }),
    ],
    content: value || "",
    editorProps: {
      attributes: {
        class:
          "tiptap min-h-[180px] px-3 py-3 text-sm leading-7 text-[#073646] outline-none max-w-none focus:outline-none",
      },
    },
    onUpdate: ({ editor: current }) => {
      const html = current.getHTML();
      onChange(html === "<p></p>" ? "" : html);
    },
  });

  useEffect(() => {
    if (!editor) return;
    const current = editor.getHTML();
    const next = value || "";
    if (next !== current && next !== (current === "<p></p>" ? "" : current)) {
      editor.commands.setContent(next || "", { emitUpdate: false });
    }
  }, [editor, value]);

  if (!editor) {
    return (
      <div className="min-h-[220px] rounded-xl border border-[#073646]/12 bg-[#f7fbfc]" />
    );
  }

  const currentEditor = editor;

  function openLinkPanel() {
    const { from, to } = currentEditor.state.selection;
    savedSelection.current = { from, to };
    const previous = currentEditor.getAttributes("link").href as string | undefined;
    const selected = currentEditor.state.doc.textBetween(from, to, " ");
    setHref(previous || "");
    setText(selected || "");
    setNewTab(!previous?.startsWith("/"));
    setLinkOpen(true);
    requestAnimationFrame(() => urlInputRef.current?.focus());
  }

  function applyLink() {
    const url = normalizeBlogLinkUrl(href);
    if (!url) {
      urlInputRef.current?.focus();
      return;
    }

    const range = savedSelection.current;
    const hasRange = Boolean(range && range.from !== range.to);
    const label = (text.trim() || url).replace(/</g, "");
    const linkAttrs =
      newTab && !url.startsWith("/")
        ? { href: url, target: "_blank" as const }
        : { href: url };

    if (hasRange && range) {
      const selectedNow = currentEditor.state.doc.textBetween(range.from, range.to, " ");
      const chain = currentEditor
        .chain()
        .focus()
        .setTextSelection({ from: range.from, to: range.to });

      if (label && label !== selectedNow) {
        chain.insertContent(label).setTextSelection({
          from: range.from,
          to: range.from + label.length,
        });
      }

      chain.extendMarkRange("link").setLink(linkAttrs).run();
    } else {
      const extra =
        newTab && !url.startsWith("/")
          ? ' target="_blank" rel="noopener noreferrer"'
          : "";
      currentEditor
        .chain()
        .focus()
        .insertContent(
          `<a href="${url.replace(/"/g, "")}"${extra}>${label}</a>`
        )
        .run();
    }

    savedSelection.current = null;
    setLinkOpen(false);
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-[#073646]/12 bg-white">
      <div className="flex flex-wrap items-center gap-0.5 border-b border-[#073646]/10 bg-[#f7fbfc] px-2 py-1.5">
        <ToolbarButton
          label="Bold"
          active={editor.isActive("bold")}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Italic"
          active={editor.isActive("italic")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Underline"
          active={editor.isActive("underline")}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <UnderlineIcon className="h-4 w-4" />
        </ToolbarButton>
        <span className="mx-1 h-5 w-px bg-[#073646]/15" />
        <ToolbarButton
          label="Heading"
          active={editor.isActive("heading", { level: 2 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          <Heading2 className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Subheading"
          active={editor.isActive("heading", { level: 3 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        >
          <Heading3 className="h-4 w-4" />
        </ToolbarButton>
        <span className="mx-1 h-5 w-px bg-[#073646]/15" />
        <ToolbarButton
          label="Bullet list"
          active={editor.isActive("bulletList")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Numbered list"
          active={editor.isActive("orderedList")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered className="h-4 w-4" />
        </ToolbarButton>
        <span className="mx-1 h-5 w-px bg-[#073646]/15" />
        <ToolbarButton
          label="Insert table"
          active={editor.isActive("table")}
          onClick={() =>
            editor
              .chain()
              .focus()
              .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
              .run()
          }
        >
          <Table2 className="h-4 w-4" />
        </ToolbarButton>
        {editor.isActive("table") ? (
          <>
            <ToolbarButton
              label="Add row"
              onClick={() => editor.chain().focus().addRowAfter().run()}
            >
              <Rows3 className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
              label="Add column"
              onClick={() => editor.chain().focus().addColumnAfter().run()}
            >
              <Plus className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
              label="Delete table"
              onClick={() => editor.chain().focus().deleteTable().run()}
            >
              <Trash2 className="h-4 w-4" />
            </ToolbarButton>
          </>
        ) : null}
        <span className="mx-1 h-5 w-px bg-[#073646]/15" />
        <ToolbarButton
          label="Align left"
          active={editor.isActive({ textAlign: "left" })}
          onClick={() => editor.chain().focus().setTextAlign("left").run()}
        >
          <AlignLeft className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Align center"
          active={editor.isActive({ textAlign: "center" })}
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
        >
          <AlignCenter className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Align right"
          active={editor.isActive({ textAlign: "right" })}
          onClick={() => editor.chain().focus().setTextAlign("right").run()}
        >
          <AlignRight className="h-4 w-4" />
        </ToolbarButton>
        <span className="mx-1 h-5 w-px bg-[#073646]/15" />
        <ToolbarButton label="Insert link" active={editor.isActive("link")} onClick={openLinkPanel}>
          <Link2 className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Remove link"
          onClick={() => currentEditor.chain().focus().unsetLink().run()}
        >
          <Link2Off className="h-4 w-4" />
        </ToolbarButton>
      </div>

      {linkOpen ? (
        <div className="border-b border-[#073646]/10 bg-[#f7fbfc] p-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]">
            Add a hyperlink
          </p>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Select a word in the article, paste the URL, then Apply. The selected
            text becomes the clickable link.
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {blogLinkPresets.map((preset) => (
              <button
                key={preset.url}
                type="button"
                onClick={() => {
                  setHref(preset.url);
                  if (!text) setText(preset.label);
                  setNewTab(false);
                }}
                className="rounded-full border border-[#073646]/12 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#073646] hover:border-[#d4af37]"
              >
                {preset.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setHref(`https://wa.me/${siteConfig.whatsappNumber}`);
                if (!text) setText("WhatsApp us");
                setNewTab(true);
              }}
              className="rounded-full border border-[#073646]/12 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#073646] hover:border-[#d4af37]"
            >
              WhatsApp
            </button>
            <button
              type="button"
              onClick={() => {
                setHref(`mailto:${siteConfig.contactEmail}`);
                if (!text) setText(siteConfig.contactEmail);
                setNewTab(false);
              }}
              className="rounded-full border border-[#073646]/12 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#073646] hover:border-[#d4af37]"
            >
              Email
            </button>
            <button
              type="button"
              onClick={() => {
                setHref(`tel:${siteConfig.phoneNumber.replace(/\s+/g, "")}`);
                if (!text) setText(siteConfig.phoneNumber);
                setNewTab(false);
              }}
              className="rounded-full border border-[#073646]/12 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#073646] hover:border-[#d4af37]"
            >
              Phone
            </button>
          </div>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                Text in article
              </span>
              <input
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="delay approvals"
                className="w-full rounded-lg border border-[#073646]/12 bg-white px-3 py-2 text-sm outline-none focus:border-[#d4af37]"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                Paste URL
              </span>
              <input
                ref={urlInputRef}
                value={href}
                onChange={(event) => setHref(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    applyLink();
                  }
                }}
                placeholder="https://example.com or /eligibility"
                className="w-full rounded-lg border border-[#073646]/12 bg-white px-3 py-2 text-sm outline-none focus:border-[#d4af37]"
              />
            </label>
          </div>
          <label className="mt-2 flex items-center gap-2 text-xs text-slate-600">
            <input
              type="checkbox"
              checked={newTab}
              onChange={(event) => setNewTab(event.target.checked)}
              className="accent-[#d4af37]"
            />
            Open in a new tab
          </label>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={applyLink}
              className="rounded-full bg-[#073646] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#087d8c]"
            >
              Apply link
            </button>
            <button
              type="button"
              onClick={() => {
                savedSelection.current = null;
                setLinkOpen(false);
              }}
              className="rounded-full border border-[#073646]/15 bg-white px-4 py-1.5 text-xs font-semibold text-[#073646]"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : null}

      <EditorContent editor={editor} />
    </div>
  );
}
