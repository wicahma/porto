"use client";

import BreadcrumbArrow from "@/components/atoms/breadcrumbs/BreadcrumbArrow";
import { useBreadcrumb } from "@/hooks/ui/use-breadcrumb";
import { cn } from "@/utils/helper/cn";
import { m } from "motion/react";
import React from "react";

interface BreadcrumbProps {
  /**
   * Display overrides keyed by path segment, for routes whose dynamic segment
   * is not readable (e.g. an experience UUID -> company name).
   */
  labels?: Record<string, string>;
  className?: string;
}

export default function Breadcrumb({ labels, className }: BreadcrumbProps) {
  const {
    data: { breadcrumbs },
    handlers: { navigate, setHovered },
  } = useBreadcrumb(labels);

  return (
    <m.div
      layout="position"
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className={cn(
        "w-full flex items-center justify-between gap-3 overflow-hidden",
        className,
      )}
    >
      <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
        {breadcrumbs.map((crumb, index) => (
          <button
            key={crumb.href}
            type="button"
            className="flex items-center gap-1.5 sm:gap-2 bg-transparent border-0 p-0 cursor-pointer"
            onClick={() => navigate(crumb.href)}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
          >
            {crumb.showArrow && (
              <BreadcrumbArrow
                className={cn("aspect-square", "w-3.5 h-3.5 shrink-0")}
                isActive={crumb.isActive}
              />
            )}
            <span
              className={cn(
                crumb.isActive
                  ? "text-[var(--signal)]"
                  : "text-neutral-400 hover:text-neutral-200",
                "text-xs sm:text-sm font-medium tracking-normal truncate max-w-[180px] sm:max-w-xs md:max-w-md",
              )}
            >
              {crumb.label}
            </span>
            {crumb.showSeparator && (
              <span className={cn("text-neutral-600", "text-xs mx-0.5")}>
                /
              </span>
            )}
          </button>
        ))}
      </div>
    </m.div>
  );
}
