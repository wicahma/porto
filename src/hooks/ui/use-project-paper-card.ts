"use client";

import type { ProjectPaperCardProps } from "@/interface/molecules/project-detail";

export function useProjectPaperCard({
  project,
  variant = "full",
  onClick,
}: ProjectPaperCardProps) {
  const isCompact = variant === "compact";
  const tags = (project.tags ?? []).slice(0, isCompact ? 3 : 4);
  const problemText = project.problem ?? "—";
  const solutionText = project.solution ?? "—";
  const openTitle = `Open ${project.title}`;

  const handleActivate = () => {
    onClick?.();
  };
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleActivate();
    }
  };
  const handleLinkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return {
    state: { isCompact, tags, problemText, solutionText, openTitle },
    handlers: { handleActivate, handleKeyDown, handleLinkClick },
  };
}
