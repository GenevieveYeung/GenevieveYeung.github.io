"use client";

import { LayoutGroup } from "motion/react";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { workContent } from "@/data/i18n";
import ExperienceIndexShell from "@/components/ExperienceIndexShell";
import PortfolioIcon from "@/components/PortfolioIcon";
import WorkChronologyGutter from "@/components/WorkChronologyGutter";
import { hkmcExperience, type HkmcBlock } from "@/data/hkmc-experience";

type WorkItem = { period: string; role: string; org: string; supporting?: string; tag?: string; featured?: boolean; bullets: string[] };
const workIconSources = [
  "/icons/portfolio/hkmc-automation.png",
  "/icons/portfolio/polyu-biomechanics-research.png",
  "/icons/portfolio/polyu-medical-image-annotator.png",
  "/icons/portfolio/claire-biomechanics-rd.png",
  "/icons/portfolio/clinical-data-collection.png",
  "/icons/portfolio/hsb-biomedical-data.png",
];

function WorkIcon({ index }: { index: number }) {
  return <PortfolioIcon src={workIconSources[index]} />;
}

function HkmcBlocks({ blocks }: { blocks: readonly HkmcBlock[] }) {
  return <div className="hkmc-experience-grid">{blocks.map(block => <article className="hkmc-experience-block" key={block.number}>
    <div className="hkmc-experience-block-heading"><span>{block.number}</span><h3>{block.heading}</h3></div>
    <div className="hkmc-experience-block-copy">{block.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
  </article>)}</div>;
}

export default function WorkExperienceAccordion() {
  const [activeExperienceId, setActiveExperienceId] = useState<string | null>(null);
  const { locale } = useLanguage();
  const workItems: WorkItem[] = workContent[locale];
  return <LayoutGroup id="experience-focus"><div className="work-accordion"><WorkChronologyGutter /><div className="work-chronology-list">{workItems.map((item, index) => { const key = `${item.org}-${index}`; const isOpen = activeExperienceId === key; const isQuiet = activeExperienceId !== null && !isOpen; const isHkmc = index === 0; return <ExperienceIndexShell key={key} id={key} kind="work" number={String(index + 1).padStart(2, "0")} icon={<WorkIcon index={index} />} period={item.period} title={item.role} supporting={item.supporting ?? item.org} open={isOpen} quiet={isQuiet} detailId={`work-detail-${index}`} onToggle={() => setActiveExperienceId(isOpen ? null : key)}><div className="work-dossier"><aside className="work-detail-rail"><span>{item.tag}</span><i aria-hidden="true" /></aside><div className="work-details__content">{isHkmc ? <HkmcBlocks blocks={hkmcExperience[locale]} /> : <ul className="work-responsibilities">{item.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>}</div></div></ExperienceIndexShell>; })}</div></div></LayoutGroup>;
}
