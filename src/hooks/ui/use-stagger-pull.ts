"use client";

import { useMemo, useRef } from "react";
import { useInView } from "motion/react";
import type { Variants } from "motion/react";
import type { direction } from "@/interface/atoms/animation";

export function useStaggerPull(
  direction: direction = "to-top",
  staggerChildren = 0.1,
) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const itemVariants = useMemo<Variants>(() => {
    const show: Variants = {
      show: {
        opacity: 1,
        y: 0,
      },
    };
    const hidden: Variants = { hidden: { opacity: 0, y: 18 } };

    switch (direction) {
      case "to-bottom":
        hidden.hidden = { y: -18, opacity: 0 };
        show.show = {
          y: 0,
          opacity: 1,
        };
        break;
      case "to-left":
        hidden.hidden = { x: 18, opacity: 0 };
        show.show = {
          x: 0,
          opacity: 1,
        };
        break;
      case "to-right":
        hidden.hidden = { x: -18, opacity: 0 };
        show.show = {
          x: 0,
          opacity: 1,
        };
        break;
      case "to-center":
        hidden.hidden = { z: -18, opacity: 0 };
        show.show = {
          z: 0,
          opacity: 1,
        };
        break;
      default:
        break;
    }

    return { ...show, ...hidden };
  }, [direction]);

  const containerVariants: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren,
      },
    },
  };

  return { ref, isInView, containerVariants, itemVariants };
}
