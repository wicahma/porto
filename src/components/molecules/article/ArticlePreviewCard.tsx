"use client";

import { SmartImage } from "@/components/atoms/images/ImageWithFallback";
import { useArticlePreviewCard } from "@/hooks/ui/use-article-preview-card";
import type { ArticlePreviewCardProps } from "@/interface/molecules/article-preview-card";
import { ArrowUpRight } from "lucide-react";
import React from "react";

/**
 * Borderless article card used on both the home summary and /article list.
 * The image carries the arrow affordance; metadata stays on a single quiet line.
 */
export const ArticlePreviewCard: React.FC<ArticlePreviewCardProps> = ({
  article,
  onOpen,
}) => {
  const {
    data: {
      imageUrl,
      imageAlt,
      title,
      excerpt,
      category,
      readTimeLabel,
      dateLabel,
    },
    handlers: { handleOpen },
  } = useArticlePreviewCard(article, onOpen);

  return (
    <div
      onClick={handleOpen}
      className="group flex cursor-pointer flex-col justify-between"
    >
      <div>
        {/* Thumbnail */}
        <div className="relative flex aspect-[466/252] w-full items-center justify-center overflow-hidden rounded-sm border border-[var(--line)] bg-[var(--ink-550)]">
          <SmartImage
            aria-hidden="true"
            src={imageUrl}
            alt={imageAlt}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />

          <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center border border-[var(--line-strong)] bg-[var(--ink-900)]/80 text-[var(--text-mid)] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-[var(--signal)] group-hover:text-[var(--signal)]"><ArrowUpRight className="h-4 w-4" /></span>
        </div>

        <h3 className="mt-3.5 line-clamp-2 text-base font-bold leading-snug text-white transition-colors group-hover:text-[var(--signal)] md:text-lg">
          {title}
        </h3>

        {excerpt && (
          <p className="mt-1.5 line-clamp-2 text-xs font-normal leading-relaxed text-neutral-400">
            {excerpt}
          </p>
        )}
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[var(--line-soft)] pt-2">
        <span className="spec-label">{category}</span>
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-500">
          {readTimeLabel} · {dateLabel}
        </span>
      </div>
    </div>
  );
};

export default ArticlePreviewCard;
