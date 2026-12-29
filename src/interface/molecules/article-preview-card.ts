import type { TArticleRow } from "@/interface/entities/article.interface";

export interface ArticlePreviewCardProps {
  article: TArticleRow;
  onOpen: (slug?: string) => void;
}
