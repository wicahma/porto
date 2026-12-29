"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useProjectCount, useProjects } from "@/hooks/queries/project.wrapper";
import { FEATURED_FOUR_PROJECTS, TARGET_ORDER } from "@/constants/projects";
import type { TProjectRow } from "@/interface/entities/project.interface";
import type {
  ProjectDetailData,
  ProjectListItem,
} from "@/interface/molecules/project-detail";

export function useSimpleProjectList() {
  const router = useRouter();
  const [isExpanded, setIsExpanded] = useState(true);
  const [selectedProject, setSelectedProject] =
    useState<ProjectDetailData | null>(null);

  const { data: countData } = useProjectCount();
  const { data: projectData, isLoading: isProjectsLoading } = useProjects(
    1,
    20,
    true,
  );
  const count = countData ?? 9;

  const rawProjects = (projectData as { projects?: TProjectRow[] } | undefined)
    ?.projects;
  const isLoading =
    isProjectsLoading && (!rawProjects || rawProjects.length === 0);

  const projects = useMemo<ProjectListItem[]>(() => {
    let featured: ProjectDetailData[];
    if (!rawProjects || rawProjects.length === 0) {
      featured = FEATURED_FOUR_PROJECTS;
    } else {
      const matched = TARGET_ORDER.map((name) => {
        const found = rawProjects.find((p) =>
          p.title?.toLowerCase().includes(name.toLowerCase()),
        );
        if (found) {
          let link = found.link || "";
          if (name === "Onesist" && !link.includes("onesist.rogasper.com")) {
            link = "https://onesist.rogasper.com";
          } else if (
            name === "TypeScript Gateway" &&
            !link.includes("tsgate.diama.dev")
          ) {
            link = "https://tsgate.diama.dev";
          }
          return { ...found, link };
        }
        return FEATURED_FOUR_PROJECTS.find((f) =>
          f.title?.toLowerCase().includes(name.toLowerCase()),
        );
      }).filter((item): item is ProjectDetailData => Boolean(item));
      featured = matched.length === 4 ? matched : FEATURED_FOUR_PROJECTS;
    }

    return featured.map((project, idx) => ({
      ...project,
      variant: idx === 0 || idx === 3 ? "wide" : "compact",
      tilt: idx === 0 ? -1 : idx === 1 ? 1 : idx === 2 ? -0.8 : 0.8,
    }));
  }, [rawProjects]);

  const toggleExpanded = () => {
    setIsExpanded((prev) => !prev);
  };
  const collapse = () => {
    setIsExpanded(false);
  };
  const selectProject = (project: ProjectDetailData) => {
    setSelectedProject(project);
  };
  const closeProject = () => {
    setSelectedProject(null);
  };
  const goToProjectArchive = () => {
    router.push("/project");
  };

  return {
    data: { count, projects },
    state: { isLoading, isExpanded, selectedProject },
    handlers: {
      toggleExpanded,
      collapse,
      selectProject,
      closeProject,
      goToProjectArchive,
    },
  };
}
