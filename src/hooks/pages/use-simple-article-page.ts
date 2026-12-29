"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  useArticleCategories,
  useArticles,
} from "@/hooks/queries/article.wrapper";
import type { TChip } from "@/interface/app/experience";
import type { TArticleRow } from "@/interface/entities/article.interface";
import type { SimpleArticlePageProps } from "@/interface/pages/article-page.interface";

export function useSimpleArticlePage({
  initialArticles,
  initialCategories,
}: SimpleArticlePageProps) {
  const router = useRouter();

  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const { data: dbCategories } = useArticleCategories(initialCategories);

  const { data, isLoading } = useArticles(
    1,
    50,
    debouncedSearch,
    selectedCategory === "All" ? "" : selectedCategory,
    initialArticles,
  );

  const articles = (data?.articles as TArticleRow[] | undefined) ?? [];

  const categories = useMemo(() => {
    const list = (dbCategories as string[] | undefined) ?? [];
    return ["All", ...list];
  }, [dbCategories]);

  const chipItems = useMemo<TChip[]>(() => {
    return categories.map((cat, i) => ({
      id: i + 1,
      label: cat,
      active: selectedCategory === cat,
    }));
  }, [categories, selectedCategory]);

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
  };

  const handleChipsChange = (updated: TChip[]) => {
    const active = updated.find((c) => c.active);
    setSelectedCategory(active ? active.label : "All");
  };

  const handleOpenArticle = (slug?: string) => {
    if (slug) router.push(`/article/${slug}`);
  };

  const noResultsQuery = debouncedSearch || selectedCategory;

  return {
    searchInput,
    selectedCategory,
    categories,
    chipItems,
    articles,
    isLoading,
    noResultsQuery,
    handleSearchChange,
    handleChipsChange,
    handleOpenArticle,
  };
}
