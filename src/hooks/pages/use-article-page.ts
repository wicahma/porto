"use client";

import { useMemo } from "react";
import type {
  Article,
  TArticleRow,
} from "@/interface/entities/article.interface";
import { formatArticleDate } from "@/utils/helper/article";
import { getStorageFileUrl } from "@/utils/helper/storage";

export type RelatedArticleWithCover = TArticleRow & { coverUrl: string };

export function useArticlePage(
  article: Article | null,
  related: TArticleRow[],
) {
  return useMemo(() => {
    const dateLabel = formatArticleDate(article?.created_at);
    const coverUrl = getStorageFileUrl(article?.image);
    const relatedArticles: RelatedArticleWithCover[] = (related || []).map(
      (item) => ({
        ...item,
        coverUrl: getStorageFileUrl(item.image),
      }),
    );

    return {
      article,
      coverUrl,
      dateLabel,
      relatedArticles,
    };
  }, [article, related]);
}
