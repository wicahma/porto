"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export interface BreadcrumbItemView {
  label: string;
  href: string;
  index: number;
  isActive: boolean;
  showArrow: boolean;
  showSeparator: boolean;
}

export function useBreadcrumb(labels?: Record<string, string>) {
  const pathname = usePathname();
  const router = useRouter();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const isArticlePage = pathname.startsWith("/article");
  const paths = pathname.split("/").filter(Boolean);

  const base =
    paths.length > 0
      ? [
          { label: "Home", href: "/", index: -1 },
          ...paths.map((path, index) => {
            const label =
              labels?.[path] ??
              path
                .split("-")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ");

            const href = "/" + paths.slice(0, index + 1).join("/");
            return { label, href, index };
          }),
        ]
      : [{ label: "Home", href: "/", index: -1 }];

  const lastIndex = base.length - 1;
  const breadcrumbs: BreadcrumbItemView[] = base.map((crumb, position) => ({
    ...crumb,
    isActive:
      hoveredIndex === null
        ? position === lastIndex
        : hoveredIndex === position,
    showArrow: position === 0 || !isArticlePage,
    showSeparator: position < lastIndex,
  }));

  const navigate = (href: string) => {
    router.push(href);
  };

  const setHovered = (index: number | null) => {
    setHoveredIndex(index);
  };

  return {
    data: { breadcrumbs },
    handlers: { navigate, setHovered },
  };
}
