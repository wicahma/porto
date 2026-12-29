"use client";

import { useMemo } from "react";
import { useExperiences } from "@/hooks/queries/experience.wrapper";
import { FALLBACK_EXPERIENCES } from "@/constants/experience-page";
import { isLogoSource } from "@/utils/helper/experience-logo";
import { experienceHref } from "@/utils/helper/experience";
import type {
  ApiExperienceItem,
  DisplayExperienceItem,
  ExperiencePageItem,
} from "@/interface/pages/experience-page.interface";

const isExperiencePayload = (
  value: unknown,
): value is { experiences?: ApiExperienceItem[] } =>
  typeof value === "object" && value !== null && "experiences" in value;

export function useSimpleExperiencePage() {
  const { data, isLoading } = useExperiences(1, 100);

  const experiences = useMemo<DisplayExperienceItem[]>(() => {
    const payload: unknown = data;
    const rawList = isExperiencePayload(payload)
      ? payload.experiences
      : undefined;

    let source: ExperiencePageItem[];
    if (!rawList || rawList.length === 0) {
      source = FALLBACK_EXPERIENCES;
    } else {
      source = rawList.map((item, index) => {
        const jobs = (item.jobs || []).map((job, jobIndex) => {
          const startYear = job.start_date
            ? new Date(job.start_date).getFullYear()
            : 2023;
          const endYear = job.is_current
            ? "Present"
            : job.end_date
              ? new Date(job.end_date).getFullYear().toString()
              : "2024";

          return {
            id: `job-${index}-${jobIndex}`,
            role: job.position || "Software Developer",
            period: `${startYear} - ${endYear}`,
            isCurrent: Boolean(job.is_current),
            description:
              job.description ||
              "Contributed to core application engineering and delivered scalable services.",
            competency: job.competency || [
              "Architected scalable services and microservices components.",
              "Optimized database performance, caching layers, and reliability.",
              "Maintained high code quality and test coverage.",
            ],
          };
        });

        return {
          id: item.id || `exp-real-${index}`,
          company: item.company || "Tech Company",
          location: item.location || "Indonesia",
          duration: item.total_duration,
          tags: item.tags || ["Go", "Next.js", "PostgreSQL"],
          logo: isLogoSource(item.logo) ? item.logo : undefined,
          jobs:
            jobs.length > 0
              ? jobs
              : [
                  {
                    id: `default-job-${index}`,
                    role: "Software Engineer",
                    period: "2023 - Present",
                    isCurrent: true,
                    description:
                      "Developed scalable backend systems and high-availability APIs.",
                    competency: [
                      "Developed scalable backend systems and high-availability APIs.",
                      "Designed database schemas, indexing strategies, and optimized query performance.",
                    ],
                  },
                ],
        };
      });
    }

    return source.map((item, index) => ({
      ...item,
      href: experienceHref(item.id),
      serial: String(index + 1).padStart(2, "0"),
      roleCountLabel: item.jobs.length === 1 ? "role" : "roles",
    }));
  }, [data]);

  return { experiences, isLoading };
}
