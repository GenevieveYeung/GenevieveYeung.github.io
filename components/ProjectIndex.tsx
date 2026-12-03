"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { projectGroups } from "@/data/projects";

export default function ProjectIndex() {
  const { locale } = useLanguage();

  // Arriving from a project page that was opened directly: land on the section heading once the page has settled.
  useEffect(() => {
    let returning = window.location.hash === "#projects";
    try { returning = returning || sessionStorage.getItem("return-to-projects") === "1"; sessionStorage.removeItem("return-to-projects"); sessionStorage.removeItem("from-projects"); } catch {}
    if (!returning) return;
    window.setTimeout(() => {
      let top = 0;
      let node: HTMLElement | null = document.getElementById("projects");
      while (node) { top += node.offsetTop; node = node.offsetParent as HTMLElement | null; }
      window.scrollTo({ top: Math.max(0, top - 84), behavior: "instant" as ScrollBehavior });
    }, 250);
  }, []);

  return <div className="catalogue">{projectGroups.map(group => <section className="catalogue-group" key={group.id} aria-labelledby={`project-group-${group.id}`}>
    <h3 id={`project-group-${group.id}`}>{group.heading[locale]}</h3>
    <ul>{group.projects.map(project => <li key={project.slug}>
      <Link className="catalogue-entry" href={`/projects/${project.slug}`} data-testid="project-entry" onClick={() => { try { sessionStorage.setItem("from-projects", project.slug); } catch {} }}>
        <Image src={project.icon} alt="" width={56} height={56} />
        <span><strong>{project.name[locale]}</strong><em>{project.description[locale]}</em></span>
        <ArrowUpRight size={18} aria-hidden="true" />
      </Link>
    </li>)}</ul>
  </section>)}</div>;
}
