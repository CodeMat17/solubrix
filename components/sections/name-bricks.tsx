"use client";

import { useRef } from "react";
import { useLazyGsap } from "@/components/motion/use-lazy-gsap";

const left = "SOLU".split("");
const right = "BRIX".split("");

/** SOLU + BRIX → SOLUBRIX, laid as bricks. Scrubbed by scroll on larger screens, played once on small. */
export function NameBricks() {
  const root = useRef<HTMLDivElement>(null);

  useLazyGsap(root, ({ gsap, reduce, q }) => {
      if (reduce) {
        gsap.set(q("[data-plus], [data-labels]"), { opacity: 0 });
        gsap.set(q("[data-gap]"), { width: 0 });
        gsap.set(q("[data-final]"), { opacity: 1 });
        return;
      }
      const gold = getComputedStyle(document.documentElement).getPropertyValue("--accent-bright").trim() || "#b7861a";
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 70%", end: "top 15%", scrub: 0.6 },
      });
      tl.from(q("[data-letter]"), { y: -60, opacity: 0, rotate: () => gsap.utils.random(-8, 8), stagger: 0.06, ease: "bounce.out", duration: 0.6 })
        .to(q("[data-plus], [data-labels]"), { opacity: 0, duration: 0.3 }, "+=0.2")
        .to(q("[data-gap]"), { width: 0, duration: 0.5, ease: "power3.inOut" }, "<")
        .to(q("[data-brix] [data-letter]"), { backgroundColor: gold, color: "#0e2a20", borderColor: "transparent", duration: 0.3 })
        .to(q("[data-final]"), { opacity: 1, y: 0, duration: 0.3 });
  });

  const tile =
    "grid h-[clamp(3rem,2rem+5vw,6.5rem)] w-[clamp(2.4rem,1.6rem+4vw,5.25rem)] place-items-center rounded-[clamp(6px,1vw,12px)] border border-border-strong bg-card text-[clamp(1.6rem,1rem+3vw,4rem)] font-black";

  return (
    <div ref={root} className="py-10" aria-label="Solu, from solutions, plus Brix, from bricks, makes Solubrix">
      <div className="flex items-end justify-center" aria-hidden>
        <div className="flex flex-col items-center">
          <div className="flex gap-[clamp(3px,0.5vw,8px)]">
            {left.map((l, i) => (
              <span key={i} data-letter className={tile}>
                {l}
              </span>
            ))}
          </div>
          <span data-labels className="text-meta mt-3">from Solutions</span>
        </div>
        <div data-gap className="flex w-[clamp(3rem,8vw,8rem)] shrink-0 justify-center self-center overflow-hidden pb-8">
          <span data-plus className="text-[clamp(1.5rem,1rem+2vw,3rem)] font-black text-muted-foreground">
            +
          </span>
        </div>
        <div className="flex flex-col items-center" data-brix>
          <div className="ml-[clamp(3px,0.5vw,8px)] flex gap-[clamp(3px,0.5vw,8px)]">
            {right.map((l, i) => (
              <span key={i} data-letter className={tile}>
                {l}
              </span>
            ))}
          </div>
          <span data-labels className="text-meta mt-3">from Bricks</span>
        </div>
      </div>
      <p data-final className="text-eyebrow mt-6 translate-y-2 text-center opacity-0">
        Solutions, built brick by brick.
      </p>
    </div>
  );
}
