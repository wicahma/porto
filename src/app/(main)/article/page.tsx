import SimpleArticlePage from "@/components/organisms/SimpleArticlePage";
import { getArticleListPageData } from "@/lib/data/article-list-page";

export const dynamic = "force-dynamic";

export default async function ArticleListPage() {
  const { initialArticles, initialCategories } = await getArticleListPageData();

  return (
    <SimpleArticlePage
      initialArticles={initialArticles}
      initialCategories={initialCategories}
    />
  );
}
