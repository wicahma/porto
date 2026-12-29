export interface CVExperienceData {
  id: string;
  company: string;
  meta: string;
  tags: string[];
  jobs: CVJobData[];
}

export interface CVJobData {
  id: string;
  position: string;
  employmentType: string;
  period: string;
  description: string;
}

export interface CVProjectData {
  id: string;
  title: string;
  year: string;
  description: string;
  tags: string[];
}

export interface CVDocumentData {
  experiences: CVExperienceData[];
  projects: CVProjectData[];
}

import type { DocumentProps } from "@react-pdf/renderer";

export type CVDocumentProps = DocumentProps & {
  data: CVDocumentData;
};
