"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "/#projects", label: "Work" },
  { href: "/blog", label: "Writing" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  function closeMenu() {
    dialog.current?.close();
    setOpen(false);
  }

  function openMenu() {
    if (!dialog.current?.open) {
      dialog.current?.showModal();
      setOpen(true);
    }
  }

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 981px)");
    const onResize = () => { if (desktop.matches) { dialog.current?.close(); setOpen(false); } };
    desktop.addEventListener("change", onResize);
    return () => desktop.removeEventListener("change", onResize);
  }, []);

  useEffect(() => {
    dialog.current?.close();
    setOpen(false);
  }, [pathname]);

  const renderLinks = (mobile: boolean) => <>
    {links.map((link) => (
      <Link key={link.href} href={link.href} prefetch={false}
        aria-current={link.href === "/blog" && pathname.startsWith("/blog") ? "page" : undefined}
        onClick={mobile ? closeMenu : undefined}>{link.label}</Link>
    ))}
    <Link className="nav-cta" href="/#contact" prefetch={false} onClick={mobile ? closeMenu : undefined}>
      Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
    </Link>
  </>;

  return (
    <header className="site-header">
      <div className="container nav-shell">
        <Link href="/" className="brand" aria-label="Davbitwise home" prefetch={false}>
          <span className="brand-mark" aria-hidden="true">d<span>.</span></span>
          <span>DAVBITWISE</span>
        </Link>
        <nav className="nav-links" aria-label="Main navigation">{renderLinks(false)}</nav>
        <button ref={toggle} className="mobile-menu" type="button" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-navigation" onClick={openMenu}>
          <Menu size={24} aria-hidden="true" />
        </button>
      </div>
      <dialog ref={dialog} id="mobile-navigation" className="mobile-nav-dialog" aria-label="Mobile navigation" onClose={() => {
        setOpen(false);
        if (toggle.current && window.matchMedia("(max-width: 980px)").matches) toggle.current.focus({ preventScroll: true });
      }}>
        <div className="mobile-nav-top">
          <span className="mobile-nav-brand">DAVBITWISE</span>
          <button type="button" className="mobile-menu-close" aria-label="Close menu" onClick={closeMenu}><X size={24} aria-hidden="true" /></button>
        </div>
        <nav className="mobile-nav-links" aria-label="Mobile menu">{renderLinks(true)}</nav>
      </dialog>
    </header>
  );
}
