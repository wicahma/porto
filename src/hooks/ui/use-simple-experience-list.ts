"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useReducedMotion } from "motion/react";
import { useExperiences } from "@/hooks/queries/experience.wrapper";
import { useCssColors } from "@/hooks/useCssColors";
import { DEFAULT_EXPERIENCES } from "@/constants/experience-list";
import {
  companyPhotoFallback,
  isLogoSource,
} from "@/utils/helper/experience-logo";
import { experienceHref } from "@/utils/helper/experience";
import type { ExperiencePositionSummary } from "@/interface/entities/experience.interface";
import type {
  ApiExperienceItem,
  CardExperience,
  ExperienceCardMotion,
  ExperienceCardView,
  ExperienceIndicator,
  SimpleExperienceListProps,
} from "@/interface/molecules/experience-list";

export function useSimpleExperienceList({
  autoSlide = false,
  autoSlideInterval = 4000,
  pauseOnHover = true,
  showArrows = true,
  showIndicators = true,
}: SimpleExperienceListProps) {
  const router = useRouter();
  const { data: experiencesData } = useExperiences(1, 10);
  const [centerIndex, setCenterIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const experiences = useMemo<CardExperience[]>(() => {
    const rawList = (
      experiencesData as unknown as { experiences?: ApiExperienceItem[] }
    )?.experiences;

    if (!rawList || rawList.length === 0) {
      return DEFAULT_EXPERIENCES;
    }

    const mapped: CardExperience[] = rawList.map((item, index) => {
      const newestJob =
        item.jobs && item.jobs.length > 0 ? item.jobs[0] : undefined;
      const startYear = newestJob?.start_date
        ? new Date(newestJob.start_date).getFullYear()
        : 2023;
      const endYear = newestJob?.is_current
        ? "Present"
        : newestJob?.end_date
          ? new Date(newestJob.end_date).getFullYear().toString()
          : "2024";

      const positions: ExperiencePositionSummary[] = (item.jobs || []).map(
        (job) => {
          const jobStart = job.start_date
            ? new Date(job.start_date).getFullYear()
            : 2023;
          const jobEnd = job.is_current
            ? "Present"
            : job.end_date
              ? new Date(job.end_date).getFullYear().toString()
              : "2024";

          return {
            role: job.position || "Software Developer",
            period: `${jobStart} - ${jobEnd}`,
            description: job.description || "",
            competency: job.competency || [],
            isCurrent: job.is_current,
          };
        },
      );

      return {
        id: item.id || `exp-real-${index}`,
        company: item.company || "Tech Company",
        role: newestJob?.position || "Software Developer",
        period: `${startYear} - ${endYear}`,
        location: item.location || "Indonesia",
        tags: item.tags || ["Go", "Next.js", "PostgreSQL"],
        logo: isLogoSource(item.logo) ? item.logo : undefined,
        image: item.image || companyPhotoFallback(item.company),
        description:
          newestJob?.description ||
          "Built modern web systems and scalable services.",
        competency: newestJob?.competency || [
          "Developed scalable backend systems and high-availability APIs.",
          "Designed database schemas, indexing strategies, and optimized query performance.",
          "Collaborated across engineering squads to deliver robust client features.",
        ],
        positions,
      };
    });

    while (mapped.length < 5) {
      mapped.push(
        DEFAULT_EXPERIENCES[mapped.length % DEFAULT_EXPERIENCES.length],
      );
    }

    return mapped;
  }, [experiencesData]);

  const total = experiences.length;

  const navigate = useCallback(
    (dir: "next" | "prev") => {
      setCenterIndex((prev) => {
        if (dir === "next") {
          return (prev + 1) % total;
        }
        return (prev - 1 + total) % total;
      });
    },
    [total],
  );

  // Auto-slide effect with customizable interval and pause-on-hover
  useEffect(() => {
    if (
      !autoSlide ||
      reduceMotion ||
      (pauseOnHover && isHovered) ||
      total <= 1
    ) {
      return;
    }

    const timer = setInterval(() => {
      navigate("next");
    }, autoSlideInterval);

    return () => clearInterval(timer);
  }, [
    autoSlide,
    autoSlideInterval,
    pauseOnHover,
    isHovered,
    total,
    navigate,
    reduceMotion,
  ]);

  const color = useCssColors(["--ink-600", "--line", "--ink-650", "--ink-710"]);

  const getCardStyle = useCallback(
    (offset: number): ExperienceCardMotion => {
      const step = isMobile ? 130 : 320;
      const farStep = isMobile ? 240 : 600;

      if (offset === 0) {
        return {
          x: 0,
          scale: 1,
          opacity: 1,
          zIndex: 30,
          backgroundColor: color("--ink-600"),
          border: "1px solid rgba(115, 115, 115, 0.4)",
          boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.7)",
        };
      }

      if (offset === -1) {
        return {
          x: -step,
          scale: 0.85,
          opacity: 0.75,
          zIndex: 20,
          backgroundColor: color("--line"),
          border: "1px solid rgba(64, 64, 64, 0.4)",
          boxShadow: "0 10px 20px -5px rgba(0, 0, 0, 0.5)",
        };
      }

      if (offset === 1) {
        return {
          x: step,
          scale: 0.85,
          opacity: 0.75,
          zIndex: 20,
          backgroundColor: color("--line"),
          border: "1px solid rgba(64, 64, 64, 0.4)",
          boxShadow: "0 10px 20px -5px rgba(0, 0, 0, 0.5)",
        };
      }

      if (offset === -2) {
        return {
          x: -farStep,
          scale: 0.7,
          opacity: 0.45,
          zIndex: 10,
          backgroundColor: color("--ink-650"),
          border: "1px solid transparent",
          boxShadow: "none",
        };
      }

      if (offset === 2) {
        return {
          x: farStep,
          scale: 0.7,
          opacity: 0.45,
          zIndex: 10,
          backgroundColor: color("--ink-650"),
          border: "1px solid transparent",
          boxShadow: "none",
        };
      }

      return {
        x: offset > 0 ? farStep + 140 : -farStep - 140,
        scale: 0.5,
        opacity: 0,
        zIndex: 0,
        backgroundColor: color("--ink-710"),
        border: "1px solid transparent",
        boxShadow: "none",
      };
    },
    [color, isMobile],
  );

  const cards = useMemo<ExperienceCardView[]>(
    () =>
      experiences.map((item, index) => {
        let offset = index - centerIndex;
        while (offset > total / 2) offset -= total;
        while (offset < -total / 2) offset += total;

        const isCenter = offset === 0;
        const isLeft = offset < 0;
        const isRight = offset > 0;
        const isVisible = Math.abs(offset) <= 2;

        return {
          ...item,
          isCenter,
          isLeft,
          isRight,
          isVisible,
          size: isMobile
            ? { width: "290px", height: "165px" }
            : { width: "460px", height: "195px" },
          pointerEvents: isVisible ? "auto" : "none",
          visibleTags: isCenter ? item.tags.slice(0, 4) : [],
          rolesLabel:
            isCenter && (item.positions?.length ?? 0) > 1
              ? `${item.positions?.length} roles`
              : null,
          motion: getCardStyle(offset),
        };
      }),
    [experiences, centerIndex, total, isMobile, getCardStyle],
  );

  const indicators: ExperienceIndicator[] = experiences.map((item, index) => ({
    id: item.id,
    index,
    isActive: index === centerIndex,
  }));

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);
  const handlePrevClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    navigate("prev");
  };
  const handleNextClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    navigate("next");
  };
  const handleCardClick = (index: number) => {
    const card = cards[index];
    if (!card) return;
    if (card.isCenter) {
      router.push(experienceHref(card.id));
    } else {
      setCenterIndex(index);
    }
  };
  const handleIndicatorClick = (index: number) => {
    setCenterIndex(index);
  };

  return {
    data: {
      cards,
      indicators,
      showArrows,
      showIndicators: showIndicators && total > 1,
    },
    handlers: {
      handleMouseEnter,
      handleMouseLeave,
      handlePrevClick,
      handleNextClick,
      handleCardClick,
      handleIndicatorClick,
    },
  };
}
