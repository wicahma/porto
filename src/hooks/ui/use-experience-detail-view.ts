import type {
  ExperienceDetailData,
  ExperienceDetailJob,
} from "@/interface/entities/experience.interface";
import { formatDateRange } from "@/utils/helper/date.utils";

export interface ExperienceDetailJobView {
  job: ExperienceDetailJob;
  period: string;
  indexLabel: string;
}

export function useExperienceDetailView(
  experience: ExperienceDetailData,
  id: string,
) {
  const company = experience.company || "Company";
  const location = experience.location ?? "Indonesia";
  const durationLabel = experience.total_duration
    ? ` · ${experience.total_duration}`
    : null;
  const positionCountLabel = String((experience.jobs ?? []).length).padStart(
    2,
    "0",
  );
  const tags = experience.tags ?? [];
  const jobs: ExperienceDetailJobView[] = (experience.jobs ?? []).map(
    (job, index) => ({
      job,
      period:
        job.start_date && job.start_date !== ""
          ? formatDateRange(job.start_date, job.end_date, job.is_current)
          : "—",
      indexLabel: String(index + 1).padStart(2, "0"),
    }),
  );
  const breadcrumbLabels = { [id]: company };

  return {
    company,
    location,
    durationLabel,
    positionCountLabel,
    tags,
    jobs,
    breadcrumbLabels,
  };
}
