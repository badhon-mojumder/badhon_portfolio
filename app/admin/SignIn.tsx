"use client";

import Link from "next/link";
import { useBangla } from "@/components/ui/preferences";
import { useActionState } from "react";
import styles from "./page.module.css";

async function unavailable() {
  return "offline";
}

export default function SignIn({ loginAction }: {
  loginAction?: (previous: string, data: FormData) => Promise<string>;
}) {
  const bn = useBangla();
  const [status, action, pending] = useActionState(loginAction ?? unavailable, loginAction ? "" : "offline");
  const messages: Record<string, string> = {
    offline: bn ? "GitHub Pages-এ লগইন বন্ধ আছে।" : "Sign-in is disabled on GitHub Pages.",
    setup: bn ? "অ্যাডমিন লগইন এখনো সেট করা হয়নি।" : "Admin sign-in is not configured yet.",
    wait: bn ? "এক মিনিট পর চেষ্টা করুন।" : "Try again in a minute.",
    invalid: bn ? "ইমেইল বা পাসওয়ার্ড সঠিক নয়।" : "Invalid email or password.",
  };

  return (
    <main className={styles.page}>
      <form className={`${styles.card} ${styles.signIn}`} action={action}>
        <Link href="/" className={styles.brand} aria-label="Back to portfolio">
          <span>B</span> {bn ? "পোর্টফোলিও অ্যাডমিন" : "Portfolio admin"}
        </Link>
        <h1>{bn ? "সাইন ইন" : "Sign in"}</h1>
        <label>
          {bn ? "ইমেইল" : "Email"}
          <input disabled={!loginAction} name="email" type="email" autoComplete="username" required />
        </label>
        <label>
          {bn ? "পাসওয়ার্ড" : "Password"}
          <input disabled={!loginAction} name="password" type="password" autoComplete="current-password" required />
        </label>
        <button disabled={!loginAction || pending} type="submit">{bn ? "সাইন ইন" : "Sign in"}</button>
        <p role="status">
          {messages[status] ?? (bn ? "শুধু সাইটের মালিক সাইন ইন করতে পারবেন।" : "Only the site owner can sign in.")}
        </p>
      </form>
    </main>
  );
}
