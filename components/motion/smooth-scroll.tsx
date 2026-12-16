"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";

let lenis: Lenis | null = null;

/**
 * Lenis smooth scrolling for mouse and trackpad users.
 * Lenis is only downloaded on the visitor's first wheel scroll, so it costs nothing at page load.
 * Off for reduced motion and on touch-first devices (native scrolling is better there).
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    let cancelled = false;
    const start = async () => {
      const { default: LenisCtor } = await import("lenis");
      if (cancelled || lenis) return;
      lenis = new LenisCtor({
        duration: 1.1,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        anchors: { offset: -96 },
        autoRaf: true,
      });
    };
    window.addEventListener("wheel", start, { once: true, passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener("wheel", start);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // New page: start at the top.
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
