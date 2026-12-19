import type { ReactNode } from "react";

export function ActionLink({ href, download, children }: {
  href: string;
  download?: boolean;
  children: ReactNode;
}) {
  return (
    <a className={download ? "action primary" : "action"}
      href={href || undefined} download={download}
      aria-disabled={!href} title={href ? undefined : "Currently unavailable"}>
      {children}
    </a>
  );
}
