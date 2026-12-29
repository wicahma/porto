"use client";

import type { TArticleRow } from "@/interface/entities/article.interface";
import { formatArticleDate, formatArticleReadTime } from "@/utils/helper/article";
import { getStorageFileUrl } from "@/utils/helper/storage";

export function useArticlePreviewCard(
  article: TArticleRow,
  onOpen: (slug?: string) => void,
) {
  const data = {
    imageUrl: getStorageFileUrl(article.image),
    imageAlt: article.title ?? "Article image",
    title: article.title,
    excerpt: article.excerpt,
    category: article.category || "Tech",
    readTimeLabel: formatArticleReadTime(article.read_time),
    dateLabel: formatArticleDate(article.created_at),
  };
  const handleOpen = () => {
    onOpen(article.slug);
  };

  return { data, handlers: { handleOpen } };
}
