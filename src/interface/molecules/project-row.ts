export interface ProjectTableRow {
  id: string;
  title: string;
  year: number;
  tags: string[];
  link?: string;
}

export interface ProjectRowProps {
  project: ProjectTableRow;
  onDelete: (id: string) => void;
}
