"use client";

import { useEffect, useState } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";
import { HEX_PATTERN } from "@/constants/lego-hud";
import type { HexFieldProps } from "@/components/background/lego-types";

export function useLegoHexField({
  value,
  onChange,
}: Pick<HexFieldProps, "value" | "onChange">) {
  const [draft, setDraft] = useState(value);

  useEffect(() => setDraft(value), [value]);

  const commit = () => {
    if (HEX_PATTERN.test(draft)) onChange(draft.toLowerCase());
    else setDraft(value);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleColorChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") event.currentTarget.blur();
    else if (event.key === "Escape") {
      setDraft(value);
      event.currentTarget.blur();
    }
  };

  return {
    draft,
    handleDraftChange,
    handleColorChange,
    commit,
    handleKeyDown,
  };
}
