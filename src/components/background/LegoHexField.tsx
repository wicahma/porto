"use client";

import { useLegoHexField } from "@/hooks/background/use-lego-hex-field";
import type { HexFieldProps } from "./lego-types";

export default function LegoHexField({ label, value, onChange }: HexFieldProps) {
  const { draft, handleDraftChange, handleColorChange, commit, handleKeyDown } =
    useLegoHexField({ value, onChange });

  return (
    <label className="flex items-center justify-between gap-2">
      <span className="text-[10px] uppercase tracking-wider text-neutral-500">
        {label}
      </span>
      <span className="flex items-center gap-1">
        <input
          type="color"
          value={value}
          onChange={handleColorChange}
          className="h-5 w-5 cursor-pointer rounded-sm border border-[var(--line)] bg-transparent p-0"
        />
        <input
          value={draft}
          onChange={handleDraftChange}
          onBlur={commit}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          className="w-[74px] rounded-sm border border-[var(--line)] bg-black/40 px-1 py-0.5 font-mono text-[10px] uppercase text-neutral-300 outline-none focus:border-[var(--signal)]"
        />
      </span>
    </label>
  );
}
