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

const certificate = "/images/nwu-cse-fest-2025.jpeg";

export function EducationSection() {
  return (
    <section id="portfolio-education" lang="en" aria-labelledby="education-heading" className={styles.section}>
      <h2 id="education-heading">Education &amp; Achievements</h2>
      <div className={styles.cards}>
        {education.map(({ period, title, institution, result }) => (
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
          <h3 className={styles.label}>Achievements</h3>
          <h4>NWU CSE FEST 2025</h4>
          <p>Certificate of Participation</p>
          <a href={certificate} target="_blank" rel="noopener noreferrer">
            View Certificate <ArrowUpRight size={19} aria-hidden="true" />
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
