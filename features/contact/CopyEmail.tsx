"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "blocked">("idle");

  useEffect(() => {
    if (status !== "copied") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("blocked");
    }
  }

  const copied = status === "copied";
  const Icon = copied ? Check : Copy;
  return (
    <>
      <button type="button" className="action" onClick={copy} aria-live="polite">
        <Icon aria-hidden="true" /> {copied ? "Copied!" : "Copy email"}
      </button>
      {status === "blocked" && (
        <span role="status" className="basis-full text-sm wrap-anywhere">
          Copy manually — <span className="select-all">{email}</span>
        </span>
      )}
    </>
  );
}
