"use client";

import { useEffect } from "react";

// One delegated listener, no WebGL context and no animation loop at rest.
// Pointer coordinates only update the control currently being interacted with.
export function GlassMotion() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active: HTMLElement | null = null;
    let frame = 0;
    let x = 0;
    let y = 0;

    const reset = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      active?.style.removeProperty("--glass-x");
      active?.style.removeProperty("--glass-y");
      active?.style.removeProperty("--art-rx");
      active?.style.removeProperty("--art-ry");
      active?.removeAttribute("data-reflecting");
      active = null;
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch" || motion.matches) return;
      const control = event.target instanceof Element
        ? event.target.closest<HTMLElement>(".glass-control, .sig-hero-art")
        : null;
      if (!control || control.matches(":disabled")) { reset(); return; }
      if (control !== active) { reset(); active = control; }
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!active) return;
        const rect = active.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = Math.min(100, Math.max(0, 100 * (x - rect.left) / rect.width));
        const py = Math.min(100, Math.max(0, 100 * (y - rect.top) / rect.height));
        active.style.setProperty("--glass-x", `${px}%`);
        active.style.setProperty("--glass-y", `${py}%`);
        // The frame stays fixed while only the image tilts. This keeps
        // pointer tracking stable and never produces layout shifts.
        if (active.classList.contains("sig-hero-art")) {
          active.style.setProperty("--art-rx", `${(50 - py) * .055}deg`);
          active.style.setProperty("--art-ry", `${(px - 50) * .055}deg`);
          active.dataset.reflecting = "true";
        }
      });
    };

    const leave = (event: PointerEvent) => {
      if (!active) return;
      if (!(event.relatedTarget instanceof Node) || !active.contains(event.relatedTarget)) reset();
    };

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", leave, { passive: true });
    window.addEventListener("blur", reset);
    motion.addEventListener("change", reset);
    return () => {
      reset();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", leave);
      window.removeEventListener("blur", reset);
      motion.removeEventListener("change", reset);
    };
  }, []);

  return null;
}
