import type { Editor } from "@tiptap/react";
import type { ComponentProps } from "react";

export type WysiwygCommand =
  | "bold"
  | "italic"
  | "underline"
  | "strike"
  | "code"
  | "heading1"
  | "heading2"
  | "heading3"
  | "bulletList"
  | "orderedList"
  | "blockquote"
  | "alignLeft"
  | "alignCenter"
  | "alignRight"
  | "alignJustify"
  | "highlight"
  | "codeBlock"
  | "horizontalRule"
  | "undo"
  | "redo";

export interface WysiwygEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export interface WysiwygEditorState {
  isReady: boolean;
  editor: Editor | null;
  active: Record<WysiwygCommand, boolean>;
  canUndo: boolean;
  canRedo: boolean;
  textColor: string;
}

export type ColorInputHandler = NonNullable<
  ComponentProps<"input">["onInput"]
>;

export interface WysiwygEditorHandlers {
  run: (command: WysiwygCommand) => void;
  setTextColor: (color: string) => void;
  handleColorInput: ColorInputHandler;
  setLink: () => void;
  addImage: () => void;
  addTable: () => void;
}
