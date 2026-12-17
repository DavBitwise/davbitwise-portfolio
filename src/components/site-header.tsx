"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { GlassMotion } from "./glass-motion";
import { BrandWordmark } from "./brand-wordmark";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Work" },
  { href: "/blog", label: "Writing" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const menuArea = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const scrollPosition = () => Math.max(0, Math.min(window.scrollY,
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight)));
    let anchorY = scrollPosition();
    let scrolledState = anchorY > 32;
    let hiddenState = false;
    let frame = 0;
    setScrolled(scrolledState);
    setHidden(false);

    const update = () => {
      frame = 0;
      const y = scrollPosition();
      const nextScrolled = y > 32;
      if (nextScrolled !== scrolledState) {
        scrolledState = nextScrolled;
        setScrolled(nextScrolled);
      }
      // Hysteresis prevents tiny touchpad movements from making the bar flicker.
      // Never hide near the top or while the mobile menu is open.
      let nextHidden = hiddenState;
      if (open || y < 88) {
        nextHidden = false;
        anchorY = y;
      } else {
        const delta = y - anchorY;
        if (delta > 18 && y > 112) {
          nextHidden = true;
          anchorY = y;
        } else if (delta < -12) {
          nextHidden = false;
          anchorY = y;
        }
      }
      if (nextHidden !== hiddenState) {
        hiddenState = nextHidden;
        setHidden(nextHidden);
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [open, pathname]);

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

  const renderLinks = (mobile: boolean) => (mobile ? [...links, { href: "/#contact", label: "Contact" }] : links).map((link) => (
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
    <header className="site-header v2-header studio-header" data-scrolled={scrolled} data-hidden={hidden} data-menu-open={open}>
      <GlassMotion />
      <a href="#main-content" className="v2-skip">Skip to content</a>
      <div className="container nav-shell">
        <Link href="/" className="brand" aria-label="Davbitwise home" prefetch={false} onClick={() => setOpen(false)}>
          <BrandWordmark />
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          {renderLinks(false)}
        </nav>
        <div className="header-actions">
        <Link className="nav-cta glass-control glass-primary" href="/#contact" prefetch={false}>Contact <ArrowUpRight size={14} aria-hidden="true" /></Link>
        <div className="mobile-nav-area" ref={menuArea} onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false);
        }}>
          <button ref={toggle} className="mobile-menu glass-control glass-icon" type="button"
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
