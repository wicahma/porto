"use client";

import Tooltip from "@/components/atoms/popups/Tooltip";
import { Sparkles } from "lucide-react";

export default function AiGeneratedChip() {
  return (
    <Tooltip
      position="bottom"
      content={
        <div className="w-72 p-4 sm:w-80">
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--signal)]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            AI Content Identifier
          </p>
          <p className="mt-2 text-xs leading-relaxed text-neutral-300">
            This article is the result of research and was created with AI
            based on real data, then manually reviewed and curated by the
            owner.
          </p>
        </div>
      }
    >
      <span
        tabIndex={0}
        className="inline-flex h-8 cursor-help items-center gap-1.5 border border-[var(--line-strong)] bg-[var(--ink-800)] px-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--signal)] transition-colors hover:border-[var(--signal)] focus-visible:border-[var(--signal)] focus-visible:outline-none"
      >
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        AI Generated
      </span>
    </Tooltip>
  );
}
