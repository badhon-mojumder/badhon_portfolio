"use client";

import { useBangla } from "@/components/ui/preferences";
import { Download } from "lucide-react";
import type { CSSProperties } from "react";
import { ActionLink } from "@/components/ui/ActionLink";
import { copy, links, skills } from "./content";
import { PhotoCollage } from "./PhotoCollage";

export function HeroSection() {
  const bn = useBangla();
  return (
    <section className="hero" aria-labelledby="name">
      <div className="bio">
        <h1 id="name"><span>{copy.en.name}</span><span lang="bn">{copy.bn.name}</span></h1>
        <p id="education"><span>{copy.en.education}</span><span lang="bn">{copy.bn.education}</span></p>
        <p className="intro"><span>{copy.en.intro}</span><span lang="bn">{copy.bn.intro}</span></p>
        <ul id="skills" aria-label={bn ? "দক্ষতা" : "Skills"}>
          {skills.map((skill, index) => (
            <li key={skill} style={{ "--skill-index": index } as CSSProperties}>{bn && skill === "Responsive UI" ? "রেসপনসিভ ইউআই" : skill}</li>
          ))}
        </ul>
        <div className="actions">
          {links.cv && <ActionLink href={links.cv} download>
            <Download aria-hidden="true" strokeWidth={2.6} />
            <span>{copy.en.download}</span><span lang="bn">{copy.bn.download}</span>
          </ActionLink>}
          <ActionLink href={links.contact}>
            <span>{copy.en.contact}</span><span lang="bn">{copy.bn.contact}</span>
          </ActionLink>
        </div>
      </div>
      <PhotoCollage />
    </section>
  );
}
