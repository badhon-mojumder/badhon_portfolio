"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { categories, type Skill } from "./skills";
import styles from "./TechnicalSkills.module.css";

const filters: Record<string, Skill[]> = { All: Object.values(categories).flat(), ...categories };

function SkillPill({ skill: [name, Icon, color] }: { skill: Skill }) {
  return (
    <li style={{ "--brand": color } as CSSProperties}>
      {typeof Icon === "string" ? (
        <Image src={`/images/skills/${Icon}.svg`} width={20} height={20} alt="" />
      ) : (
        <Icon size={20} aria-hidden="true" />
      )}
      {name}
    </li>
  );
}

export function TechnicalSkills() {
  const [active, setActive] = useState("All");

  return (
    <section id="technical-skills" lang="en" aria-labelledby="technical-heading" className={styles.section}>
      <h2 id="technical-heading">Technical Skills</h2>
      <div className={styles.filters} role="group" aria-label="Filter by category">
        {Object.entries(filters).map(([category, skills]) => (
          <button key={category} type="button" aria-pressed={active === category}
            onClick={() => setActive(category)}>
            {category} {skills.length}
          </button>
        ))}
      </div>
      <ul className={styles.skills} aria-live="polite">
        {filters[active].map(skill => <SkillPill key={skill[0]} skill={skill} />)}
      </ul>
    </section>
  );
}
