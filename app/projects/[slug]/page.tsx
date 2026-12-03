import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import { getProject, projects } from "@/data/projects";

type Props = { params: { slug: string } };
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(project => ({ slug: project.slug })); }

export function generateMetadata({ params }: Props): Metadata {
  const entry = getProject(params.slug, "en");
  return entry ? { title: `${entry.project.name.en} — Genevieve Yeung`, description: entry.content.summary } : {};
}

export default function ProjectPage({ params }: Props) {
  if (!getProject(params.slug, "en")) notFound();
  return <ProjectCaseStudy slug={params.slug} />;
}
