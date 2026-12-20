"use client";

import Link from "next/link";
import { projects } from "@/features/projects/projects";
import { links } from "@/features/hero/content";
import { useBangla } from "@/components/ui/preferences";
import { logout } from "./actions";
import styles from "./page.module.css";

export function Dashboard() {
  const bn = useBangla();
  return (
    <main className={styles.page}>
      <form className={styles.card} action={logout}>
        <Link href="/">← {bn ? "পোর্টফোলিও" : "Portfolio"}</Link>
        <h1>{bn ? "ড্যাশবোর্ড" : "Dashboard"}</h1>
        <h2>{projects.length} {bn ? "টি প্রকাশিত প্রকল্প" : "published projects"}</h2>
        {projects.map(project => (
          <div key={project.slug}>
            <Link href={`/projects/${project.slug}`}>{project.name} ↗</Link>
            <p>{project.screenshots.length} {bn ? "টি ছবি" : "screenshots"}</p>
          </div>
        ))}
        {links.cv && <a href={links.cv} download>{bn ? "সিভি ডাউনলোড" : "Download CV"} ↓</a>}
        <button type="submit">{bn ? "সাইন আউট" : "Sign out"}</button>
      </form>
    </main>
  );
}
