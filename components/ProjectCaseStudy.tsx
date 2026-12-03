"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ProjectShowcase, { hasShowcase } from "@/components/ProjectShowcase";
import { useLanguage } from "@/components/LanguageProvider";
import { localeLabels, localeNames, type Locale } from "@/data/i18n";
import { getProject, projectLabels } from "@/data/projects";

export default function ProjectCaseStudy({ slug }: { slug: string }) {
  const { locale, setLocale, copy } = useLanguage();
  const entry = getProject(slug, locale);
  if (!entry) return null;
  const { project, content, results } = entry;
  const labels = projectLabels[locale];
  const links = [
    content.repo && { href: content.repo, label: "GitHub" },
    content.report && { href: content.report, label: labels.report },
    content.paper && { href: content.paper.href, label: labels.paper },
  ].filter(Boolean) as { href: string; label: string }[];
  const notes = [project.validation?.[locale], content.note].filter(Boolean) as string[];

  // Going back through history keeps the visitor's place in the index.
  function handleBack(event: React.MouseEvent) {
    let fromIndex = false;
    try { fromIndex = sessionStorage.getItem("from-projects") === slug; sessionStorage.removeItem("from-projects"); } catch {}
    if (fromIndex && !event.metaKey && !event.ctrlKey && !event.shiftKey) { event.preventDefault(); window.history.back(); return; }
    try { sessionStorage.setItem("return-to-projects", "1"); } catch {}
  }

  return <main className="study-page">
    <nav className="study-nav" aria-label="Project navigation">
      <Link href="/" className="wordmark">Genevieve <span>Yeung</span></Link>
      <div className="language-switcher" aria-label={copy.labels.languageSelector}>{(Object.keys(localeLabels) as Locale[]).map((next, index) => <span key={next} className="language-switcher__item">
        {index > 0 && <span className="language-switcher__separator" aria-hidden="true">·</span>}
        <button type="button" className={locale === next ? "is-active" : ""} aria-pressed={locale === next} aria-label={`${copy.labels.switchTo} ${localeNames[next]}`} onClick={() => setLocale(next)}>{localeLabels[next]}</button>
      </span>)}</div>
    </nav>
    <article className="study">
      <Link href="/#projects" className="study-back" onClick={handleBack}><ArrowLeft size={16} aria-hidden="true" /> {labels.back}</Link>
      {hasShowcase(slug) ? <ProjectShowcase project={project} locale={locale} links={links} /> : <>
      <header className="study-header">
        <div className="study-name"><Image src={project.icon} alt="" width={52} height={52} priority /><h1>{project.name[locale]}</h1></div>
        <p className="study-title">{content.title.replace(/^(FinSight|ChipScope|AgentFlow|ProofGuard|MediSim|EmoPet|ParkinCare) — /, "")}</p>
        <p className="study-overview">{content.summary}</p>
        {links.length > 0 && <div className="study-links">{links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label} <ArrowUpRight size={15} aria-hidden="true" /></a>)}</div>}
      </header>
      {project.figure && <figure className="study-figure">
        <Image src={project.figure.src} width={project.figure.width} height={project.figure.height} alt={`${project.name[locale]}: ${content.title}`} sizes="(max-width: 700px) 100vw, 1180px" priority />
        <figcaption><a href={project.figure.src} target="_blank" rel="noopener noreferrer">{labels.fullSize} <ArrowUpRight size={14} aria-hidden="true" /></a></figcaption>
      </figure>}
      {project.video && <section className="study-section study-demo" aria-labelledby="study-demo-heading">
        <h2 id="study-demo-heading">{labels.demo}</h2>
        <video src={project.video.src} poster={project.video.poster} width={project.video.width} height={project.video.height} controls playsInline preload="metadata" aria-labelledby="study-demo-heading" aria-describedby="study-demo-description" />
        <p id="study-demo-description">{project.video.description[locale]}</p>
      </section>}
      {project.showProcess && content.process && <section className="study-section"><h2>{content.processHeading}</h2><ol className="study-process">{content.process.map(step => <li key={step.kicker}><strong>{step.title}</strong><p>{step.detail}</p></li>)}</ol></section>}
      <div className="study-columns">
        <section><h2>{labels.contribution}</h2>{project.team && <p className="study-team">{project.team[locale]}</p>}{content.contribution.split("\n\n").map(text => <p key={text}>{text}</p>)}</section>
        <section><h2>{labels.results}</h2>
          {results.length > 0 && <dl className="study-results">{results.map(item => <div key={item.value + item.label}><dt>{item.value}</dt><dd>{item.label}</dd></div>)}</dl>}
          {notes.map(text => <p key={text}>{text}</p>)}
          {project.engineering && <p className="study-engineering"><b>{labels.engineering}</b> {project.engineering[locale]}</p>}
        </section>
      </div>
      {content.methods && <section className="study-section"><h2>{labels.technologies}</h2><p className="study-tech">{content.methods.join("\u00a0· ")}</p></section>}
      {project.details && <section className="study-section"><h2>{labels.details}</h2>{project.details.map(item => <div className="study-detail" key={item.heading.en}><h3>{item.heading[locale]}</h3><p>{item.body[locale]}</p></div>)}</section>}
      </>}
      <footer className="study-footer"><Link href="/#projects" className="study-back" onClick={handleBack}><ArrowLeft size={16} aria-hidden="true" /> {labels.back}</Link></footer>
    </article>
  </main>;
}
