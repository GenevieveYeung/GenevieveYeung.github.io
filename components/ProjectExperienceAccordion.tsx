"use client";

import Image from "next/image";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { projectLibrary } from "@/data/portfolio";
import { projectContent } from "@/data/i18n";
import { useLanguage } from "@/components/LanguageProvider";
import ExperienceIndexShell from "@/components/ExperienceIndexShell";
import PortfolioIcon from "@/components/PortfolioIcon";

const filters = ["ALL", "MACHINE LEARNING", "COMPUTER VISION", "LLM APPLICATIONS", "AI AGENTS", "AI SYSTEMS"] as const;
type ProjectFilter = (typeof filters)[number];
const filterTags: Record<Exclude<ProjectFilter, "ALL">, string> = {
  "MACHINE LEARNING": "Machine Learning",
  "COMPUTER VISION": "Computer Vision",
  "LLM APPLICATIONS": "LLM Applications",
  "AI AGENTS": "AI Agents",
  "AI SYSTEMS": "AI Systems",
};
const projectTaxonomy: Record<string, string[]> = {
  "financial-research-to-report": ["LLM Applications", "AI Agents"],
  "mas-executive-briefings": ["AI Agents"],
  "evolutionary-agent-lab": ["AI Agents"],
  "arin5203-agent-intervention": ["AI Agents"],
  "vgrf-koa-prediction": ["Machine Learning"],
  medisim: ["LLM Applications"],
  "fall-detection-system": ["Computer Vision"],
  emopet: ["AI Systems"],
  parkincare: ["AI Systems"],
  "colon-gland-segmentation": ["Computer Vision"],
  "aiot-edge-cloud-scheduling": ["AI Systems"],
};
const projectCoverDimensions: Record<string, { width: number; height: number }> = { "financial-research-to-report": { width: 1842, height: 854 }, "mas-executive-briefings": { width: 1842, height: 854 }, "evolutionary-agent-lab": { width: 1838, height: 856 }, "arin5203-agent-intervention": { width: 1838, height: 856 }, "vgrf-koa-prediction": { width: 1563, height: 726 }, medisim: { width: 1902, height: 711 }, "fall-detection-system": { width: 1803, height: 441 }, emopet: { width: 1758, height: 906 }, parkincare: { width: 1356, height: 471 }, "colon-gland-segmentation": { width: 1437, height: 423 } };
const projectIconSources: Record<string, string> = { "financial-research-to-report": "/icons/portfolio/project-research-report.png", "mas-executive-briefings": "/icons/portfolio/project-briefings.png", "evolutionary-agent-lab": "/icons/portfolio/project-agent-lab.png", "arin5203-agent-intervention": "/icons/portfolio/project-agent-safety.png", "vgrf-koa-prediction": "/icons/portfolio/project-vgrf-koa.png", medisim: "/icons/portfolio/project-medisim.png", "fall-detection-system": "/icons/portfolio/project-fall-detection.png", emopet: "/icons/portfolio/project-emopet.png", parkincare: "/icons/portfolio/project-parkin-care.png", "colon-gland-segmentation": "/icons/portfolio/project-colon-gland.png", "aiot-edge-cloud-scheduling": "/icons/portfolio/project-aiot-scheduling.png" };

function ProjectIcon({ slug }: { slug: string }) { return <PortfolioIcon src={projectIconSources[slug]} />; }

function ProjectDetails({ project, cover, locale }: { project: (typeof projectLibrary)[number]; cover: string | null; locale: "en" | "zh-CN" | "zh-HK" }) {
  const localized = projectContent[locale][project.slug] ?? projectContent.en[project.slug];
  const cleanLabels = useLanguage().copy.projects;
  const labels = locale === "en" ? { contribution: "My Contribution", methods: "Methods & Tools", highlights: "Project highlights", repo: "View on GitHub", report: "View sample report" } : locale === "zh-CN" ? { contribution: "我的工作", methods: "方法与工具", highlights: "项目亮点", repo: "在 GitHub 查看", report: "查看报告示例" } : { contribution: "我的工作", methods: "方法與工具", highlights: "項目亮點", repo: "在 GitHub 查看", report: "查看報告示例" };
  const uniqueHighlights = localized.highlights.filter(highlight => !localized.results?.some(result => highlight.includes(result.value)));
  return <div className="project-dossier project-detail-body project-row-body">
    <div className="project-dossier-lead"><div><p className="project-thesis">{localized.summary}</p></div><div className="project-pull-stat">{localized.results?.map(result => <div className="project-pull-stat-item" key={`${result.value}-${result.label}`}><strong>{result.value}</strong><span>{result.label}</span></div>) ?? <div className="project-pull-stat-item"><strong>{project.metric}</strong><span>{localized.detail}</span></div>}</div></div>
    {cover && <div className="project-image-wrap"><Image className="project-cover" src={cover} width={projectCoverDimensions[project.slug]?.width ?? 1600} height={projectCoverDimensions[project.slug]?.height ?? 900} sizes="(max-width: 700px) calc(100vw - 76px), 1060px" priority={project.number === "01"} alt={`${localized.title} project figure`} /></div>}
    {localized.process?.length ? <div className="project-process"><span className="project-detail-label">{localized.processHeading}</span><div className="project-process-grid">{localized.process.map(step => <article key={step.kicker}><span>{step.kicker}</span><strong>{step.title}</strong><p>{step.detail}</p></article>)}</div></div> : null}
    <div className="project-dossier-support"><div><span className="project-detail-label">{cleanLabels.contribution}</span><p>{localized.contribution.split("\n\n").map((paragraph, index) => <span className="project-copy-paragraph" key={`${project.slug}-contribution-${index}`}>{paragraph}</span>)}</p></div><div><span className="project-detail-label">{cleanLabels.methods}</span><p>{localized.methods?.map(method => <span className="project-method" key={method}>{method}</span>) ?? project.tools}</p></div></div>
    {uniqueHighlights.length ? <ul className="project-highlights" aria-label={cleanLabels.highlights}>{uniqueHighlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul> : null}
    {localized.note && <p className="project-note">{localized.note}</p>}
    {localized.report && <a className="project-award project-repo-link" href={localized.report} target="_blank" rel="noopener noreferrer">{labels.report} ↗</a>}
    {localized.repo && <a className="project-award project-repo-link" href={localized.repo} target="_blank" rel="noopener noreferrer">{labels.repo} ↗</a>}
    {localized.award && <div className="project-award">{localized.award}</div>}
  </div>;
}

export default function ProjectExperienceAccordion({ media }: { media: Record<string, string | null> }) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("ALL");
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const reducedMotion = useReducedMotion() ?? false;
  const { locale, copy } = useLanguage();
  const visibleProjects = activeFilter === "ALL" ? projectLibrary : projectLibrary.filter(project => projectTaxonomy[project.slug]?.includes(filterTags[activeFilter]));
  const agentLabel = { en: "AI AGENTS", "zh-CN": "AI 智能体", "zh-HK": "AI 智能體" }[locale];
  const filterLabel = (filter: ProjectFilter) => filter === "ALL" ? copy.projects.filters.all : filter === "MACHINE LEARNING" ? copy.projects.filters.machineLearning : filter === "COMPUTER VISION" ? copy.projects.filters.computerVision : filter === "LLM APPLICATIONS" ? copy.projects.filters.llmApplications : filter === "AI AGENTS" ? agentLabel : copy.projects.filters.aiSystems;
  const categoryLabel = (category: string) => category === "Machine Learning" ? copy.projects.filters.machineLearning : category === "Computer Vision" ? copy.projects.filters.computerVision : category === "LLM Applications" ? copy.projects.filters.llmApplications : category === "AI Agents" ? agentLabel : category === "AI Systems" ? copy.projects.filters.aiSystems : category;
  return <div className="project-experience-browser">
    <div className="project-filter-bar" role="tablist" aria-label={copy.projects.filterLabel}>{filters.map(filter => { const isActive = activeFilter === filter; return <motion.button className={`project-filter${isActive ? " is-active" : ""}`} key={filter} type="button" role="tab" aria-selected={isActive} onClick={() => { setActiveFilter(filter); setActiveProjectId(null); }} whileHover={reducedMotion ? undefined : { y: -1 }} whileTap={reducedMotion ? undefined : { scale: 0.985 }} transition={{ duration: 0.14, ease: "easeOut" }}>{filterLabel(filter)}</motion.button>; })}</div>
    <LayoutGroup id="experience-focus"><div className="project-list" aria-live="polite">{visibleProjects.map(project => { const isOpen = activeProjectId === project.slug; const cover = media[project.slug] || null; const isQuiet = activeProjectId !== null && !isOpen; const localized = projectContent[locale][project.slug] ?? projectContent.en[project.slug]; const taxonomy = projectTaxonomy[project.slug] ?? project.tags; return <ExperienceIndexShell key={project.slug} id={project.slug} kind="project" number={project.number} icon={<ProjectIcon slug={project.slug} />} period={categoryLabel(taxonomy[0] || "Project study")} title={localized.title} supporting={localized.subtitle || localized.detail} open={isOpen} quiet={isQuiet} detailId={`project-${project.slug}`} onToggle={() => setActiveProjectId(current => current === project.slug ? null : project.slug)}><ProjectDetails project={project} cover={cover} locale={locale} /></ExperienceIndexShell>; })}</div></LayoutGroup>
  </div>;
}
