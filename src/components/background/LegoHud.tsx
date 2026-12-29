"use client";

import { NUMERIC_SLIDERS } from "@/constants/lego-hud";
import { useLegoHud } from "@/hooks/background/use-lego-hud";
import { cn } from "@/lib/utils";
import { LEGO_COLOR_MODES } from "@/types/lego-bg";
import type { HudProps } from "./lego-types";
import LegoHexField from "./LegoHexField";

export default function LegoHud({
  config,
  onChange,
  metrics,
  audio,
}: HudProps) {
  const {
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
  } = useLegoHud({ config, onChange, audio });

  return (
    <div
      data-lego-controls
      className="fixed right-4 top-4 z-50 pointer-events-auto max-h-[calc(100dvh-2rem)] w-[300px] overflow-y-auto rounded-xl border border-[var(--line-strong)] bg-[var(--ink-900)]/95 p-3 font-mono text-[11px] text-neutral-300 shadow-2xl backdrop-blur-sm"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] uppercase tracking-[0.18em] text-neutral-400">
          Lego Bg
        </span>
        <button
          type="button"
          onClick={handleToggleOpen}
          aria-expanded={open}
          className="rounded-sm border border-[var(--line-strong)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-neutral-400 hover:text-neutral-100"
        >
          {open ? "hide" : "show"}
        </button>
      </div>

      {open ? (
        <div className="mt-3 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2 rounded-sm border border-[var(--line)] bg-black/40 px-2 py-1 text-[10px] tabular-nums text-neutral-400">
            <span>audio</span>
            <span
              className={
                audioState.state === "running"
                  ? "text-[var(--signal)]"
                  : "text-neutral-300"
              }
            >
              {audioState.state} · {audioState.plays} clicks
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-sm border border-[var(--line)] bg-black/40 px-2 py-1 text-[10px] tabular-nums text-neutral-400">
            <span>grid</span>
            <span className="text-neutral-300">
              {metrics
                ? `${metrics.cols} × ${metrics.rows} (${metrics.count} bricks)`
                : "—"}
            </span>
          </div>

          {NUMERIC_SLIDERS.map((slider) => (
            <label key={slider.key} className="flex flex-col gap-1">
              <span className="flex items-center justify-between text-[10px] uppercase tracking-wider text-neutral-500">
                <span>{slider.label}</span>
                <span className="tabular-nums text-neutral-300">
                  {config[slider.key].toFixed(slider.digits)}
                </span>
              </span>
              <input
                type="range"
                min={slider.min}
                max={slider.max}
                step={slider.step}
                value={config[slider.key]}
                onChange={(event) => handleSliderChange(slider.key, event)}
                className="h-1 w-full cursor-pointer appearance-none rounded-full bg-[var(--line)] accent-[var(--signal)]"
              />
            </label>
          ))}

          <div className="rule mt-1" />

          <button
            type="button"
            role="switch"
            aria-checked={config.voxelStepMode}
            onClick={handleToggleVoxel}
            className={cn(
              "flex items-center justify-between rounded-sm border px-2 py-1 text-[10px] uppercase tracking-wider",
              config.voxelStepMode
                ? "border-[var(--signal)]/40 bg-[var(--signal)]/15 text-[var(--signal)]"
                : "border-[var(--line)] text-neutral-400",
            )}
          >
            <span>voxel steps</span>
            <span>{config.voxelStepMode ? "on" : "off"}</span>
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={config.showWireframeSphere}
            onClick={handleToggleWireSphere}
            className={cn(
              "flex items-center justify-between rounded-sm border px-2 py-1 text-[10px] uppercase tracking-wider",
              config.showWireframeSphere
                ? "border-[var(--signal)]/40 bg-[var(--signal)]/15 text-[var(--signal)]"
                : "border-[var(--line)] text-neutral-400",
            )}
          >
            <span>wire sphere</span>
            <span>{config.showWireframeSphere ? "on" : "off"}</span>
          </button>

          <div className="rule" />

          <LegoHexField
            label="base"
            value={config.baseHexColor}
            onChange={handleBaseColorChange}
          />
          <LegoHexField
            label="background"
            value={config.backgroundHexColor}
            onChange={handleBackgroundColorChange}
          />
          {config.paletteHexColors.map((hex, index) => (
            <LegoHexField
              key={index}
              label={`palette ${index + 1}`}
              value={hex}
              onChange={(next) => handlePaletteColorChange(index, next)}
            />
          ))}

          <label className="flex items-center justify-between gap-2">
            <span className="text-[10px] uppercase tracking-wider text-neutral-500">
              color mode
            </span>
            <select
              value={config.colorMode}
              onChange={handleColorModeChange}
              className="rounded-sm border border-[var(--line)] bg-black/40 px-1 py-0.5 font-mono text-[10px] text-neutral-200 outline-none focus:border-[var(--signal)]"
            >
              {LEGO_COLOR_MODES.map((mode) => (
                <option key={mode} value={mode}>
                  {mode}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={handleCopyConfig}
            className="mt-1 rounded-sm border border-[var(--line-strong)] px-2 py-1 text-[10px] uppercase tracking-wider text-neutral-300 hover:text-neutral-100"
          >
            {copyLabel}
          </button>
        </div>
      ) : null}
    </div>
  );
}
