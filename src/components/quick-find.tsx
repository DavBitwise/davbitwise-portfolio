"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { siteConfig } from "@/lib/site";

const destinations = [
  { name: "Home", note: "Personal portfolio", href: "/" },
  { name: "About", note: "Get to know me", href: "/#about" },
  { name: "Work", note: "Projects and experiments", href: "/projects" },
  { name: "Toolkit", note: "Technologies and skills", href: "/#toolkit" },
  { name: "Writing", note: "Notes and articles", href: "/blog" },
  { name: "Contact", note: "Get in touch", href: "/#contact" },
  { name: "GitHub", note: "Public repositories", href: siteConfig.socials.github },
  { name: "LinkedIn", note: "Professional profile", href: siteConfig.socials.linkedin },
];

export function QuickFind({ onOpen }: { onOpen: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const results = destinations.filter((item) => `${item.name} ${item.note}`.toLowerCase().includes(query.toLowerCase().trim()));
  function show() {
    if (!dialog.current || dialog.current.open) return;
    onOpen(); setQuery(""); setActive(0);
    dialog.current.showModal(); input.current?.focus();
  }
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close(); else show();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  });
  return <>
    <button ref={trigger} type="button" className="quick-find-trigger" onClick={show} aria-label="Quick find" aria-haspopup="dialog"><Search size={16} aria-hidden="true"/><span>Quick find</span><kbd>Ctrl K</kbd></button>
    <dialog ref={dialog} className="quick-find-dialog" aria-label="Quick find" onClose={() => trigger.current?.focus({preventScroll: true})} onClick={(e) => {if(e.target === e.currentTarget) e.currentTarget.close();}}>
      <div className="quick-find-content" onKeyDown={(e) => {
        if(e.key === "ArrowDown" || e.key === "ArrowUp") {e.preventDefault(); setActive(i => results.length ? (i + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length : 0);}
        if(e.key === "Enter" && e.target === input.current && results[active]) { e.preventDefault(); dialog.current?.close(); window.location.assign(results[active].href); }
      }}>
        <div className="quick-find-input"><Search size={20}/><input ref={input} value={query} onChange={e => {setQuery(e.target.value);setActive(0);}} placeholder="Find a page or section…" aria-label="Search pages"/><button type="button" onClick={() => dialog.current?.close()} aria-label="Close quick find"><X size={20}/></button></div>
        <div className="quick-find-results" aria-label="Matching pages">{results.length ? results.map((item,i) => <a key={item.href} className={active === i ? "selected" : ""} href={item.href} onMouseEnter={() => setActive(i)} onClick={() => dialog.current?.close()}><span><strong>{item.name}</strong><small>{item.note}</small></span><ArrowUpRight size={16}/></a>) : <p>No matching pages.</p>}</div>
        <div className="quick-find-hint">↑ ↓ Navigate <span>Enter Open</span><span>Esc Close</span></div>
      </div>
    </dialog>
  </>;
}
