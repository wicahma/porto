"use client";

import { useMemo } from "react";
import { useProjects } from "@/hooks/queries/project.wrapper";
import { FALLBACK_PROJECTS } from "@/constants/project-page";
import type { TProjectRow } from "@/interface/entities/project.interface";
import type {
  DisplayProjectItem,
  ProjectPageItem,
} from "@/interface/pages/project-page.interface";

const isProjectPayload = (
  value: unknown,
): value is { projects?: TProjectRow[] } =>
  typeof value === "object" && value !== null && "projects" in value;

export function useSimpleProjectPage() {
  const { data, isLoading } = useProjects(1, 100);

  const projects = useMemo<DisplayProjectItem[]>(() => {
    const payload: unknown = data;
    const rawList = isProjectPayload(payload) ? payload.projects : undefined;

    let source: ProjectPageItem[];
    if (!rawList || rawList.length === 0) {
      source = FALLBACK_PROJECTS;
    } else {
      source = rawList.map((item) => ({
        id: item.id,
        title: item.title || "Untitled Project",
        description: item.description || "Software engineering project.",
        problem: item.problem || undefined,
        solution: item.solution || undefined,
        year: item.year || "2024",
        tags: item.tags || ["Go", "TypeScript"],
        link: item.link || undefined,
      }));
    }

    return source.map((item, index) => ({
      ...item,
      serial: `PRJ-${String(index + 1).padStart(2, "0")} · ${item.year ?? "—"}`,
    }));
  }, [data]);

  return { projects, isLoading };
}
