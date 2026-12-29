export interface ProjectPageItem {
  id: string;
  title: string;
  description: string;
  problem?: string;
  solution?: string;
  year?: string;
  tags: string[];
  link?: string;
}

export interface DisplayProjectItem extends ProjectPageItem {
  serial: string;
}
