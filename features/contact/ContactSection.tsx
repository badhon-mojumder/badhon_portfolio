"use client";
import { useBangla } from "@/components/ui/preferences";
import { ArrowUpRight, Mail } from "lucide-react";
import { profiles } from "./profiles";
import { CopyEmail } from "./CopyEmail";
import styles from "./ContactSection.module.css";

const email = "badhonmojumder.cse@gmail.com";
const [username, domain] = email.split("@");
const mailto = `mailto:${email}`;
const contacts = [
  { label: "Email", href: mailto, icon: Mail },
  ...profiles,
];

export function ContactSection() {
  const bn = useBangla();
  return (
    <section id="contact" aria-labelledby="contact-heading" className={styles.section}>
      <div>
        <h2 id="contact-heading">{bn ? "যোগাযোগ করুন" : "Let's talk."}</h2>
        <p>{bn ? "ফ্লাটার ডেভেলপমেন্ট, ইন্টার্নশিপ, ফ্রিল্যান্স কাজ ও যৌথ প্রকল্প নিয়ে কথা বলতে আগ্রহী।" : "Open to Flutter development opportunities, internships, freelance projects, and collaborations."}</p>
        <div className="actions">
          <a className="action primary" href={mailto}>
            <Mail aria-hidden="true" /> {bn ? "ইমেইল করুন" : "Email me"}
          </a>
          <CopyEmail email={email} />
        </div>
      </div>
      <address className={styles.card}>
        {contacts.map(({ label, href, icon: Icon }) => (
          <a key={label} href={href} target={href === mailto ? undefined : "_blank"} rel="noopener noreferrer">
            <Icon aria-hidden="true" />
            <span>
              <span className={styles.label}>{bn && label === "Email" ? "ইমেইল" : label}</span>
              {href === mailto ? (
                <>{username}@<wbr />{domain}</>
              ) : href.replace("https://", "")}
            </span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </address>
    </section>
  );
}
