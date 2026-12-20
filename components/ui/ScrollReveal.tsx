"use client";

import { useEffect } from "react";

const targets = [
  "#about > h2, #about article",
  "#technical-skills > *",
  "#portfolio-projects > h2, #project-list > article, #portfolio-projects > button",
  "#portfolio-education > h2, #portfolio-education article",
  "#contact > *",
].join(", ");

export function ScrollReveal() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(entries => {
      let section: Element | null = null;
      let order = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (reduced.matches || target.matches(":focus-within")) continue;

        const group = target.closest("section");
        if (section !== group) {
          section = group;
          order = 0;
        }
        target.animate(
          [
            { opacity: 0, transform: "translateY(16px)" },
            { opacity: 1, transform: "none" },
          ],
          {
            duration: 500,
            delay: order++ * 65,
            easing: "cubic-bezier(.22, 1, .36, 1)",
            fill: "backwards",
          },
        );
      }
    }, { rootMargin: "0px 0px 12px" });

    document.querySelectorAll(targets).forEach(element => observer.observe(element));

    // Load More appends project cards after the initial render.
    const projects = document.getElementById("project-list");
    const additions = new MutationObserver(records => {
      for (const record of records) {
        record.addedNodes.forEach(node => {
          if (node instanceof HTMLElement) observer.observe(node);
        });
      }
    });
    if (projects) additions.observe(projects, { childList: true });

    return () => {
      observer.disconnect();
      additions.disconnect();
    };
  }, []);

  return null;
}
