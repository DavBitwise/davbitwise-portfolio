"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { QuickFind } from "./quick-find";

const links = [
  { href: "/#projects", label: "Work" },
  { href: "/blog", label: "Writing" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const menuArea = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 821px)");
    const onResize = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", onResize);
    return () => desktop.removeEventListener("change", onResize);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuArea.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const renderLinks = (mobile: boolean) => links.map((link) => (
    <Link key={link.href} href={link.href} prefetch={false}
      className={mobile && link.label === "Contact" ? "mobile-contact-link" : undefined}
      aria-current={link.href === "/blog" && pathname.startsWith("/blog") ? "page" : undefined}
      onClick={mobile ? () => {
        toggle.current?.focus({ preventScroll: true });
        setOpen(false);
      } : undefined}>
      {link.label}{mobile && link.label === "Contact" && <ArrowUpRight size={15} aria-hidden="true" />}
    </Link>
  ));

  return (
    <header className="site-header">
      <div className="container nav-shell">
        <Link href="/" className="brand" aria-label="Davbitwise home" prefetch={false} onClick={() => setOpen(false)}>
          <span>DAVBITWISE<span className="brand-period">.</span></span>
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          {renderLinks(false)}
        </nav>
        <div className="header-actions"><QuickFind onOpen={() => setOpen(false)} />
        <Link className="nav-cta" href="/#contact" prefetch={false}>Let&apos;s talk <ArrowUpRight size={14} aria-hidden="true" /></Link>
        <div className="mobile-nav-area" ref={menuArea} onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false);
        }}>
          <button ref={toggle} className="mobile-menu" type="button"
            aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
            aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>
            <span className="menu-icon" aria-hidden="true"><span /><span /><span /></span>
          </button>
          <nav id="mobile-navigation" className="mobile-nav-panel" aria-label="Mobile navigation"
            data-open={open} inert={!open}>
            {renderLinks(true)}
          </nav>
        </div>
        </div>
      </div>
    </header>
  );
}
