"use client";

import { useEffect, useState } from "react";
import type { ProjectDetailData } from "@/interface/molecules/project-detail";

export function useProjectDetailDialog(
  project: ProjectDetailData | null,
  isOpen: boolean,
  onClose: () => void,
) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const { body } = document;
    const prevOverflow = body.style.overflow;
    const prevPadding = body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadding;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const displayLink = project?.link
    ? project.link.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : "";
  const linkLabel = project?.link
    ? project.link.includes("github.com")
      ? "View Repository"
      : "Open Live Website"
    : "";
  const handleClose = () => {
    onClose();
  };
  const handleWheel = (e: React.WheelEvent) => {
    e.stopPropagation();
  };

  return {
    state: { isClient, displayLink, linkLabel },
    handlers: { handleClose, handleWheel },
  };
}
