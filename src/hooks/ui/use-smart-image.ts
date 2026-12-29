"use client";

import { useEffect, useState } from "react";
import type { ReactEventHandler } from "react";
import type { ImageProps } from "next/image";

export function useSmartImage(
  src: string | null | undefined,
  onError?: ReactEventHandler<HTMLImageElement>,
) {
  const [failed, setFailed] = useState(false);
  const url = typeof src === "string" ? src.trim() : "";

  useEffect(() => {
    setFailed(false);
  }, [url]);

  const showFallback = !url || failed;
  const handleError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    setFailed(true);
    onError?.(event);
  };

  return { url, showFallback, handleError };
}

export function useSmartNextImage({
  src,
  fill,
  width,
  height,
}: {
  src?: ImageProps["src"] | null;
  fill?: boolean;
  width?: ImageProps["width"];
  height?: ImageProps["height"];
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const showFallback = !src || failed;
  const fallbackSize =
    !fill && typeof width === "number" && typeof height === "number"
      ? { width, height }
      : undefined;
  const handleError = () => {
    setFailed(true);
  };

  return { showFallback, fallbackSize, handleError };
}
