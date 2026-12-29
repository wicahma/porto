"use client";

import { useState } from "react";

export function useTooltip(onClick = false) {
  const [isVisible, setIsVisible] = useState(false);

  const handleMouseEnter = () => {
    if (!onClick) {
      setIsVisible(true);
    }
  };
  const handleMouseLeave = () => {
    if (!onClick) {
      setIsVisible(false);
    }
  };
  const handleClick = () => {
    if (onClick) {
      setIsVisible(!isVisible);
    }
  };

  return { isVisible, handleMouseEnter, handleMouseLeave, handleClick };
}
