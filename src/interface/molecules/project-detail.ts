export interface ProjectDetailData {
  id: string;
  title: string;
  description?: string | null;
  problem?: string | null;
  solution?: string | null;
  year?: string | null;
  tags?: string[] | null;
  link?: string | null;
}

export interface ProjectDetailDialogProps {
  project: ProjectDetailData | null;
  isOpen: boolean;
  onClose: () => void;
}

export interface ProjectPaperCardProps {
  project: ProjectDetailData;
  index?: number;
  variant?: "wide" | "compact" | "full";
  tilt?: number;
  onClick?: () => void;
}

export interface ProjectListItem extends ProjectDetailData {
  variant: "wide" | "compact";
  tilt: number;
}
