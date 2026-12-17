"use client";
import { useEffect } from "react";

// Content is visible by default, including without JS or with reduced motion.
export function ScrollReveal() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !('IntersectionObserver' in window) || !('animate' in Element.prototype)) return;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver(entries => {
      let order = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (motion.matches || entry.target.contains(document.activeElement)) continue;
        const animation = entry.target.animate([{ opacity: .64, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 520, easing: "cubic-bezier(.2,.7,.25,1)", delay: Math.min(order++ * 65, 130), fill: "none" });
        animations.add(animation);
        animation.onfinish = animation.oncancel = () => { animations.delete(animation); };
      }
    }, { threshold: 0.08 });
    // Don't animate already-visible content on hydration.
    targets.filter(target => target.getBoundingClientRect().top >= window.innerHeight).forEach(target => observer.observe(target));
    const stop = () => { if (motion.matches) { observer.disconnect(); animations.forEach(a=>a.cancel()); } };
    motion.addEventListener("change", stop);
    return () => { observer.disconnect(); animations.forEach(a=>a.cancel()); motion.removeEventListener("change", stop); };
  }, []);
  return null;
}
