"use client";

import { useRef } from "react";
import { useInView } from "motion/react";

export function useSocialCard(className?: string, color = "") {
  const ref = useRef<HTMLAnchorElement>(null);
  const isInView = useInView(ref, { once: true });
  const isPlain = Boolean(className?.includes("bg-transparent"));
  const animatedBackgroundColor = isInView ? "var(--ink-725)" : color;

  return { ref, isPlain, animatedBackgroundColor };
}
