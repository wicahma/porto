import type { LegoBgConfig } from "@/types/lego-bg";

export function serializeLegoConfig(config: LegoBgConfig): string {
  return `const DEFAULT_LEGO_BG_CONFIG: LegoBgConfig = ${JSON.stringify(config, null, 2)};`;
}
