"use client";

import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

/** Minimal rich-text editor (headings, bold, italic, lists, links). Output HTML is sanitized on the server. */
export function RichTextEditor({
  id,
  value,
  onChange,
  invalid,
}: {
  id: string;
  value: string;
  onChange: (html: string) => void;
  invalid?: boolean;
}) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        code: false,
        codeBlock: false,
        horizontalRule: false,
        link: { openOnClick: false, autolink: true, protocols: ["http", "https", "mailto", "tel"] },
      }),
    ],
    content: value,
    editorProps: {
      attributes: {
        id,
        class: "prose-gec min-h-40 px-3.5 py-3 text-[0.9375rem] focus:outline-none",
        "aria-multiline": "true",
        role: "textbox",
      },
    },
    onUpdate: ({ editor: e }) => onChange(e.isEmpty ? "" : e.getHTML()),
  });

  const state = useEditorState({
    editor,
    selector: ({ editor: e }) =>
      e
        ? {
            bold: e.isActive("bold"),
            italic: e.isActive("italic"),
            h2: e.isActive("heading", { level: 2 }),
            h3: e.isActive("heading", { level: 3 }),
            ul: e.isActive("bulletList"),
            ol: e.isActive("orderedList"),
            link: e.isActive("link"),
          }
        : null,
  });

  const tool = (label: string, active: boolean | undefined, run: () => void, aria: string) => (
    <button
      type="button"
      onClick={run}
      aria-label={aria}
      aria-pressed={!!active}
      className={`min-w-9 rounded-md px-2 py-1 text-sm font-medium ${active ? "bg-ink text-white" : "hover:bg-surface"}`}
    >
      {label}
    </button>
  );

  const setLink = () => {
    if (!editor) return;
    const prev = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Link URL (leave empty to remove)", prev ?? "https://");
    if (url === null) return;
    if (url === "") editor.chain().focus().unsetLink().run();
    else editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  return (
    <div
      className={`mt-1.5 overflow-hidden rounded-lg border bg-white focus-within:border-brand ${invalid ? "border-brand" : "border-line"}`}
    >
      <div role="toolbar" aria-label="Formatting" className="flex flex-wrap gap-1 border-b border-line p-1.5">
        {tool("B", state?.bold, () => editor?.chain().focus().toggleBold().run(), "Bold")}
        {tool("I", state?.italic, () => editor?.chain().focus().toggleItalic().run(), "Italic")}
        {tool("H2", state?.h2, () => editor?.chain().focus().toggleHeading({ level: 2 }).run(), "Heading 2")}
        {tool("H3", state?.h3, () => editor?.chain().focus().toggleHeading({ level: 3 }).run(), "Heading 3")}
        {tool("• List", state?.ul, () => editor?.chain().focus().toggleBulletList().run(), "Bullet list")}
        {tool("1. List", state?.ol, () => editor?.chain().focus().toggleOrderedList().run(), "Numbered list")}
        {tool("Link", state?.link, setLink, "Link")}
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
