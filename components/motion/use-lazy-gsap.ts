"use client";

import { useEffect, type RefObject } from "react";

type Gsap = typeof import("gsap").gsap;
type ST = typeof import("gsap/ScrollTrigger").ScrollTrigger;

/**
 * Runs a GSAP + ScrollTrigger setup for one section, but only downloads GSAP when the
 * section comes near the viewport. Keeps GSAP out of the page-load JavaScript entirely.
 * The setup runs inside a gsap.context scoped to the section and is reverted on unmount.
 */
export function useLazyGsap(
  root: RefObject<HTMLElement | null>,
  setup: (tools: { gsap: Gsap; ScrollTrigger: ST; reduce: boolean; q: (sel: string) => HTMLElement[] }) => void,
) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let revert: (() => void) | undefined;
    let cancelled = false;

    const io = new IntersectionObserver(
      async ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const q = gsap.utils.selector(el) as (sel: string) => HTMLElement[];
        const ctx = gsap.context(() => setup({ gsap, ScrollTrigger, reduce, q }), el);
        revert = () => ctx.revert();
        ScrollTrigger.refresh();
      },
      { rootMargin: "50% 0px" },
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      revert?.();
    };
    // The setup is defined once per component; re-running it on every render is not wanted.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [root]);
}
