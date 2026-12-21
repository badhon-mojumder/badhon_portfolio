"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { useBangla, useDark, savePreference } from "@/components/ui/preferences";
import Link from "next/link";
import {
  Contrast, CodeXml, FolderKanban, GraduationCap, House, Languages, Mail,
  Menu, Moon, Search, ShieldUser, Sun, UserRound, X, type LucideIcon,
} from "lucide-react";
import { profiles } from "../contact/profiles";

type Entry = {
  en: string;
  bn: string;
  icon: LucideIcon;
  href?: string;
  run?: () => void;
};

const items = [
  { en: "Home", bn: "হোম", href: "#home", icon: House },
  { en: "About", bn: "আমার সম্পর্কে", href: "#about", icon: UserRound },
  { en: "Skills", bn: "দক্ষতা", href: "#technical-skills", icon: CodeXml },
  { en: "Projects", bn: "প্রকল্প", href: "#portfolio-projects", icon: FolderKanban },
  { en: "Education", bn: "শিক্ষা", href: "#portfolio-education", icon: GraduationCap },
  { en: "Contact", bn: "যোগাযোগ", href: "#contact", icon: Mail },
];

function openSearch(dialog: HTMLDialogElement | null) {
  if (!dialog) return;
  dialog.showModal();
  dialog.querySelector(".jump-list")?.scrollTo(0, 0);
  dialog.querySelector("input")?.focus();
}

function AdminLink({ children, className, onClick }: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const prefix = process.env.NEXT_PUBLIC_PAGES;
  return prefix !== undefined
    ? <a href={`${prefix}/admin/`} className={className} onClick={onClick}>{children}</a>
    : <Link href="/admin" className={className} onClick={onClick}>{children}</Link>;
}

export function Navbar() {
  const bn = useBangla();
  const dark = useDark();
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(items[0].href);
  const dialog = useRef<HTMLDialogElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const logo = useRef<HTMLAnchorElement>(null);
  const label = bn ? "bn" : "en";

  function changeLanguage(lang: string) {
    document.documentElement.setAttribute("lang", lang);
    savePreference("language", lang);
  }

  function toggleTheme() {
    document.documentElement.classList.toggle("dark", !dark);
    savePreference("theme", dark ? "light" : "dark");
  }

  useEffect(() => {
    const sections = items.map(({ href }) => ({ href, element: document.querySelector(href) }));

    function updateProgress() {
      const root = document.documentElement;
      const range = root.scrollHeight - root.clientHeight;
      const progress = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      const marker = Math.max(120, root.clientHeight * .3);
      const current = sections.findLast(({ element }) =>
        element && element.getBoundingClientRect().top <= marker
      );
      let href = current?.href ?? items[0].href;

      // Short sections can share the same final scroll position on tall screens.
      if (range > 0 && window.scrollY >= range - 1) {
        const target = sections.find(section => section.href === window.location.hash);
        href = "#contact";
        if (target?.element) {
          const offset = parseFloat(getComputedStyle(root).scrollPaddingTop)
            + parseFloat(getComputedStyle(target.element).scrollMarginTop);
          if (target.element.getBoundingClientRect().top >= offset - 1) href = target.href;
        }
      }
      setActive(href);
      setScrolled(window.scrollY > 20);
      logo.current?.style.setProperty("--progress", `${progress * 100}%`);
    }

    const observer = new ResizeObserver(updateProgress);
    observer.observe(document.body);
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    window.addEventListener("hashchange", updateProgress);
    updateProgress();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      window.removeEventListener("hashchange", updateProgress);
    };
  }, []);

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!document.querySelector("dialog[open]")) openSearch(dialog.current);
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  const groups: { title: string; entries: Entry[] }[] = [
    { title: bn ? "সেকশন" : "Sections", entries: items },
    {
      title: bn ? "পেজ" : "Pages",
      entries: profiles.map(({ label, ...profile }) => ({ ...profile, en: label, bn: label })),
    },
    {
      title: bn ? "সেটিংস" : "Settings",
      entries: [
        { en: "Switch light / dark", bn: "লাইট / ডার্ক মোড বদলান", icon: Contrast, run: toggleTheme },
        { en: "Language: বাং", bn: "ভাষা: EN", icon: Languages, run: () => changeLanguage(bn ? "en" : "bn") },
        { en: "Admin", bn: "অ্যাডমিন", icon: ShieldUser, href: "/admin" },
      ],
    },
  ];
  const term = query.trim().toLowerCase();
  const results = groups.map(({ title, entries }) => ({
    title,
    entries: entries.filter(item => [item.en, item.bn, title].some(value => value.toLowerCase().includes(term))),
  })).filter(group => group.entries.length);

  function closeSearch() {
    dialog.current?.close();
  }

  return (
    <nav className={scrolled ? "scrolled" : undefined} aria-label={bn ? "মূল মেনু" : "Main"}>
      <a ref={logo} className="logo" href="#home" aria-label={bn ? "বাঁধন মজুমদার" : "Badhon Mojumder"}>B</a>
      <div className="navlinks">
        {items.map(item => (
          <a key={item.en} href={item.href} aria-current={active === item.href ? "location" : undefined}>
            {item[label]}
          </a>
        ))}
      </div>
      <div className="tools">
        <button className="search" aria-label={bn ? "খুঁজুন" : "Jump to"} aria-haspopup="dialog" onClick={() => openSearch(dialog.current)}>
          <Search /> <span>{bn ? "খুঁজুন..." : "Jump to..."}</span><kbd>Ctrl K</kbd>
        </button>
        <div className="languages">
          {["en", "bn"].map(lang => (
            <button key={lang} lang={lang} aria-pressed={bn === (lang === "bn")}
              onClick={() => changeLanguage(lang)}>{lang === "en" ? "EN" : "বাং"}</button>
          ))}
        </div>
        <button className="theme" aria-label={bn ? "ডার্ক মোড" : "Dark mode"} aria-pressed={dark}
          onClick={toggleTheme}>
          {dark ? <Sun /> : <Moon />}
        </button>
        <AdminLink className="admin"><ShieldUser /><span>{bn ? "অ্যাডমিন" : "Admin"}</span></AdminLink>
        <button className="menu-trigger" aria-label={bn ? "মেনু খুলুন" : "Open menu"}
          aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
          <Menu />
        </button>
      </div>
      <dialog ref={menu} className="jump mobile-menu" aria-label={bn ? "মেনু" : "Menu"}
        onClick={event => {
          if (event.target === event.currentTarget) menu.current?.close();
        }}>
        <div className="jump-header">
          <strong>{bn ? "মেনু" : "Menu"}</strong>
          <button aria-label={bn ? "বন্ধ করুন" : "Close"} onClick={() => menu.current?.close()}><X /></button>
        </div>
        <div className="jump-list">
          {items.map(({ icon: Icon, href, ...item }) => (
            <a key={href} href={href} onClick={() => menu.current?.close()}
              aria-current={active === href ? "location" : undefined}>
              <Icon aria-hidden="true" />{item[label]}
            </a>
          ))}
          <button onClick={() => {
            changeLanguage(bn ? "en" : "bn");
            menu.current?.close();
          }}>
            <Languages aria-hidden="true" />{bn ? "English" : "বাংলা"}
          </button>
        </div>
      </dialog>
      <dialog ref={dialog} className="jump" aria-label={bn ? "খুঁজুন" : "Jump to"}
        onClose={() => setQuery("")}
        onClick={event => {
          if (event.target === event.currentTarget) closeSearch();
        }}
        onKeyDown={event => {
          if (event.nativeEvent.isComposing) return;
          const panel = event.currentTarget;
          const input = panel.querySelector("input");
          const rows = Array.from(panel.querySelectorAll<HTMLElement>(".jump-list a, .jump-list button:enabled"));
          if (event.key === "Enter" && event.target === input) rows[0]?.click();
          if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
          event.preventDefault();
          const index = rows.indexOf(event.target as HTMLElement);
          const next = event.key === "ArrowDown" ? index + 1 : index < 0 ? rows.length - 1 : index - 1;
          (rows[next] ?? input)?.focus();
        }}>
        <div className="jump-header">
          <Search aria-hidden="true" />
          <input aria-label={bn ? "খুঁজুন" : "Search"}
            placeholder={bn ? "সেকশন, পেজ ও সেটিংস খুঁজুন..." : "Search sections, pages and settings..."}
            value={query} onChange={event => setQuery(event.target.value)} />
          <button aria-label={bn ? "বন্ধ করুন" : "Close"} onClick={closeSearch}>Esc</button>
        </div>
        <div className="jump-list" key={term}>
          {results.map(({ title, entries }) => (
            <div key={title}>
              <h2>{title}</h2>
              {entries.map(({ icon: Icon, href, run, ...entry }) => {
                const content = <><Icon aria-hidden="true" />{entry[label]}</>;
                if (href === "/admin") {
                  return <AdminLink key={entry.en} onClick={closeSearch}>{content}</AdminLink>;
                }
                return href ? (
                  <a key={entry.en} href={href} onClick={closeSearch}
                    aria-current={active === href ? "location" : undefined}
                    target={href.startsWith("#") ? undefined : "_blank"} rel="noopener noreferrer">
                    {content}
                  </a>
                ) : (
                  <button key={entry.en} disabled={!run} onClick={() => {
                    run?.();
                    closeSearch();
                  }}>{content}</button>
                );
              })}
            </div>
          ))}
          {!results.length && <p role="status">{bn ? "কিছু পাওয়া যায়নি" : "No matches"}</p>}
        </div>
      </dialog>
    </nav>
  );
}
