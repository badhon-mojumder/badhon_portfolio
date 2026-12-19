import { ArrowUpRight, Code, Contact, Mail } from "lucide-react";
import { CopyEmail } from "./CopyEmail";
import styles from "./ContactSection.module.css";

const email = "badhonmojumder.cse@gmail.com";
const [username, domain] = email.split("@");
const mailto = `mailto:${email}`;
const contacts = [
  { label: "Email", href: mailto, icon: Mail },
  { label: "GitHub", href: "https://github.com/badhon-mojumder", icon: Code },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/badhon-mojumder", icon: Contact },
];

export function ContactSection() {
  return (
    <section id="contact" lang="en" aria-labelledby="contact-heading" className={styles.section}>
      <div>
        <h2 id="contact-heading">Let&apos;s talk.</h2>
        <p>Open to Flutter development opportunities, internships, freelance projects, and collaborations.</p>
        <div className="actions">
          <a className="action primary" href={mailto}>
            <Mail aria-hidden="true" /> Email me
          </a>
          <CopyEmail email={email} />
        </div>
      </div>
      <address className={styles.card}>
        {contacts.map(({ label, href, icon: Icon }) => (
          <a key={label} href={href} target={href === mailto ? undefined : "_blank"} rel="noopener noreferrer">
            <Icon aria-hidden="true" />
            <span>
              <span className={styles.label}>{label}</span>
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
