"use client";

import { useRef } from "react";
import { process } from "@/content/home";
import { useLazyGsap } from "@/components/motion/use-lazy-gsap";

/** Each course of the wall: brick widths as fractions; offset rows like real brickwork. */
const courses = [
  [0.5, 0.5],
  [0.25, 0.5, 0.25],
  [0.5, 0.5],
  [0.25, 0.5, 0.25],
];

/**
 * "How we build": a sticky wall that gains one course of bricks per step
 * as the steps scroll past. Courses stack from the bottom up.
 */
export function Process() {
  const root = useRef<HTMLDivElement>(null);

  useLazyGsap(root, ({ gsap, ScrollTrigger, reduce, q }) => {
      const steps = q("[data-step]");
      const rows = q("[data-course]");

      const timelines = rows.map((course) => {
        const bricks = course.querySelectorAll("[data-b]");
        const tl = gsap.timeline({ paused: true });
        tl.set(course, { opacity: 1 });
        if (reduce) {
          tl.fromTo(bricks, { opacity: 0 }, { opacity: 1, duration: 0.3 });
        } else {
          tl.fromTo(
            bricks,
            { opacity: 0, y: -70, rotate: (j: number) => (j % 2 ? 3 : -3) },
            { opacity: 1, y: 0, rotate: 0, duration: 0.75, ease: "bounce.out", stagger: 0.08 },
          );
        }
        return tl;
      });

      const mm = gsap.matchMedia();
      // Desktop: the wall is sticky, so each step lays its own course.
      mm.add("(min-width: 768px)", () => {
        steps.forEach((step, i) => {
          const tl = timelines[i];
          if (!tl) return;
          ScrollTrigger.create({
            trigger: step,
            start: "top 65%",
            onEnter: () => tl.play(),
            onLeaveBack: () => tl.reverse(),
          });
          ScrollTrigger.create({
            trigger: step,
            start: "top 65%",
            end: "bottom 35%",
            toggleClass: { targets: step, className: "is-active" },
          });
        });
      });
      // Mobile: the wall scrolls past, so build it course by course as it comes into view.
      mm.add("(max-width: 767px)", () => {
        ScrollTrigger.create({
          trigger: q("[data-wall]")[0],
          start: "top 75%",
          once: true,
          onEnter: () => timelines.forEach((tl, i) => gsap.delayedCall(i * 0.45, () => tl.play())),
        });
      });
  });

  return (
    <div ref={root} data-stack className="grid gap-12 md:grid-cols-12 md:gap-8">
      {/* The wall */}
      <div className="md:col-span-5">
        <div className="md:sticky md:top-32">
          <div data-wall className="relative mx-auto aspect-[5/4] w-full max-w-[420px] rounded-xl border bg-card p-6 sm:p-8">
            <div className="flex h-full flex-col-reverse gap-2">
              {courses.map((widths, i) => (
                <div key={i} data-course className="flex h-full gap-2">
                  {widths.map((w, j) => (
                    <div
                      key={j}
                      data-b
                      style={{ flexBasis: `${w * 100}%` }}
                      className={
                        "relative grow rounded-md border " +
                        (i === courses.length - 1
                          ? "border-transparent bg-[var(--accent-bright)]"
                          : "border-border-strong bg-muted dark:bg-[#1c3d30]")
                      }
                    >
                      {j === widths.indexOf(0.5) && (
                        <span className="absolute top-1/2 left-3 -translate-y-1/2 text-[11px] font-extrabold tracking-widest text-muted-foreground uppercase">
                          {i === courses.length - 1 ? (
                            <span className="text-[#0e2a20]">{process[i].title}</span>
                          ) : (
                            process[i].title
                          )}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="absolute -bottom-px left-6 right-6 h-[3px] rounded-full bg-foreground/80 sm:left-8 sm:right-8" aria-hidden />
          </div>
          <p className="text-meta mt-5 text-center">Foundation first. Then one course at a time.</p>
        </div>
      </div>

      {/* The steps */}
      <ol className="md:col-span-6 md:col-start-7">
        {process.map((p, i) => (
          <li
            key={p.title}
            data-step
            className="group border-t py-10 transition-opacity duration-500 first:border-t-0 first:pt-0 md:py-16"
          >
            <div className="flex items-baseline gap-5">
              <span className="text-[clamp(2.5rem,2rem+2vw,4rem)] leading-none font-black tracking-tighter text-accent tabular-nums transition-colors duration-500 md:text-muted-foreground md:group-[.is-active]:text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-meta">{p.detail}</span>
            </div>
            <h3 className="text-h3 mt-5">{p.title}</h3>
            <p className="mt-3 max-w-[46ch] text-lg leading-relaxed text-muted-foreground">{p.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
