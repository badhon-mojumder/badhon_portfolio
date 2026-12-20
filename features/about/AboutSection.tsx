"use client";

import { useBangla } from "@/components/ui/preferences";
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
  const bn = useBangla();
  return (
    <section id="about" aria-labelledby="about-heading" className={styles.about}>
      <h2 id="about-heading">{bn ? "আমার সম্পর্কে" : "About Me"}</h2>
      <div className={styles.cards}>
        {bn ? <>
          <AboutCard title="মোবাইল অ্যাপ তৈরি">
            <p>আমি খুলনার নর্থ ওয়েস্টার্ন ইউনিভার্সিটিতে কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং পড়ছি। ফ্লাটার দিয়ে সহজে ব্যবহারযোগ্য অ্যাপ তৈরি করতে ভালোবাসি।</p>
            <p>আমার কাজের মূল বিষয় Flutter, Dart, Provider, Firebase, REST API এবং ডেটাবেস। কোড পরিষ্কার রাখা, ইন্টারফেসের খুঁটিনাটি এবং বাস্তব সমস্যা সমাধানে গুরুত্ব দিই।</p>
          </AboutCard>
          <AboutCard title="যেভাবে শিখি">
            <p>কৌতূহল আর নিয়মিত অনুশীলন আমাকে এগিয়ে নিয়ে যায়। কোডিং সমস্যা সমাধান করি, নতুন প্রযুক্তি শিখি এবং প্রকল্পে কাজে লাগাই।</p>
            <p>অন্যদের সঙ্গে কাজ করে শিখতে এবং মানুষের কাজে লাগে এমন সফটওয়্যার তৈরিতে অবদান রাখতে চাই।</p>
            <ul className={styles.traits}><li>কৌতূহলী</li><li>সমস্যা সমাধান</li><li>নিয়মিত শেখা</li><li>খুঁটিনাটিতে মনোযোগ</li></ul>
          </AboutCard>
        </> : <>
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
        </>}
      </div>
    </section>
  );
}
