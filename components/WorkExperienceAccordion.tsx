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
  "/brand/work-hkmc.png",
  "/brand/work-hksb.png",
  "/brand/work-polyu.png",
  "/brand/work-polyu.png",
  "/brand/work-claire.png",
  "/brand/work-polyu.png",
];

function WorkIcon({ index }: { index: number }) {
  return <PortfolioIcon src={workIconSources[index]} className="work-logo" />;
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
  const date = (value: string) => <span className="work-date">{value}</span>;
  const hkmc = {
    en: { department: "Risk Management Department", placement: "Placement Trainee (Full-time)", intern: "Summer Intern", internPeriod: "May 2026 – Aug 2026" },
    "zh-CN": { department: "风险管理部", placement: "全职培训生", intern: "暑期实习生", internPeriod: "2026年5月 – 2026年8月" },
    "zh-HK": { department: "風險管理部", placement: "全職培訓生", intern: "暑期實習生", internPeriod: "2026年5月 – 2026年8月" },
  }[locale];
  return <LayoutGroup id="experience-focus"><div className="work-accordion"><WorkChronologyGutter /><div className="work-chronology-list">{workItems.map((item, index) => { const key = `${item.org}-${index}`; const isOpen = activeExperienceId === key; const isQuiet = activeExperienceId !== null && !isOpen; const isHkmc = index === 0; return <ExperienceIndexShell key={key} id={key} kind="work" number={String(index + 1).padStart(2, "0")} icon={<WorkIcon index={index} />} period="" title={item.org} supporting={isHkmc ? <><b className="work-department">{hkmc.department}</b>{hkmc.placement} · {date(item.period)}{"\n"}{hkmc.intern} · {date(hkmc.internPeriod)}</> : <>{item.role} · {date(item.period)}</>} open={isOpen} quiet={isQuiet} detailId={`work-detail-${index}`} onToggle={() => setActiveExperienceId(isOpen ? null : key)}><div className="work-dossier"><aside className="work-detail-rail"><span>{item.tag}</span><i aria-hidden="true" /></aside><div className="work-details__content">{isHkmc ? <HkmcBlocks blocks={hkmcExperience[locale]} /> : <ul className="work-responsibilities">{item.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>}</div></div></ExperienceIndexShell>; })}</div></div></LayoutGroup>;
}
