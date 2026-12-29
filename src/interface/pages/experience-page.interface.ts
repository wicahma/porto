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
  total_duration?: string;
  tags?: string[];
  jobs?: ApiJobItem[];
  logo?: string;
}

export interface ExperiencePageJob {
  id: string;
  role: string;
  period: string;
  isCurrent: boolean;
  description: string;
  competency: string[];
}

export interface ExperiencePageItem {
  id: string;
  company: string;
  location: string;
  duration?: string;
  tags: string[];
  logo?: string;
  jobs: ExperiencePageJob[];
}

export interface DisplayExperienceItem extends ExperiencePageItem {
  href: string;
  serial: string;
  roleCountLabel: string;
}
