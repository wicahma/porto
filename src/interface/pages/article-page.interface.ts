import type { TChip } from "@/interface/app/experience";
import type { TArticleRow } from "@/interface/entities/article.interface";

export interface ArticleListInitialData {
  articles: TArticleRow[];
  total: number;
}

export interface SimpleArticlePageProps {
  initialArticles?: ArticleListInitialData;
  initialCategories?: string[];
}

export interface SimpleArticlePageHook {
  searchInput: string;
  selectedCategory: string;
  categories: string[];
  chipItems: TChip[];
  articles: TArticleRow[];
  isLoading: boolean;
  noResultsQuery: string;
  handleSearchChange: (value: string) => void;
  handleChipsChange: (chips: TChip[]) => void;
  handleOpenArticle: (slug?: string) => void;
}
