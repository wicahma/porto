"use client";
import {
  TOOLTIP_ARROW_CLASSES,
  TOOLTIP_POSITION_CLASSES,
} from "@/constants/tooltip";
import { useTooltip } from "@/hooks/ui/use-tooltip";
import { m, AnimatePresence } from "motion/react";
import React from "react";

interface TooltipProps {
  children: React.ReactNode;
  content: React.ReactNode;
  position?: "top" | "bottom" | "left" | "right";
  onClick?: boolean;
}

export default function Tooltip({
  children,
  content,
  position = "bottom",
  onClick = false,
}: Readonly<TooltipProps>) {
  const { isVisible, handleMouseEnter, handleMouseLeave, handleClick } =
    useTooltip(onClick);
  const positionClasses =
    TOOLTIP_POSITION_CLASSES[position] ?? TOOLTIP_POSITION_CLASSES.default;
  const arrowClasses =
    TOOLTIP_ARROW_CLASSES[position] ?? TOOLTIP_ARROW_CLASSES.default;

  return (
    <div
      className="relative inline-block"
      role="tooltip"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
      onClick={handleClick}
    >
      {children}

      <AnimatePresence>
        {isVisible && (
          <m.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`absolute ${positionClasses} z-50`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div
              className={`absolute w-4 h-4 bg-neutral-900 border-t border-l border-neutral-800 ${arrowClasses}`}
            />

            <div
              role="tooltip"
              className="hoverable relative overflow-hidden bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl"
            >
              {content}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
