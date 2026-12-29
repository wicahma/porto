import type { CSSProperties } from "react";

/** Stable per-image variant so two placeholders never animate in lockstep. */
export const hashSeed = (seed: string): number => {
  let hash = 2166136261;
  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
};

export const imageFallbackVars = (seed: string): CSSProperties => {
  const hash = hashSeed(seed);
  return {
    "--fb-duration": `${8 + (hash % 6)}s`,
    "--fb-level": `${34 + ((hash >>> 3) % 16)}%`,
  } as CSSProperties;
};
