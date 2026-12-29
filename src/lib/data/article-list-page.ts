import "server-only";
import { apiGetArticles, apiGetArticleCategories } from "@/lib/api/article.api";
import type { TArticleRow } from "@/interface/entities/article.interface";

export async function getArticleListPageData(): Promise<{
  initialArticles?: { articles: TArticleRow[]; total: number };
  initialCategories?: string[];
}> {
  const [articlesResult, categoriesResult] = await Promise.all([
    apiGetArticles(1, 50),
    apiGetArticleCategories(),
  ]);

  let initialArticles: { articles: TArticleRow[]; total: number } | undefined;
  if (articlesResult.status === "success" && articlesResult.data) {
    const rows = (articlesResult.data.articles ?? []) as TArticleRow[];
    initialArticles = {
      articles: rows.map((row) => ({ ...row, content: "" })),
      total: articlesResult.data.total ?? rows.length,
    };
  }

  const initialCategories =
    categoriesResult.status === "success" && categoriesResult.data
      ? categoriesResult.data
      : undefined;

  return { initialArticles, initialCategories };
}
