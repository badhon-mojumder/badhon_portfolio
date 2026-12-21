"use client";

import { useBangla } from "@/components/ui/preferences";
import { flushSync } from "react-dom";
import { useRef } from "react";
import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { categories, type Skill } from "./skills";
import styles from "./TechnicalSkills.module.css";

const filters: Record<string, Skill[]> = { All: Object.values(categories).flat(), ...categories };

function SkillPill({ skill: [name, Icon, color] }: { skill: Skill }) {
  const bn = useBangla();
  const wide = name === "Cross-Platform Development" || name === "SharedPreferences";
  return (
    <li className={wide ? styles.wide : undefined} style={{ "--brand": color } as CSSProperties}>
      {typeof Icon === "string" ? (
        <Image src={`${process.env.NEXT_PUBLIC_PAGES || ""}/images/skills/${Icon}.svg`} width={20} height={20} alt="" />
      ) : (
        <Icon size={20} aria-hidden="true" />
      )}
      {bn && name === "Cross-Platform Development" ? "ক্রস-প্ল্যাটফর্ম ডেভেলপমেন্ট" :
        bn && name === "Responsive UI" ? "রেসপনসিভ ইউআই" : name}
    </li>
  );
}

export function TechnicalSkills() {
  const bn = useBangla();
  const [active, setActive] = useState("All");
  const list = useRef<HTMLUListElement>(null);
  const names: Record<string, string> = {
    All: "সব", Languages: "ভাষা", "Mobile Development": "মোবাইল ডেভেলপমেন্ট",
    "State Management": "স্টেট ম্যানেজমেন্ট", "Backend & Database": "ব্যাকএন্ড ও ডেটাবেস", Tools: "টুলস",
  };
  function filter(category: string) {
    const node = list.current;
    if (!node || category === active || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActive(category);
      return;
    }
    const height = node.offsetHeight;
    const positions = new Map(Array.from(node.children, item => [item, item.getBoundingClientRect()]));
    node.getAnimations().forEach(animation => animation.cancel());
    flushSync(() => setActive(category));
    node.animate([{ height: height + "px", overflow: "hidden" }, { height: node.offsetHeight + "px", overflow: "hidden" }],
      { duration: 320, easing: "ease-out" });
    for (const item of node.children) {
      const old = positions.get(item);
      const rect = item.getBoundingClientRect();
      item.animate([
        old ? { translate: `${old.x - rect.x}px ${old.y - rect.y}px` } : { opacity: 0, translate: "0 6px" },
        { translate: "0 0", opacity: 1 },
      ], { duration: 280, easing: "ease-out" });
    }
  }

  return (
    <section id="technical-skills" aria-labelledby="technical-heading" className={styles.section}>
      <h2 id="technical-heading">{bn ? "প্রযুক্তিগত দক্ষতা" : "Technical Skills"}</h2>
      <div className={styles.filters} role="group" aria-label={bn ? "বিভাগ বাছুন" : "Filter by category"}>
        {Object.entries(filters).map(([category, skills]) => (
          <button key={category} type="button" aria-pressed={active === category}
            onClick={() => filter(category)}>
            {bn ? names[category] : category} {skills.length}
          </button>
        ))}
      </div>
      <ul ref={list} className={styles.skills} aria-live="polite">
        {filters[active].map(skill => <SkillPill key={skill[0]} skill={skill} />)}
      </ul>
    </section>
  );
}
