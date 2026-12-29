import type { ComponentType, ReactNode } from "react";

export interface SocialLink {
  id: string;
  link: string;
  label: string;
  color: string;
  delay: number;
  icon: ComponentType<{ className?: string }>;
  iconClassName: string;
}

export interface SocialCardProps {
  icon: ReactNode;
  color: string;
  delay?: number;
  className?: string;
  link: string;
  label: string;
}

export interface SocialsProps {
  simpleView?: boolean;
  orientation?: "column" | "row";
}
