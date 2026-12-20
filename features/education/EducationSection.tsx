"use client";
import { useBangla } from "@/components/ui/preferences";
import { ArrowUpRight, Trophy } from "lucide-react";
import Image from "next/image";
import styles from "./EducationSection.module.css";

const education = [
  {
    period: "BSc · 2024 – 2028 (Expected)",
    title: "BSc in Computer Science & Engineering",
    institution: "North Western University, Khulna",
    result: "Currently Studying",
  },
  {
    period: "HSC · 2022",
    title: "Higher Secondary (Science)",
    institution: "Chuknagar College",
    result: "GPA 4.75 / 5.00",
  },
  {
    period: "SSC · 2020",
    title: "Secondary (Science)",
    institution: "Kathaltala Secondary School",
    result: "GPA 4.94 / 5.00",
  },
];

const certificate = (process.env.NEXT_PUBLIC_PAGES || "") + "/images/nwu-cse-fest-2025.jpeg";

export function EducationSection() {
  const bn = useBangla();
  return (
    <section id="portfolio-education" aria-labelledby="education-heading" className={styles.section}>
      <h2 id="education-heading">{bn ? "শিক্ষা ও অর্জন" : "Education & Achievements"}</h2>
      <div className={styles.cards}>
        {(bn ? [
          { period: "বিএসসি · ২০২৪ – ২০২৮ (সম্ভাব্য)", title: "কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং", institution: "নর্থ ওয়েস্টার্ন ইউনিভার্সিটি, খুলনা", result: "অধ্যয়নরত" },
          { period: "এইচএসসি · ২০২২", title: "উচ্চ মাধ্যমিক (বিজ্ঞান)", institution: "চুকনগর কলেজ", result: "জিপিএ ৪.৭৫ / ৫.০০" },
          { period: "এসএসসি · ২০২০", title: "মাধ্যমিক (বিজ্ঞান)", institution: "কাঠালতলা মাধ্যমিক বিদ্যালয়", result: "জিপিএ ৪.৯৪ / ৫.০০" },
        ] : education).map(({ period, title, institution, result }) => (
          <article key={title} className={styles.card}>
            <p className={styles.label}>{period}</p>
            <h3>{title}</h3>
            <p>{institution}</p>
            <p className={styles.result}>{result}</p>
          </article>
        ))}
      </div>
      <article className={styles.panel}>
        <span className={styles.icon}><Trophy size={22} aria-hidden="true" /></span>
        <div>
          <h3 className={styles.label}>{bn ? "অর্জন" : "Achievements"}</h3>
          <h4>{bn ? "এনডব্লিউইউ সিএসই ফেস্ট ২০২৫" : "NWU CSE FEST 2025"}</h4>
          <p>{bn ? "অংশগ্রহণের সনদ" : "Certificate of Participation"}</p>
          <a href={certificate} target="_blank" rel="noopener noreferrer">
            {bn ? "সনদ দেখুন" : "View Certificate"} <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        </div>
        <Image
          src={certificate}
          alt="NWU CSE FEST 2025 Certificate of Participation"
          width={1600}
          height={1200}
          sizes="(max-width: 700px) 85vw, 264px"
        />
      </article>
    </section>
  );
}
