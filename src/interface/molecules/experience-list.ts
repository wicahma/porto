import type { ExperiencePositionSummary } from "@/interface/entities/experience.interface";

export interface SimpleExperienceListProps {
  autoSlide?: boolean;
  autoSlideInterval?: number;
  pauseOnHover?: boolean;
  showArrows?: boolean;
  showIndicators?: boolean;
}

export interface CardExperience {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  tags: string[];
  description?: string;
  competency?: string[];
  logo?: string;
  image?: string;
  positions?: ExperiencePositionSummary[];
}

export type ExperienceCardMotion = {
  x: number;
  scale: number;
  opacity: number;
  zIndex: number;
  backgroundColor: string;
  border: string;
  boxShadow: string;
};

export interface ExperienceCardView extends CardExperience {
  isCenter: boolean;
  isLeft: boolean;
  isRight: boolean;
  isVisible: boolean;
  size: { width: string; height: string };
  pointerEvents: "auto" | "none";
  visibleTags: string[];
  rolesLabel: string | null;
  motion: ExperienceCardMotion;
}

export interface ExperienceIndicator {
  id: string;
  index: number;
  isActive: boolean;
}

export interface ApiJobItem {
  position?: string;
  start_date?: string;
  end_date?: string;
  is_current?: boolean;
  description?: string;
  competency?: string[];
}

export interface ApiExperienceItem {
  id: string;
  company: string;
  location?: string;
  tags?: string[];
  jobs?: ApiJobItem[];
  logo?: string;
  image?: string;
}
