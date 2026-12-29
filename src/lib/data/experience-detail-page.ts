import "server-only";
import type { Metadata } from "next";
import { apiGetExperienceById } from "@/lib/api/experience.api";
import type { ExperienceDetailData } from "@/interface/entities/experience.interface";

export const isExperiencePayload = (
  value: unknown,
): value is ExperienceDetailData =>
  typeof value === "object" &&
  value !== null &&
  "company" in value &&
  typeof value.company === "string";

export async function getExperienceDetail(
  id: string,
): Promise<ExperienceDetailData | null> {
  try {
    const result = await apiGetExperienceById(id);
    if (result.status === "error") return null;
    return isExperiencePayload(result.data) ? result.data : null;
  } catch {
    return null;
  }
}

export async function getExperienceDetailMetadata(
  id: string,
): Promise<Metadata> {
  const experience = await getExperienceDetail(id);
  if (!experience) return { title: "Experience" };

  const company = experience.company ?? "Experience";
  const role = experience.jobs?.[0]?.position;

  return {
    title: role ? `${role} at ${company}` : company,
    description:
      experience.jobs?.[0]?.description ??
      `Positions and contributions at ${company}.`,
  };
}
