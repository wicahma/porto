"use client";

import { IStaggerProps } from "@/interface/atoms/animation";
import { useStaggerPull } from "@/hooks/ui/use-stagger-pull";
import { cn } from "@/utils/helper/cn";
import { m } from "motion/react";
import { Children, isValidElement } from "react";
import type { FC } from "react";

export const StaggerPull: FC<IStaggerProps> = ({
  direction = "to-top",
  children,
  className = "",
  itemClassName,
  staggerChildren = 0.1,
}) => {
  const { ref, isInView, containerVariants, itemVariants } = useStaggerPull(
    direction,
    staggerChildren,
  );

  return (
    <m.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "show" : ""}
      variants={containerVariants}
      className={className}
    >
      {Children.map(children, (child) => {
        if (!isValidElement(child)) return child;

        return (
          <m.div
            className={cn(itemClassName ? itemClassName : "grow")}
            variants={itemVariants}
          >
            {child}
          </m.div>
        );
      })}
    </m.div>
  );
};
