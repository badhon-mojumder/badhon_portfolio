"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Search, ShieldUser, Sun, X } from "lucide-react";

const items = [
  ["Home", "হোম", "#home"],
  ["About", "আমার সম্পর্কে", "#about"],
  ["Skills", "দক্ষতা", "#technical-skills"],
  ["Projects", "প্রকল্প", "#portfolio-projects"],
  ["Education", "শিক্ষা", "#portfolio-education"],
  ["Contact", "যোগাযোগ", "#contact"],
];

export function Navbar() {
  const [bn, setBn] = useState(false);
  const [dark, setDark] = useState(false);
  const [query, setQuery] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const logo = useRef<HTMLAnchorElement>(null);
  const label = bn ? 1 : 0;

  useEffect(() => {
    function updateProgress() {
      const root = document.documentElement;
      const range = root.scrollHeight - root.clientHeight;
      const progress = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      logo.current?.style.setProperty("--progress", `${progress * 100}%`);
    }

    const observer = new ResizeObserver(updateProgress);
    observer.observe(document.body);
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        dialog.current?.showModal();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  const matches = items.filter(item =>
    item.slice(0, 2).join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <nav aria-label="Main">
      <a ref={logo} className="logo" href="#home" aria-label="Badhon Mojumder">B</a>
      <div className="navlinks">
        {items.map(item => (
          <a key={item[0]} href={item[2]}>{item[label]}</a>
        ))}
      </div>
      <div className="tools">
        <button className="search" aria-label="Jump to" onClick={() => dialog.current?.showModal()}>
          <Search /><Menu /> <span>{bn ? "খুঁজুন..." : "Jump to..."}</span><kbd>Ctrl K</kbd>
        </button>
        <div className="languages">
          {["en", "bn"].map(lang => (
            <button key={lang} lang={lang} aria-pressed={bn === (lang === "bn")}
              onClick={() => {
                document.documentElement.lang = lang;
                setBn(lang === "bn");
              }}>{lang === "en" ? "EN" : "বাং"}</button>
          ))}
        </div>
        <button className="theme" aria-label="Dark mode" aria-pressed={dark}
          onClick={() => {
            document.documentElement.classList.toggle("dark", !dark);
            setDark(!dark);
          }}>
          {dark ? <Sun /> : <Moon />}
        </button>
        <button disabled className="admin"><ShieldUser />{bn ? "অ্যাডমিন" : "Admin"}</button>
      </div>
      <dialog ref={dialog} aria-label="Jump to" onClose={() => setQuery("")}>
        <form method="dialog">
          <input aria-label="Search" placeholder={bn ? "খুঁজুন..." : "Jump to..."}
            value={query} onChange={e => setQuery(e.target.value)} />
          <button aria-label="Close"><X /></button>
        </form>
        {matches.map(item => (
          <a key={item[0]} href={item[2]} onClick={() => dialog.current?.close()}>{item[label]}</a>
        ))}
        {!matches.length && <p>{bn ? "কিছু পাওয়া যায়নি" : "No matches"}</p>}
      </dialog>
    </nav>
  );
}
