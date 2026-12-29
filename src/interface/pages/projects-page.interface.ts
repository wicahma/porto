import type { ProjectTableRow } from "@/interface/molecules/project-row";

export interface ProjectsPageData {
  projects: ProjectTableRow[];
  count: number;
  page: number;
  totalPages: number;
  isLoading: boolean;
  deleteId: string | null;
}

export interface ProjectsPageState {
  setDeleteId: (id: string | null) => void;
  setPage: (page: number) => void;
  isDeleting: boolean;
}

export interface ProjectsPageHandlers {
  handleDelete: () => Promise<void>;
}

export interface UseProjectsPageHooks {
  data: ProjectsPageData;
  state: ProjectsPageState;
  handlers: ProjectsPageHandlers;
}
