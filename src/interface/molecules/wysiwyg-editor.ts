import type { Editor } from "@tiptap/react";
import type { ChangeEvent } from "react";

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

export interface WysiwygEditorHandlers {
  run: (command: WysiwygCommand) => void;
  setTextColor: (color: string) => void;
  handleColorInput: (event: ChangeEvent<HTMLInputElement>) => void;
  setLink: () => void;
  addImage: () => void;
  addTable: () => void;
}
