import { useMemo } from "react";
import { useParams, usePathname } from "next/navigation";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { cn } from "@/utils/helper/cn";

export function useMainLayout() {
  const params = useParams();
  const pathname = usePathname();
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const disableOnPathname = useMemo(() => [`/article/${slug}`], [slug]);
  const isArticleDetail = pathname.startsWith("/article/");

  const scrollRef = useSmoothScroll({
    disableOnPathname,
    disableOnMobile: false,
  });

  const showBackground = !isArticleDetail;
  const contentClassName = cn(
    "w-screen overflow-visible min-h-screen pb-24",
    disableOnPathname.includes(pathname) ? "pt-12" : "pt-12 md:pt-20",
  );

  return {
    scrollRef,
    showBackground,
    contentClassName,
  };
}
