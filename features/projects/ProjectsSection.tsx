"use client";

import { useState } from "react";
import { Gallery } from "@/components/ui/Gallery";
import { useBangla } from "@/components/ui/preferences";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Code } from "lucide-react";
import { projects, type Project } from "./projects";
import styles from "./ProjectsSection.module.css";

const initialCount = 3;

export function ProjectCard({ project }: { project: Project }) {
  const { name, description, screenshots, tags, github, slug } = project;
  const bn = useBangla();
  return (
    <article className={styles.card}>
      <Gallery photos={screenshots}>
        {open => (
          <div className={styles.preview}>
            {screenshots.map(({ src, alt }, i) => (
              <button key={src} aria-haspopup="dialog" onClick={() => open(i)}>
                <Image src={src} alt={alt} width={390} height={844} sizes="(max-width: 820px) 24vw, 125px" />
              </button>
            ))}
          </div>
        )}
      </Gallery>
      <div className={styles.body}>
        <h3>{name}</h3>
        <p>{bn ? project.bn : description}</p>
        <ul className={styles.tags}>
          {tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
        <div className={styles.links}>
          <a href={github} target="_blank" rel="noopener noreferrer" aria-label={`${name} — GitHub`}>
            <Code aria-hidden="true" />
          </a>
          <Link href={`/projects/${slug}`} aria-label={`${name} — ${bn ? "বিস্তারিত" : "Details"}`}>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const bn = useBangla();
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? projects : projects.slice(0, initialCount);
  const remaining = projects.length - visible.length;

  return (
    <section id="portfolio-projects" className={styles.section} aria-labelledby="projects-heading">
      <h2 id="projects-heading">{bn ? "প্রকল্প" : "Projects"}</h2>
      <div className={styles.grid} id="project-list" aria-live="polite">
        {visible.map(project => <ProjectCard key={project.name} project={project} />)}
      </div>
      {remaining > 0 && (
        <button type="button" className={styles.loadMore} aria-controls="project-list"
          onClick={() => setExpanded(true)}>
          {bn ? `আরও ${remaining}টি দেখুন` : `Load More · ${remaining} more`} <ArrowRight size={20} aria-hidden="true" />
        </button>
      )}
    </section>
  );
}
