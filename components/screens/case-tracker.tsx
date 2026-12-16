import { AppShell, Pill } from "./app-shell";

const matters = [
  { suit: "FHC/ABJ/CS/1142/2025", title: "Okoro Holdings v. Zenmark Ltd", court: "Federal High Court, Abuja", next: "Tomorrow · 9:00am", counsel: "B. Adamu", tone: "warn" as const, s: "Hearing" },
  { suit: "CV/2291/2026", title: "Estate of late J. Nnamdi", court: "High Court FCT, Maitama", next: "17 Dec · 10:00am", counsel: "C. Obi", tone: "muted" as const, s: "Adjourned" },
  { suit: "NICN/ABJ/88/2026", title: "Yusuf v. Alpha Logistics", court: "National Industrial Court", next: "08 Jan · 11:30am", counsel: "B. Adamu", tone: "muted" as const, s: "Mention" },
  { suit: "CA/A/412/2025", title: "Ventura Ltd v. Crestline Bank", court: "Court of Appeal, Abuja", next: "Brief due 22 Dec", counsel: "O. Bello SAN", tone: "bad" as const, s: "Filing" },
  { suit: "CV/0718/2026", title: "Ikenna Properties (Lease)", court: "Out of court", next: "Client call 18 Dec", counsel: "C. Obi", tone: "good" as const, s: "Settling" },
];

export function CaseTracker() {
  return (
    <AppShell
      org="Bello & Adamu"
      orgSub="Legal Practitioners"
      mark="B"
      nav={["Diary", "Matters", "Clients", "Documents", "Time & billing", "Reports"]}
      active="Matters"
      user={{ name: "Barr. Bashir Adamu", role: "Partner" }}
    >
      <div className="flex items-end justify-between">
        <div>
          <div className="text-[11px] font-bold tracking-wide text-muted-foreground uppercase">Active matters · 46</div>
          <div className="mt-1 text-[22px] font-black tracking-tight">This week in court</div>
        </div>
        <div className="flex gap-2">
          <Pill tone="bad">1 deadline this week</Pill>
          <Pill tone="gold">Reminders on</Pill>
        </div>
      </div>

      <div data-brick className="mt-5 grid grid-cols-5 gap-2">
        {[
          ["Mon", "14", 2],
          ["Tue", "15", 1],
          ["Wed", "16", 3],
          ["Thu", "17", 2],
          ["Fri", "18", 0],
        ].map(([d, n, c]) => (
          <div
            key={d}
            className={
              d === "Tue"
                ? "rounded-xl border-2 border-[var(--accent-bright)] bg-card p-3"
                : "rounded-xl border bg-card p-3"
            }
          >
            <div className="text-[11px] font-bold text-muted-foreground uppercase">{d}</div>
            <div className="text-[20px] font-black tabular-nums">{n}</div>
            <div className="text-[11px] font-semibold text-muted-foreground">
              {c === 0 ? "No hearings" : `${c} hearing${c === 1 ? "" : "s"}`}
            </div>
          </div>
        ))}
      </div>

      <div data-brick className="mt-3 overflow-hidden rounded-xl border bg-card">
        <div className="grid grid-cols-[2fr_1.4fr_1.1fr_0.8fr] border-b bg-muted/60 px-4 py-2.5 text-[11px] font-extrabold tracking-wide text-muted-foreground uppercase">
          <div>Matter</div>
          <div>Court</div>
          <div>Next step</div>
          <div className="text-right">Status</div>
        </div>
        {matters.map((m) => (
          <div key={m.suit} className="grid grid-cols-[2fr_1.4fr_1.1fr_0.8fr] items-center border-b px-4 py-2.5 last:border-b-0">
            <div className="min-w-0">
              <div className="truncate font-extrabold">{m.title}</div>
              <div className="text-[11px] text-muted-foreground tabular-nums">
                {m.suit} · {m.counsel}
              </div>
            </div>
            <div className="truncate text-[12px] text-muted-foreground">{m.court}</div>
            <div className="text-[12px] font-bold">{m.next}</div>
            <div className="text-right">
              <Pill tone={m.tone}>{m.s}</Pill>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
