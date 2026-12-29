"use client";

import { useState } from "react";
import type { TChip } from "@/interface/app/experience";

export function useChipGroup(
  initialChips: TChip[],
  multiSelect: boolean,
  onChipsChange?: (chips: TChip[]) => void,
) {
  const [chips, setChips] = useState<TChip[]>(initialChips);

  const toggleChip = (id: number) => {
    let updated: TChip[];

    if (multiSelect) {
      updated = chips.map((chip) =>
        chip.id === id ? { ...chip, active: !chip.active } : chip,
      );
    } else {
      updated = chips.map((chip) => ({
        ...chip,
        active: chip.id === id,
      }));
    }

    const sorted = [...updated].sort((a, b) => {
      if (a.active === b.active) return 0;
      return a.active ? -1 : 1;
    });

    setChips(sorted);
    onChipsChange?.(sorted);
  };

  const data = {
    chips: chips.map((chip) => ({
      ...chip,
      zIndex: chip.active ? 1 : 0,
    })),
  };

  return { data, handlers: { toggleChip } };
}
