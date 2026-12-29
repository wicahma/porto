"use client";

import type { ProjectRowProps } from "@/interface/molecules/project-row";

export function useProjectRow({ project, onDelete }: ProjectRowProps) {
  const tags = project.tags ?? [];
  const tagsText = tags.slice(0, 2).join(", ");
  const extraTagsText = tags.length > 2 ? ` +${tags.length - 2}` : "";
  const hasLink = Boolean(project.link);
  const editHref = `/admin/projects/${project.id}`;

  const handleDelete = () => {
    onDelete(project.id);
  };

  return {
    data: { tagsText, extraTagsText, hasLink, editHref },
    handlers: { handleDelete },
  };
}
