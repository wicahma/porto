import ArticleDetailPage from "@/components/organisms/ArticleDetailPage";
import {
  getArticleDetail,
  getArticleDetailMetadata,
} from "@/lib/data/article-detail-page";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  return getArticleDetailMetadata(slug);
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const detail = await getArticleDetail(slug);

  if (!detail) {
    notFound();
  }

  return <ArticleDetailPage article={detail.article} related={detail.related} />;
}
