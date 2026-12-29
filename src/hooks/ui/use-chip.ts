"use client";

import { useEffect } from "react";
import type { ChangeEvent, MouseEventHandler } from "react";
import { useSpring } from "motion/react";

export function useChip({
  active,
  setActive,
  onClick,
}: {
  active: boolean;
  setActive: (active: boolean) => void;
  onClick?: MouseEventHandler<HTMLInputElement>;
}) {
  const springOpt = {
    duration: 1500,
    stiffness: 300,
    damping: 50,
    restSpeed: 100,
  };

  const left = useSpring(0, springOpt);
  const top = useSpring(0, springOpt);
  const radius = useSpring(0, springOpt);

  const handleClick: MouseEventHandler<HTMLInputElement> = (e) => {
    onClick?.(e);
    const rect = e.currentTarget.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;

    if (e.currentTarget.checked) {
      const xRect = e.clientX - rect.x - w / 2;
      const yRect = e.clientY - rect.y - h / 2;
      left.set(xRect);
      top.set(yRect);
      radius.set(w * 2);
    } else {
      radius.set(0);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setActive(e.target.checked);
  };

  useEffect(() => {
    if (active) {
      left.set(0);
      top.set(0);
      radius.set(200);
    } else {
      radius.set(0);
    }
  }, [active, left, top, radius]);

  useEffect(() => {
    return () => {
      left.destroy();
      top.destroy();
      radius.destroy();
    };
  }, []);

  return { left, top, radius, handleClick, handleChange };
}
