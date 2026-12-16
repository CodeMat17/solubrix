import { AppShell, Kpi, Pill } from "./app-shell";

const week = [
  { d: "Mon", v: 412 },
  { d: "Tue", v: 538 },
  { d: "Wed", v: 471 },
  { d: "Thu", v: 655 },
  { d: "Fri", v: 742 },
  { d: "Sat", v: 389 },
  { d: "Sun", v: 214 },
];

const activity = [
  { who: "Aisha Bello", what: "Invoice INV-2291 paid", where: "Wuse II", amt: "₦184,500", tone: "good" as const, s: "Paid" },
  { who: "Chinedu Okafor", what: "Delivery 0417 dispatched", where: "Gwarinpa", amt: "₦62,000", tone: "muted" as const, s: "In transit" },
  { who: "Funmi Adeyemi", what: "Quote QT-118 approved", where: "Lekki Phase 1", amt: "₦1,240,000", tone: "good" as const, s: "Approved" },
  { who: "Ibrahim Musa", what: "Invoice INV-2287 overdue", where: "Garki Area 11", amt: "₦96,750", tone: "bad" as const, s: "Overdue" },
  { who: "Ngozi Eze", what: "New customer added", where: "Enugu GRA", amt: "—", tone: "muted" as const, s: "New" },
];

export function RecordsDashboard() {
  const max = Math.max(...week.map((w) => w.v));
  return (
    <AppShell
      org="Bluegate Ventures"
      orgSub="Wuse II, Abuja"
      mark="B"
      nav={["Overview", "Sales", "Customers", "Inventory", "Staff", "Reports"]}
      active="Overview"
      user={{ name: "Kemi Adebayo", role: "Managing Director" }}
    >
      <div className="flex items-end justify-between">
        <div>
          <div className="text-[11px] font-bold tracking-wide text-muted-foreground uppercase">Thursday, 10 December</div>
          <div className="mt-1 text-[22px] font-black tracking-tight">Good morning, Kemi</div>
        </div>
        <div className="flex gap-2">
          <Pill>This week</Pill>
          <Pill tone="gold">Live</Pill>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-4 gap-3">
        <Kpi label="Collected today" value="₦2.84m" note="↑ 18% vs last Thursday" tone="good" />
        <Kpi label="Outstanding" value="₦640k" note="4 invoices overdue" tone="bad" />
        <Kpi label="Orders" value="128" note="31 awaiting dispatch" />
        <Kpi label="Avg. reply time" value="42s" note="AI assistant + team" tone="good" />
      </div>

      <div className="mt-3 grid grid-cols-[1.25fr_1fr] gap-3">
        <div data-brick className="rounded-xl border bg-card p-4">
          <div className="flex items-center justify-between">
            <div className="text-[13px] font-extrabold">Collections this week</div>
            <div className="text-[11px] font-semibold text-muted-foreground">₦ thousands</div>
          </div>
          <div className="mt-4 flex h-[170px] items-end gap-3 border-b pb-px">
            {week.map((w) => (
              <div key={w.d} className="flex flex-1 flex-col items-center gap-1.5">
                <div className="text-[10px] font-bold text-muted-foreground tabular-nums">{w.v}</div>
                <div
                  className={
                    w.d === "Fri"
                      ? "w-full rounded-t-md bg-[var(--accent-bright)]"
                      : "w-full rounded-t-md bg-primary/85 dark:bg-[#2f5749]"
                  }
                  style={{ height: `${(w.v / max) * 130}px` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-1.5 flex gap-3">
            {week.map((w) => (
              <div key={w.d} className="flex-1 text-center text-[10px] font-bold text-muted-foreground">
                {w.d}
              </div>
            ))}
          </div>
        </div>

        <div data-brick className="rounded-xl border bg-card">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <div className="text-[13px] font-extrabold">Latest activity</div>
            <div className="text-[11px] font-bold text-accent">View all</div>
          </div>
          <div className="divide-y">
            {activity.map((a) => (
              <div key={a.what} className="flex items-center gap-3 px-4 py-[9px]">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[12px] font-bold">{a.what}</div>
                  <div className="truncate text-[11px] text-muted-foreground">
                    {a.who} · {a.where}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[12px] font-extrabold tabular-nums">{a.amt}</div>
                  <Pill tone={a.tone}>{a.s}</Pill>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
