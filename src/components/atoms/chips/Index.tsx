import { IChipProps } from "@/interface/atoms/chip";
import { useChip } from "@/hooks/ui/use-chip";
import { cn } from "@/utils/helper/cn";
import { m } from "motion/react";
import React from "react";

const Chip: React.FC<IChipProps> = ({
  children,
  active,
  setActive,
  childClassName,
  activeColor = "bg-orange-400",
  motioncomp,
  className,
  onClick,
  ...inputProps
}) => {
  const { left, top, radius, handleClick, handleChange } = useChip({
    active,
    setActive,
    onClick,
  });

  return (
    <m.div
      className="relative overflow-hidden border border-[var(--line)] bg-[var(--ink-800)] font-mono text-[11px] uppercase tracking-[0.12em] w-fit px-4 h-[32px] flex items-center justify-center rounded-none"
      {...motioncomp}
    >
      <m.div
        style={{
          y: top,
          x: left,
          width: radius,
        }}
        className={cn("aspect-square absolute rounded-full", activeColor)}
      />
      <input
        {...inputProps}
        type="checkbox"
        className={cn(
          className,
          "cursor-pointer absolute top-0 left-0 w-full h-full opacity-0"
        )}
        checked={active}
        onClick={handleClick}
        onChange={handleChange}
      />
      <div
        className={cn(
          "relative z-10 pointer-events-none duration-300 transition-colors",
          active ? "text-black" : "text-neutral-400",
          childClassName
        )}
      >
        {children}
      </div>
    </m.div>
  );
};

export default Chip;
