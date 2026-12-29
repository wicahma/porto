"use client";

import { useContentImageFallback } from "@/hooks/ui/use-content-image-fallback";

interface ArticleHtmlProps {
  html: string;
  className?: string;
}

const ArticleHtml: React.FC<ArticleHtmlProps> = ({ html, className = "" }) => {
  const ref = useContentImageFallback(html);

  return (
    <div
      ref={ref}
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export default ArticleHtml;
