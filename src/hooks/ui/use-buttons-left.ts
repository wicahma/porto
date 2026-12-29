"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { useExperiences } from "@/hooks/queries/experience.wrapper";
import { useProjects } from "@/hooks/queries/project.wrapper";
import { downloadCvPdf } from "@/utils/helper/cv-download";
import type { ExperienceWithJobs } from "@/interface/entities/experience.interface";
import type { Project } from "@/interface/entities/project.interface";

export function useButtonsLeft() {
  const [isGenerating, setIsGenerating] = useState(false);
  const { data: experiencesData } = useExperiences(1, 100);
  const { data: projectsData } = useProjects(1, 100);

  const handleDownloadCV = async () => {
    try {
      setIsGenerating(true);

      const experiences =
        (experiencesData as { experiences?: ExperienceWithJobs[] } | undefined)
          ?.experiences ?? [];
      const projects =
        (projectsData as { projects?: Project[] } | undefined)?.projects ?? [];

      await downloadCvPdf(experiences, projects);

      toast.success("CV downloaded successfully!");
    } catch {
      toast.error("Failed to generate CV. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRedirectToEmail = () => {
    const email = process.env.NEXT_PUBLIC_EMAIL;
    if (!email) return;
    window.open(`mailto:${email}`, "_blank");
  };

  return { isGenerating, handleDownloadCV, handleRedirectToEmail };
}
