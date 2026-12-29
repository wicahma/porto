"use client";

import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import Color from "@tiptap/extension-color";
import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { Table } from "@tiptap/extension-table";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import TableRow from "@tiptap/extension-table-row";
import TextAlign from "@tiptap/extension-text-align";
import { TextStyle } from "@tiptap/extension-text-style";
import Underline from "@tiptap/extension-underline";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { common, createLowlight } from "lowlight";
import { useCallback, useEffect, useState } from "react";
import type {
  ColorInputHandler,
  WysiwygCommand,
  WysiwygEditorHandlers,
  WysiwygEditorState,
} from "@/interface/molecules/wysiwyg-editor";

const lowlight = createLowlight(common);

export function useWysiwygEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}): {
  state: WysiwygEditorState;
  handlers: WysiwygEditorHandlers;
} {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        codeBlock: false,
      }),
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-pink-500 underline cursor-pointer",
        },
      }),
      Image.configure({
        HTMLAttributes: {
          class: "max-w-full h-auto rounded-lg",
        },
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Highlight.configure({
        multicolor: true,
      }),
      TextStyle,
      Color,
      Table.configure({
        resizable: true,
        HTMLAttributes: {
          class: "border-collapse table-auto w-full",
        },
      }),
      TableRow,
      TableHeader.configure({
        HTMLAttributes: {
          class: "border border-neutral-700 bg-neutral-800 p-2",
        },
      }),
      TableCell.configure({
        HTMLAttributes: {
          class: "border border-neutral-700 p-2",
        },
      }),
      CodeBlockLowlight.configure({
        lowlight,
        HTMLAttributes: {
          class:
            "bg-neutral-900 text-neutral-100 p-4 rounded-lg font-mono text-sm overflow-x-auto",
        },
      }),
    ],
    content: value,
    editorProps: {
      attributes: {
        class:
          "prose prose-invert max-w-none min-h-[400px] focus:outline-none p-4 text-white",
      },
    },
    onUpdate: ({ editor: currentEditor }) => {
      onChange(currentEditor.getHTML());
    },
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value);
    }
  }, [value, editor]);

  const run = useCallback(
    (command: WysiwygCommand) => {
      if (!editor) return;
      const chain = editor.chain().focus();
      switch (command) {
        case "bold":
          chain.toggleBold().run();
          break;
        case "italic":
          chain.toggleItalic().run();
          break;
        case "underline":
          chain.toggleUnderline().run();
          break;
        case "strike":
          chain.toggleStrike().run();
          break;
        case "code":
          chain.toggleCode().run();
          break;
        case "heading1":
          chain.toggleHeading({ level: 1 }).run();
          break;
        case "heading2":
          chain.toggleHeading({ level: 2 }).run();
          break;
        case "heading3":
          chain.toggleHeading({ level: 3 }).run();
          break;
        case "bulletList":
          chain.toggleBulletList().run();
          break;
        case "orderedList":
          chain.toggleOrderedList().run();
          break;
        case "blockquote":
          chain.toggleBlockquote().run();
          break;
        case "alignLeft":
          chain.setTextAlign("left").run();
          break;
        case "alignCenter":
          chain.setTextAlign("center").run();
          break;
        case "alignRight":
          chain.setTextAlign("right").run();
          break;
        case "alignJustify":
          chain.setTextAlign("justify").run();
          break;
        case "highlight":
          chain.toggleHighlight().run();
          break;
        case "codeBlock":
          chain.toggleCodeBlock().run();
          break;
        case "horizontalRule":
          chain.setHorizontalRule().run();
          break;
        case "undo":
          chain.undo().run();
          break;
        case "redo":
          chain.redo().run();
          break;
      }
    },
    [editor],
  );

  const setTextColor = useCallback(
    (color: string) => {
      editor?.chain().focus().setColor(color).run();
    },
    [editor],
  );

  const handleColorInput = useCallback<ColorInputHandler>(
    (event) => {
      setTextColor(event.currentTarget.value);
    },
    [setTextColor],
  );

  const setLink = useCallback(() => {
    if (!editor) return;

    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("URL", previousUrl);

    if (url === null) return;

    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }

    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  }, [editor]);

  const addImage = useCallback(() => {
    if (!editor) return;

    const url = window.prompt("Image URL");

    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  }, [editor]);

  const addTable = useCallback(() => {
    if (!editor) return;

    editor
      .chain()
      .focus()
      .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
      .run();
  }, [editor]);

  const active: Record<WysiwygCommand, boolean> = {
    bold: editor?.isActive("bold") ?? false,
    italic: editor?.isActive("italic") ?? false,
    underline: editor?.isActive("underline") ?? false,
    strike: editor?.isActive("strike") ?? false,
    code: editor?.isActive("code") ?? false,
    heading1: editor?.isActive("heading", { level: 1 }) ?? false,
    heading2: editor?.isActive("heading", { level: 2 }) ?? false,
    heading3: editor?.isActive("heading", { level: 3 }) ?? false,
    bulletList: editor?.isActive("bulletList") ?? false,
    orderedList: editor?.isActive("orderedList") ?? false,
    blockquote: editor?.isActive("blockquote") ?? false,
    alignLeft: editor?.isActive({ textAlign: "left" }) ?? false,
    alignCenter: editor?.isActive({ textAlign: "center" }) ?? false,
    alignRight: editor?.isActive({ textAlign: "right" }) ?? false,
    alignJustify: editor?.isActive({ textAlign: "justify" }) ?? false,
    highlight: editor?.isActive("highlight") ?? false,
    codeBlock: editor?.isActive("codeBlock") ?? false,
    horizontalRule: false,
    undo: false,
    redo: false,
  };

  const state: WysiwygEditorState = {
    isReady: isMounted && Boolean(editor),
    editor,
    active,
    canUndo: editor?.can().undo() ?? false,
    canRedo: editor?.can().redo() ?? false,
    textColor: editor?.getAttributes("textStyle").color || "#ffffff",
  };

  const handlers: WysiwygEditorHandlers = {
    run,
    setTextColor,
    handleColorInput,
    setLink,
    addImage,
    addTable,
  };

  return { state, handlers };
}
