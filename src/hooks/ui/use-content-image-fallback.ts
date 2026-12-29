"use client";

import { useEffect, useRef } from "react";
import { CONTENT_IMAGE_FALLBACK } from "@/constants/content";

export function useContentImageFallback(html: string) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const images = Array.from(root.querySelectorAll("img"));
    const cleanups = images.map((image) => {
      const applyFallback = () => {
        if (image.dataset.fallback === "true") return;
        image.dataset.fallback = "true";
        image.src = CONTENT_IMAGE_FALLBACK;
      };

      const onError = () => applyFallback();
      image.addEventListener("error", onError);

      if (image.complete && image.naturalWidth === 0) applyFallback();

      return () => image.removeEventListener("error", onError);
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [html]);

  return ref;
}
