import type { ReactNode } from "react";
import styles from "./AboutSection.module.css";

function AboutCard({ title, children }: {
  title: string;
  children: ReactNode;
}) {
  return (
    <article className={styles.card}>
      <h3>{title}</h3>
      {children}
    </article>
  );
}

export function AboutSection() {
  return (
    <section id="about" lang="en" aria-labelledby="about-heading" className={styles.about}>
      <h2 id="about-heading">About Me</h2>
      <div className={styles.cards}>
        <AboutCard title="Building mobile experiences">
          <p>
            I&apos;m a Computer Science and Engineering student at North Western
            University, Khulna, with a strong interest in Flutter development.
            I enjoy transforming ideas into intuitive, responsive, and
            user-focused mobile applications.
          </p>
          <p>
            My technical focus includes Flutter, Dart, Provider, Firebase, REST
            API integration, and database management. I value clean code,
            thoughtful UI design, and building applications that solve
            real-world problems.
          </p>
        </AboutCard>
        <AboutCard title="How I learn &amp; grow">
          <p>
            I believe great developers are built through curiosity, consistency,
            and continuous improvement. I enjoy tackling coding challenges,
            exploring modern technologies, and turning what I learn into
            practical projects.
          </p>
          <p>
            I&apos;m always looking for opportunities to grow as a developer,
            collaborate with others, and contribute to meaningful software projects.
          </p>
          <ul className={styles.traits}>
            <li>Curious</li>
            <li>Problem Solver</li>
            <li>Continuous Learner</li>
            <li>Detail-Oriented</li>
          </ul>
        </AboutCard>
      </div>
    </section>
  );
}
