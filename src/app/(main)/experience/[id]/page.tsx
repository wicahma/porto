import ExperienceDetailView from "@/components/organisms/ExperienceDetailView";
import {
  getExperienceDetail,
  getExperienceDetailMetadata,
} from "@/lib/data/experience-detail-page";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface ExperiencePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ExperiencePageProps): Promise<Metadata> {
  const { id } = await params;
  return getExperienceDetailMetadata(id);
}

export default async function ExperiencePage({ params }: ExperiencePageProps) {
  const { id } = await params;
  const experience = await getExperienceDetail(id);

  if (!experience) {
    notFound();
  }

  return <ExperienceDetailView experience={experience} id={id} />;
}
