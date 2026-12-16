"use client";

import { useState } from "react";
import Link from "next/link";
import { Screen } from "@/components/screens/screen";
import type { CaseStudy, Sector } from "@/content/work";
import { sectors } from "@/content/work";
import { cn } from "@/lib/utils";

export function WorkGrid({ items }: { items: CaseStudy[] }) {
  const [filter, setFilter] = useState<Sector | "all">("all");
  const shown = filter === "all" ? items : items.filter((c) => c.sector === filter);
  return (
    <div>
      <div role="tablist" aria-label="Filter by sector" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5">
        {sectors.map((s) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={filter === s.id}
            onClick={() => setFilter(s.id)}
            className={cn(
              "h-11 shrink-0 rounded-full border px-5 text-sm font-extrabold transition-colors",
              filter === s.id ? "border-primary bg-primary text-primary-foreground" : "hover:border-foreground/40",
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
      <ul className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2">
        {shown.map((c) => (
          <li key={c.slug}>
            <Link href={`/work/${c.slug}`} className="group block">
              <div className="overflow-hidden rounded-xl border bg-muted p-6 sm:p-10">
                <div className="transition-transform duration-700 ease-out-brick group-hover:scale-[1.02]">
                  <Screen screen={c.screens[0]} device="laptop" />
                </div>
              </div>
              <p className="text-meta mt-5">
                {c.client} · {c.year}
              </p>
              <h3 className="text-h3 mt-2">{c.title}</h3>
              <p className="mt-2 text-muted-foreground">{c.outcome}</p>
            </Link>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="mt-12 text-muted-foreground">No published projects in this sector yet.</p>}
    </div>
  );
}
