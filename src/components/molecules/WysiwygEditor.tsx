"use client";

import { EditorContent } from "@tiptap/react";
import { useWysiwygEditor } from "@/hooks/ui/use-wysiwyg-editor";
import type { WysiwygEditorProps } from "@/interface/molecules/wysiwyg-editor";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Code,
  Heading1,
  Heading2,
  Heading3,
  Highlighter,
  Image as ImageIcon,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Minus,
  Quote,
  Redo,
  Strikethrough,
  Table as TableIcon,
  Type,
  Underline as UnderlineIcon,
  Undo,
} from "lucide-react";

export default function WysiwygEditor({
  value,
  onChange,
}: WysiwygEditorProps) {
  const {
    state: {
      isReady,
      editor,
      active,
      canUndo,
      canRedo,
      textColor,
    },
    handlers: {
      run,
      handleColorInput,
      setLink,
      addImage,
      addTable,
    },
  } = useWysiwygEditor({ value, onChange });

  if (!isReady) {
    return (
      <div className="border border-neutral-700 rounded-lg bg-neutral-800/50 overflow-hidden">
        <div className="border-b border-neutral-700 bg-neutral-900/50 p-2 h-[52px] animate-pulse">
          <div className="h-8 bg-neutral-700 rounded w-full"></div>
        </div>
        <div className="p-4 min-h-[400px] animate-pulse">
          <div className="space-y-3">
            <div className="h-4 bg-neutral-700 rounded w-3/4"></div>
            <div className="h-4 bg-neutral-700 rounded w-full"></div>
            <div className="h-4 bg-neutral-700 rounded w-5/6"></div>
          </div>
        </div>
        <div className="px-4 py-2 border-t border-neutral-700 bg-neutral-900/50">
          <div className="h-3 bg-neutral-700 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-neutral-700 rounded-lg bg-neutral-800/50 overflow-hidden">
      <div className="border-b border-neutral-700 bg-neutral-900/50 p-2 flex flex-wrap gap-1">
        <div className="flex gap-1 border-r border-neutral-700 pr-2">
          <ToolbarButton
            onClick={() => run("bold")}
            active={active.bold}
            title="Bold"
          >
            <Bold className="h-4 w-4" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => run("italic")}
            active={active.italic}
            title="Italic"
          >
            <Italic className="h-4 w-4" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => run("underline")}
            active={active.underline}
            title="Underline"
          >
            <UnderlineIcon className="h-4 w-4" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => run("strike")}
            active={active.strike}
            title="Strikethrough"
          >
            <Strikethrough className="h-4 w-4" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => run("code")}
            active={active.code}
            title="Inline Code"
          >
            <Code className="h-4 w-4" />
          </ToolbarButton>
        </div>

        <div className="flex gap-1 border-r border-neutral-700 pr-2">
          <ToolbarButton
            onClick={() => run("heading1")}
            active={active.heading1}
            title="Heading 1"
          >
            <Heading1 className="h-4 w-4" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => run("heading2")}
            active={active.heading2}
            title="Heading 2"
          >
            <Heading2 className="h-4 w-4" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => run("heading3")}
            active={active.heading3}
            title="Heading 3"
          >
            <Heading3 className="h-4 w-4" />
          </ToolbarButton>
        </div>

        <div className="flex gap-1 border-r border-neutral-700 pr-2">
          <ToolbarButton
            onClick={() => run("bulletList")}
            active={active.bulletList}
            title="Bullet List"
          >
            <List className="h-4 w-4" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => run("orderedList")}
            active={active.orderedList}
            title="Ordered List"
          >
            <ListOrdered className="h-4 w-4" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => run("blockquote")}
            active={active.blockquote}
            title="Blockquote"
          >
            <Quote className="h-4 w-4" />
          </ToolbarButton>
        </div>

        <div className="flex gap-1 border-r border-neutral-700 pr-2">
          <ToolbarButton
            onClick={() => run("alignLeft")}
            active={active.alignLeft}
            title="Align Left"
          >
            <AlignLeft className="h-4 w-4" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => run("alignCenter")}
            active={active.alignCenter}
            title="Align Center"
          >
            <AlignCenter className="h-4 w-4" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => run("alignRight")}
            active={active.alignRight}
            title="Align Right"
          >
            <AlignRight className="h-4 w-4" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => run("alignJustify")}
            active={active.alignJustify}
            title="Justify"
          >
            <AlignJustify className="h-4 w-4" />
          </ToolbarButton>
        </div>

        <div className="flex gap-1 border-r border-neutral-700 pr-2">
          <ToolbarButton
            onClick={() => run("highlight")}
            active={active.highlight}
            title="Highlight"
          >
            <Highlighter className="h-4 w-4" />
          </ToolbarButton>
          <div className="flex items-center gap-1">
            <input
              type="color"
              onInput={handleColorInput}
              value={textColor}
              className="w-8 h-8 rounded cursor-pointer bg-transparent"
              title="Text Color"
            />
          </div>
        </div>

        <div className="flex gap-1 border-r border-neutral-700 pr-2">
          <ToolbarButton onClick={setLink} title="Insert Link">
            <LinkIcon className="h-4 w-4" />
          </ToolbarButton>
          <ToolbarButton onClick={addImage} title="Insert Image">
            <ImageIcon className="h-4 w-4" />
          </ToolbarButton>
          <ToolbarButton onClick={addTable} title="Insert Table">
            <TableIcon className="h-4 w-4" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => run("codeBlock")}
            active={active.codeBlock}
            title="Code Block"
          >
            <Type className="h-4 w-4" />
          </ToolbarButton>
        </div>

        <div className="flex gap-1 border-r border-neutral-700 pr-2">
          <ToolbarButton
            onClick={() => run("horizontalRule")}
            title="Horizontal Rule"
          >
            <Minus className="h-4 w-4" />
          </ToolbarButton>
        </div>

        <div className="flex gap-1">
          <ToolbarButton
            onClick={() => run("undo")}
            disabled={!canUndo}
            title="Undo"
          >
            <Undo className="h-4 w-4" />
          </ToolbarButton>
          <ToolbarButton
            onClick={() => run("redo")}
            disabled={!canRedo}
            title="Redo"
          >
            <Redo className="h-4 w-4" />
          </ToolbarButton>
        </div>
      </div>

      <EditorContent editor={editor} />

      <div className="px-4 py-2 border-t border-neutral-700 bg-neutral-900/50">
        <p className="text-xs text-neutral-500">
          Rich text editor with formatting, images, tables, and more
        </p>
      </div>
    </div>
  );
}

interface ToolbarButtonProps {
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  title?: string;
  children: React.ReactNode;
}

function ToolbarButton({
  onClick,
  active = false,
  disabled = false,
  title,
  children,
}: ToolbarButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`
        p-2 rounded transition-colors
        ${
          active
            ? "bg-pink-600 text-white"
            : "text-neutral-400 hover:text-white hover:bg-neutral-700"
        }
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
      `}
    >
      {children}
    </button>
  );
}
