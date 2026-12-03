import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import { getProject, projects } from "@/data/projects";

type Props = { params: { slug: string } };
export const dynamicParams = false;
export function generateStaticParams() {
  // Stop the build when a configured demo file is missing, instead of publishing a broken player.
  for (const { video } of projects) for (const file of [video?.src, video?.poster]) {
    if (file && !fs.existsSync(path.join(process.cwd(), "public", file))) throw new Error(`Missing project video file: public${file}`);
  }
  return projects.map(project => ({ slug: project.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const entry = getProject(params.slug, "en");
  return entry ? { title: `${entry.project.name.en} — Genevieve Yeung`, description: entry.content.summary } : {};
}

export default function ProjectPage({ params }: Props) {
  if (!getProject(params.slug, "en")) notFound();
  return <ProjectCaseStudy slug={params.slug} />;
}
