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
      active = null;
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch" || motion.matches) return;
      const control = event.target instanceof Element
        ? event.target.closest<HTMLElement>(".glass-control")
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
        active.style.setProperty("--glass-x", `${Math.min(100, Math.max(0, 100 * (x - rect.left) / rect.width))}%`);
        active.style.setProperty("--glass-y", `${Math.min(100, Math.max(0, 100 * (y - rect.top) / rect.height))}%`);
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
