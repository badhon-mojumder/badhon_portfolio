"use client";

import Link from "next/link";
import Image from "next/image";
import { useBangla } from "@/components/ui/preferences";
import { Gallery } from "@/components/ui/Gallery";
import type { Project } from "./projects";
import styles from "./ProjectsSection.module.css";

export function ProjectDetails({ project }: { project: Project }) {
  const bn = useBangla();
  const { name, tags, github, screenshots } = project;
  return (
    <main className={styles.details}>
      <Link href="/#portfolio-projects">← {bn ? "সব প্রকল্প" : "All projects"}</Link>
      <h1>{name}</h1>
      <p>{bn ? project.bn : project.description}</p>
      <ul className={styles.tags}>{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      <Gallery photos={screenshots}>
        {open => (
          <div className={styles.preview}>
            {screenshots.map(({ src, alt }, i) => (
              <button key={src} onClick={() => open(i)}>
                <Image src={src} width={390} height={844} sizes="(max-width:700px) 28vw, 210px" alt={alt} />
              </button>
            ))}
          </div>
        )}
      </Gallery>
      <div className={styles.links}>
        <a href={github}>GitHub ↗</a>
        <a href={github + "/tree/" + (project.branch ?? "main") + "/lib"}>{bn ? "সোর্স কোড" : "Source code"} ↗</a>
      </div>
    </main>
  );
}
