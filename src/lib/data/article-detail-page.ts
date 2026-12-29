import "server-only";
import type { Metadata } from "next";
import {
  apiGetArticleBySlug,
  apiGetRelatedArticles,
} from "@/lib/api/article.api";
import type {
  Article,
  TArticleRow,
} from "@/interface/entities/article.interface";
import { sanitizeArticleHtml } from "@/utils/helper/sanitize-article-html";
import { getStorageFileUrl } from "@/utils/helper/storage";

export async function getArticleDetail(slug: string): Promise<{
  article: Article;
  related: TArticleRow[];
} | null> {
  let article: Article | null = null;
  try {
    const result = await apiGetArticleBySlug(slug);
    if (result.status !== "error" && result.data) {
      article = result.data as Article;
    }
  } catch {
    article = null;
  }

  if (!article) return null;

  let related: TArticleRow[] = [];
  try {
    const relatedResult = await apiGetRelatedArticles(
      article.id,
      article.category,
      3,
    );
    if (relatedResult.status !== "error" && relatedResult.data) {
      related = (relatedResult.data as TArticleRow[]).map((row) => ({
        ...row,
        content: "",
      }));
    }
  } catch {
    related = [];
  }

  return {
    article: {
      ...article,
      content: sanitizeArticleHtml(article.content ?? ""),
    },
    related,
  };
}

export async function getArticleDetailMetadata(
  slug: string,
): Promise<Metadata> {
  try {
    const result = await apiGetArticleBySlug(slug);
    if (result.status === "error" || !result.data) {
      return { title: "Article" };
    }
    const article = result.data as Record<string, any>;
    const imagePath = article.og_image || article.image;
    const images = imagePath ? [getStorageFileUrl(imagePath)] : undefined;
    return {
      title: article.meta_title || article.title,
      description: article.meta_description || article.excerpt,
      keywords: article.meta_keywords,
      openGraph: {
        title: article.meta_title || article.title,
        description: article.meta_description || article.excerpt || undefined,
        ...(images ? { images } : {}),
        type: "article",
        publishedTime: article.created_at || undefined,
        modifiedTime: article.updated_at || undefined,
        tags: article.tags,
      },
      twitter: {
        card: "summary_large_image",
        title: article.meta_title || article.title,
        description: article.meta_description || article.excerpt || undefined,
        ...(images ? { images } : {}),
      },
    };
  } catch {
    return { title: "Article" };
  }
}
