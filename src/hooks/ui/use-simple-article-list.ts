"use client";

import { useRouter } from "next/navigation";
import { useArticles } from "@/hooks/queries/article.wrapper";
import type { TArticleRow } from "@/interface/entities/article.interface";

export function useSimpleArticleList() {
  const router = useRouter();
  const { data, isLoading } = useArticles(1, 6);
  const articles = (data?.articles as TArticleRow[] | undefined) ?? [];

  const handleArticleOpen = (slug?: string) => {
    if (slug) {
      router.push(`/article/${slug}`);
    } else {
      router.push("/article");
    }
  };
  const goToArticleIndex = () => {
    router.push("/article");
  };

  return {
    data: { articles, isLoading },
    handlers: { handleArticleOpen, goToArticleIndex },
  };
}
