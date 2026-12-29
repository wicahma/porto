import "server-only";
import { apiGetArticles } from "@/lib/api/article.api";
import type { TArticleRow } from "@/interface/entities/article.interface";

export async function getAllArticles(): Promise<TArticleRow[]> {
  const all: TArticleRow[] = [];
  let page = 1;

  try {
    for (;;) {
      const result = await apiGetArticles(page, 100);
      if (result.status === "error" || !result.data) {
        return [];
      }
      const rows = (result.data.articles ?? []) as TArticleRow[];
      all.push(...rows);
      const totalPages = result.data.total_pages ?? 0;
      if (rows.length === 0 || page >= totalPages) break;
      page += 1;
    }
  } catch {
    return [];
  }

  return all;
}
