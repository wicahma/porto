export const formatArticleDate = (dateStr?: string | null): string => {
  if (!dateStr) return "27 Okt 2026";

  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
};

export const formatArticleReadTime = (readTime?: string | null): string => {
  const value = (readTime || "5").replace(/min read/gi, "").trim();
  return `${value} MIN`;
};
