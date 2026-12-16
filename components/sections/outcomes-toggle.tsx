"use client";

import { useState } from "react";
import { outcomes } from "@/content/home";
import { cn } from "@/lib/utils";

/** Before / With Solubrix comparison. Motion is plain CSS (pill slide + text rise), no animation library. */
export function OutcomesToggle() {
  const [after, setAfter] = useState(true);
  // No entrance animation on first render; only when the visitor switches.
  const [touched, setTouched] = useState(false);

  const choose = (v: boolean) => {
    setTouched(true);
    setAfter(v);
  };

  return (
    <div>
      <div
        role="radiogroup"
        aria-label="Compare before and after Solubrix"
        className="relative inline-grid grid-cols-2 rounded-full border bg-card p-1"
      >
        <span
          aria-hidden
          className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-primary transition-transform duration-500 ease-out-brick"
          style={{ transform: after ? "translateX(100%)" : "translateX(0)" }}
        />
        {[
          { v: false, label: "Before" },
          { v: true, label: "With Solubrix" },
        ].map((o) => (
          <button
            key={o.label}
            type="button"
            role="radio"
            aria-checked={after === o.v}
            onClick={() => choose(o.v)}
            className={cn(
              "relative z-10 h-11 rounded-full px-5 text-sm font-extrabold transition-colors duration-300",
              after === o.v ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>

      <ul className="mt-10 border-t" aria-live="polite">
        {outcomes.map((o, i) => (
          <li key={o.after} className="grid grid-cols-[2.5rem_1fr] items-baseline gap-4 border-b py-7 md:grid-cols-[4rem_1fr_9rem] md:py-9">
            <span className="text-meta">{String(i + 1).padStart(2, "0")}</span>
            <div className="relative min-h-[2.6em] overflow-hidden">
              <p
                key={after ? "after" : "before"}
                className={cn(
                  "text-[clamp(1.375rem,1.1rem+1.3vw,2.25rem)] leading-tight tracking-tight",
                  touched && "outcome-swap",
                  after ? "font-black" : "font-semibold text-muted-foreground line-through decoration-destructive/50 decoration-2",
                )}
                style={{ "--dy": after ? "18px" : "-18px" } as React.CSSProperties}
              >
                {after ? o.after : o.before}
              </p>
            </div>
            <span
              className={cn(
                "col-start-2 text-sm font-extrabold tracking-[0.12em] uppercase transition-colors duration-500 md:col-start-3 md:text-right",
                after ? "text-accent" : "text-muted-foreground",
              )}
            >
              {after ? o.metric : "—"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
