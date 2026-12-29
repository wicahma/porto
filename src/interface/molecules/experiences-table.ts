import type { ExperienceWithJobs } from "@/interface/entities/experience.interface";

export interface ExperiencesTableProps {
  experiences: ExperienceWithJobs[];
  onDelete: (id: string) => void;
}

export interface ExperiencesTableRow {
  id: string;
  position: string;
  company: string;
  employmentType: string;
  period: string;
  editHref: string;
}
