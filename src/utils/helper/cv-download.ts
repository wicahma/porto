import { createElement } from "react";
import type { ExperienceWithJobs } from "@/interface/entities/experience.interface";
import type { Project } from "@/interface/entities/project.interface";
import { mapCVDocumentData } from "@/utils/mappers/cv.mapper";

export async function downloadCvPdf(
  experiences: ExperienceWithJobs[],
  projects: Project[],
): Promise<void> {
  // Lazy chunks keep the PDF renderer out of the initial client bundle.
  const { pdf } = await import("@react-pdf/renderer");
  const CVDocument = (await import("@/components/molecules/pdf/CVDocument"))
    .default;
  const data = mapCVDocumentData(experiences, projects);
  const blob = await pdf(createElement(CVDocument, { data })).toBlob();

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Teguh_Dwi_Cahya_Kusuma_CV.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
