import { cn } from "@/lib/utils";

/** Shared chrome for the product screens: sidebar, top bar, content. Design size 1100×688. */
export function AppShell({
  org,
  orgSub,
  mark,
  nav,
  active,
  user,
  children,
}: {
  org: string;
  orgSub: string;
  mark: string;
  nav: string[];
  active: string;
  user: { name: string; role: string };
  children: React.ReactNode;
}) {
  const initials = user.name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
  return (
    <div className="flex h-full w-full bg-background text-[13px] text-foreground">
      <aside className="flex w-[210px] shrink-0 flex-col border-r bg-card px-4 py-5">
        <div className="flex items-center gap-2.5 px-1">
          <div className="grid size-8 place-items-center rounded-lg bg-ink text-[13px] font-black text-[#f2c14e]">{mark}</div>
          <div className="leading-tight">
            <div className="text-[13px] font-extrabold">{org}</div>
            <div className="text-[11px] text-muted-foreground">{orgSub}</div>
          </div>
        </div>
        <nav className="mt-7 flex flex-col gap-0.5">
          {nav.map((item) => (
            <div
              key={item}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-2.5 py-2 font-semibold text-muted-foreground",
                item === active && "bg-muted text-foreground",
              )}
            >
              <span
                className={cn("size-1.5 rounded-full bg-border-strong", item === active && "bg-[var(--accent-bright)]")}
              />
              {item}
            </div>
          ))}
        </nav>
        <div className="mt-auto flex items-center gap-2 rounded-lg border px-2.5 py-2 text-[11px] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-success" />
          Synced · works offline
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[58px] shrink-0 items-center gap-4 border-b px-6">
          <div className="flex h-9 flex-1 items-center gap-2 rounded-lg border bg-card px-3 text-muted-foreground">
            <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden>
              <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Search anything…
            <span className="ml-auto rounded border px-1.5 text-[10px] font-bold">Ctrl K</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="text-right leading-tight">
              <div className="text-[12px] font-bold">{user.name}</div>
              <div className="text-[11px] text-muted-foreground">{user.role}</div>
            </div>
            <div className="grid size-8 place-items-center rounded-full bg-accent-soft text-[11px] font-extrabold">
              {initials}
            </div>
          </div>
        </header>
        <main className="min-h-0 flex-1 overflow-hidden p-6">{children}</main>
      </div>
    </div>
  );
}

export function Pill({ tone = "muted", children }: { tone?: "muted" | "good" | "warn" | "bad" | "gold"; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-bold whitespace-nowrap",
        tone === "muted" && "bg-muted text-muted-foreground",
        tone === "good" && "bg-success/12 text-success",
        tone === "warn" && "bg-accent-soft text-accent",
        tone === "bad" && "bg-destructive/10 text-destructive dark:text-[#ff8a8e]",
        tone === "gold" && "bg-ink text-[#f2c14e]",
      )}
    >
      {children}
    </span>
  );
}

export function Kpi({ label, value, note, tone }: { label: string; value: string; note: string; tone?: "good" | "bad" }) {
  return (
    <div data-brick className="rounded-xl border bg-card p-4">
      <div className="text-[11px] font-bold tracking-wide text-muted-foreground uppercase">{label}</div>
      <div className="mt-2 text-[26px] leading-none font-black tracking-tight tabular-nums">{value}</div>
      <div
        className={cn(
          "mt-2 text-[11px] font-semibold text-muted-foreground",
          tone === "good" && "text-success",
          tone === "bad" && "text-destructive",
        )}
      >
        {note}
      </div>
    </div>
  );
}
