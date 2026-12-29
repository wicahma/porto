"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import type {
  HudProps,
  NumericConfigKey,
} from "@/components/background/lego-types";
import { serializeLegoConfig } from "@/utils/helper/lego-config";
import type { LegoBgConfig, LegoColorMode } from "@/types/lego-bg";

export function useLegoHud({
  config,
  onChange,
  audio,
}: Pick<HudProps, "config" | "onChange" | "audio">) {
  const [open, setOpen] = useState(true);
  // Audio state is the one thing that cannot be inferred from the frame: show
  // whether the context is actually running, so a silent field is diagnosable.
  const [audioState, setAudioState] = useState(() => audio.describe());
  const [copyLabel, setCopyLabel] = useState("Copy Config JSON");
  const copyTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  useEffect(() => {
    const id = window.setInterval(() => setAudioState(audio.describe()), 500);
    return () => window.clearInterval(id);
  }, [audio]);

  const handleToggleOpen = () => {
    setOpen((prev) => !prev);
  };

  const handleCopyConfig = async () => {
    let label = "Copied";
    try {
      await navigator.clipboard.writeText(serializeLegoConfig(config));
    } catch {
      label = "Copy failed";
    }
    setCopyLabel(label);
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(
      () => setCopyLabel("Copy Config JSON"),
      1500,
    );
  };

  const handleSliderChange = (
    key: NumericConfigKey,
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    // Computed key over a union of numeric fields; the value is always a number.
    onChange({ [key]: Number(event.target.value) } as Partial<LegoBgConfig>);
  };

  const handleToggleVoxel = () => {
    onChange({ voxelStepMode: !config.voxelStepMode });
  };

  const handleToggleWireSphere = () => {
    onChange({ showWireframeSphere: !config.showWireframeSphere });
  };

  const handleBaseColorChange = (hex: string) => {
    onChange({ baseHexColor: hex });
  };

  const handleBackgroundColorChange = (hex: string) => {
    onChange({ backgroundHexColor: hex });
  };

  const handlePaletteColorChange = (index: number, next: string) => {
    onChange({
      paletteHexColors: config.paletteHexColors.map((current, i) =>
        i === index ? next : current,
      ),
      // The base tone follows palette slot 1.
      ...(index === 0 ? { baseHexColor: next } : null),
    });
  };

  const handleColorModeChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onChange({ colorMode: event.target.value as LegoColorMode });
  };

  return {
    open,
    audioState,
    copyLabel,
    handleToggleOpen,
    handleCopyConfig,
    handleSliderChange,
    handleToggleVoxel,
    handleToggleWireSphere,
    handleBaseColorChange,
    handleBackgroundColorChange,
    handlePaletteColorChange,
    handleColorModeChange,
  };
}
