"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { RefObject } from "react";
import { createLegoClickAudio } from "@/components/background/legoClickAudio";
import {
  AUDIO_GESTURE_EVENTS,
  NO_CONTENT,
} from "@/components/background/lego-constants";
import type {
  ContentBox,
  GridMetrics,
} from "@/components/background/lego-types";
import {
  DEFAULT_LEGO_BG_CONFIG,
  type LegoBgConfig,
} from "@/types/lego-bg";

export function useLegoCanvas({
  contentRef,
}: {
  contentRef?: RefObject<HTMLDivElement | null>;
}) {
  const [config, setConfig] = useState<LegoBgConfig>(DEFAULT_LEGO_BG_CONFIG);
  const [metrics, setMetrics] = useState<GridMetrics | null>(null);
  const [pageVisible, setPageVisible] = useState(true);
  const [content, setContent] = useState<ContentBox>(NO_CONTENT);
  const containerRef = useRef<HTMLDivElement>(null);
  const audio = useMemo(() => createLegoClickAudio(), []);

  useEffect(() => () => audio.dispose(), [audio]);

  // Audio stays locked until the page has had a real gesture, so the context is
  // created from those events only (never from a pointer move, and never with
  // `once`: every attempt must stay available). Hovering only nudges an existing
  // context, which is all that is left once the first click has happened.
  useEffect(() => {
    const unlock = () => audio.unlock();
    const nudge = () => audio.nudge();
    for (const type of AUDIO_GESTURE_EVENTS) {
      window.addEventListener(type, unlock, { passive: true });
    }
    window.addEventListener("pointermove", nudge, { passive: true });
    const onVisibility = () => {
      if (!document.hidden) audio.nudge();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      for (const type of AUDIO_GESTURE_EVENTS) {
        window.removeEventListener(type, unlock);
      }
      window.removeEventListener("pointermove", nudge);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [audio]);

  useEffect(() => {
    const syncVisibility = () => setPageVisible(!document.hidden);
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () =>
      document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  const updateConfig = useCallback((patch: Partial<LegoBgConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  }, []);

  // The canvas spans the whole page, but the bricks must span the content
  // column. Measure it with its padding removed, plus its centre offset against
  // the canvas (the column is auto-centred, so the offset is only non-zero when
  // a scrollbar makes the shell wider than the viewport).
  useEffect(() => {
    const measure = () => {
      const frame = containerRef.current?.getBoundingClientRect();
      const contentElement = contentRef?.current;
      if (!frame || !contentElement) return;
      const rect = contentElement.getBoundingClientRect();
      const style = window.getComputedStyle(contentElement);
      const padLeft = Number.parseFloat(style.paddingLeft) || 0;
      const padRight = Number.parseFloat(style.paddingRight) || 0;
      const widthPx = Math.max(
        0,
        contentElement.clientWidth - padLeft - padRight,
      );
      const centerOffsetPx =
        rect.left + padLeft + widthPx * 0.5 - (frame.left + frame.width * 0.5);
      setContent((prev) =>
        prev.widthPx === widthPx && prev.centerOffsetPx === centerOffsetPx
          ? prev
          : { widthPx, centerOffsetPx },
      );
    };

    measure();
    // Both elements resize with the viewport, so one observer covers both.
    const observer = new ResizeObserver(measure);
    if (containerRef.current) observer.observe(containerRef.current);
    if (contentRef?.current) observer.observe(contentRef.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [contentRef]);

  return {
    config,
    metrics,
    pageVisible,
    content,
    containerRef,
    audio,
    setMetrics,
    updateConfig,
  };
}
