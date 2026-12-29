import type { ExperienceJob, ExperienceWithJobs } from "@/interface/entities/experience.interface";
import type { Project } from "@/interface/entities/project.interface";
import type {
  CVDocumentData,
  CVExperienceData,
  CVJobData,
} from "@/interface/molecules/cv-document";

const formatDate = (dateString?: string | null) => {
  if (!dateString) return "Present";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
};

const mapJob = (job: ExperienceJob): CVJobData => ({
  id: job.id,
  position: job.position,
  employmentType: job.employment_type,
  period: `${formatDate(job.start_date)} - ${
    job.is_current ? "Present" : formatDate(job.end_date)
  }`,
  description: job.description,
});

const mapExperience = (exp: ExperienceWithJobs): CVExperienceData => ({
  id: exp.id,
  company: exp.company,
  meta: `${exp.location} • ${exp.total_duration}`,
  tags: exp.tags ?? [],
  jobs: (exp.jobs ?? []).map(mapJob),
});

export function mapCVDocumentData(
  experiences: ExperienceWithJobs[],
  projects: Project[],
): CVDocumentData {
  return {
    experiences: experiences.map(mapExperience),
    projects: projects.map((project) => ({
      id: project.id,
      title: project.title,
      year: project.year,
      description: project.description,
      tags: project.tags ?? [],
    })),
  };
}
