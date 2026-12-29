"use client";

import Chip from "@/components/atoms/chips/Index";
import { chipTransition, chipVariants } from "@/interface/atoms/chip";
import { TChip } from "@/interface/app/experience";
import { useChipGroup } from "@/hooks/ui/use-chip-group";
import { AnimatePresence, domMax, LazyMotion } from "motion/react";

interface ChipGroupProps {
  initialChips: TChip[];
  activeColor?: string;
  multiSelect?: boolean;
  onChipsChange?: (chips: TChip[]) => void;
}

const ChipGroup: React.FC<ChipGroupProps> = ({
  initialChips,
  activeColor = "bg-pink-400",
  multiSelect = false,
  onChipsChange,
}) => {
  const {
    data: { chips },
    handlers: { toggleChip },
  } = useChipGroup(initialChips, multiSelect, onChipsChange);

  return (
    <LazyMotion features={domMax} strict>
      <AnimatePresence mode="popLayout">
        <div className="flex gap-2 flex-wrap">
          {chips.map((chip, i) => (
            <Chip
              key={chip.id}
              activeColor={activeColor}
              motioncomp={{
                layout: true,
                custom: { i },
                style: {
                  zIndex: chip.zIndex,
                },
                variants: chipVariants,
                initial: "initial",
                animate: "animate",
                exit: "exit",
                transition: chipTransition,
              }}
              active={chip.active}
              aria-label={chip.label}
              setActive={() => toggleChip(chip.id)}
            >
              <p>{chip.label}</p>
            </Chip>
          ))}
        </div>
      </AnimatePresence>
    </LazyMotion>
  );
};

export default ChipGroup;
