"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Code } from "lucide-react";
import { projects, type Project } from "./projects";
import styles from "./ProjectsSection.module.css";

const initialCount = 3;

function ProjectCard({ project }: { project: Project }) {
  const { name, description, screenshots, tags, github, branch = "main", externalLink } = project;
  return (
    <article className={styles.card}>
      <div className={screenshots.length ? styles.preview : styles.placeholder}>
        {!screenshots.length && "no images yet"}
        {screenshots.map(({ src, alt }) => (
          <a key={src} href={src} target="_blank" rel="noopener noreferrer">
            <Image src={src} alt={alt} width={390} height={844} unoptimized />
          </a>
        ))}
      </div>
      <div className={styles.body}>
        <h3>{name}</h3>
        <p>{description}</p>
        <ul className={styles.tags}>
          {tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
        <div className={styles.links}>
          <a href={`${github}/tree/${branch}/lib`} aria-label={`${name} source code`} title="Source code" target="_blank" rel="noopener noreferrer">
            <Code aria-hidden="true" />
          </a>
          {externalLink ? (
            <a href={externalLink === "repository" ? github : externalLink}
              aria-label={`Open ${name}`} title={externalLink === "repository" ? "GitHub project" : "Live demo"}
              target="_blank" rel="noopener noreferrer">
              <ArrowUpRight aria-hidden="true" />
            </a>
          ) : (
            <span title="Live demo unavailable">Demo unavailable</span>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? projects : projects.slice(0, initialCount);
  const remaining = projects.length - visible.length;

  return (
    <section id="portfolio-projects" lang="en" className={styles.section} aria-labelledby="projects-heading">
      <h2 id="projects-heading">Projects</h2>
      <div className={styles.grid} id="project-list" aria-live="polite">
        {visible.map(project => <ProjectCard key={project.name} project={project} />)}
      </div>
      {remaining > 0 && (
        <button type="button" className={styles.loadMore} aria-controls="project-list"
          onClick={() => setExpanded(true)}>
          Load More · {remaining} more <ArrowRight size={20} aria-hidden="true" />
        </button>
      )}
    </section>
  );
}
