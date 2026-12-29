import type { SocialsProps } from "@/interface/molecules/socials";

export function useSocials({
  simpleView = false,
  orientation = "column",
}: SocialsProps = {}) {
  const row = simpleView && orientation === "row";
  return { simpleView, isRow: row };
}
