"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Search, ShieldUser, Sun, X } from "lucide-react";

const items = [
  ["Experience", "অভিজ্ঞতা", ""],
  ["Projects", "প্রকল্প", "#portfolio-projects"],
  ["Teaching", "শিক্ষাদান", ""],
  ["Research", "গবেষণা", ""],
  ["Education", "শিক্ষা", "#portfolio-education"],
  ["Contact", "যোগাযোগ", "#contact"],
];
const destinations = [
  ["Badhon", "বাঁধন", "#home"], ["Skills", "দক্ষতা", "#technical-skills"],
  ...items.filter(item => item[2]),
];

export function Navbar() {
  const [bn, setBn] = useState(false);
  const [dark, setDark] = useState(false);
  const [query, setQuery] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const label = bn ? 1 : 0;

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

  const matches = destinations.filter(item =>
    item.slice(0, 2).join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <nav aria-label="Main">
      <a className="logo" href="#home" aria-label="Badhon Mojumder">B</a>
      <div className="navlinks">
        {items.map(item => (
          <a key={item[0]} href={item[2] || undefined} aria-disabled={!item[2]}>{item[label]}</a>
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
