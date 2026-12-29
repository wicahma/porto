"use client";

import type {
  ExperiencesTableProps,
  ExperiencesTableRow,
} from "@/interface/molecules/experiences-table";
import { formatDateRange, getNewestJob } from "@/utils/helper/date.utils";

export function useExperiencesTable({
  experiences,
  onDelete,
}: ExperiencesTableProps) {
  const rows: ExperiencesTableRow[] = experiences.map((experience) => {
    const newestJob = getNewestJob(experience.jobs || []);
    return {
      id: experience.id,
      position: newestJob.position,
      company: experience.company,
      employmentType: newestJob.employment_type,
      period: formatDateRange(
        newestJob.start_date,
        newestJob.end_date ?? undefined,
        newestJob.is_current,
      ),
      editHref: `/admin/experiences/${experience.id}`,
    };
  });

  const handleDelete = (id: string) => {
    onDelete(id);
  };

  return { data: { rows }, handlers: { handleDelete } };
}
