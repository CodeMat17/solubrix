import { AppShell, Pill } from "./app-shell";

const staff = [
  { name: "Abubakar Sadiq Umar", id: "SAG/2009/0412", grade: "GL 14", unit: "Planning, Research & Statistics", s: "Active", tone: "good" as const },
  { name: "Blessing Chiamaka Eze", id: "SAG/2014/1187", grade: "GL 10", unit: "Human Resources", s: "Promotion due", tone: "warn" as const },
  { name: "Olumide Adewale", id: "SAG/2011/0833", grade: "GL 12", unit: "Finance & Accounts", s: "Active", tone: "good" as const },
  { name: "Hauwa Ibrahim Bala", id: "SAG/2018/1520", grade: "GL 08", unit: "Registry", s: "On posting", tone: "muted" as const },
  { name: "Emeka Johnson Okafor", id: "SAG/2006/0219", grade: "GL 15", unit: "Procurement", s: "Retires 2027", tone: "muted" as const },
];

const trail = [
  { t: "09:12", who: "Registry", what: "File opened · Ref. HR/PRM/2026/114" },
  { t: "10:40", who: "Director, HR", what: "Minuted: “Please process”" },
  { t: "14:05", who: "Perm. Sec. Office", what: "Approved & signed" },
];

export function StaffRegistry() {
  return (
    <AppShell
      org="Sample Agency"
      orgSub="Staff Registry · Demo"
      mark="M"
      nav={["Overview", "Nominal roll", "File tracking", "Approvals", "Postings", "Audit log"]}
      active="Nominal roll"
      user={{ name: "Mrs. Ngozi Okeke", role: "Head of Registry" }}
    >
      <div className="flex items-end justify-between">
        <div>
          <div className="text-[11px] font-bold tracking-wide text-muted-foreground uppercase">2,418 staff · 31 units</div>
          <div className="mt-1 text-[22px] font-black tracking-tight">Nominal roll</div>
        </div>
        <div className="flex gap-2">
          <Pill>Filter: All grades</Pill>
          <Pill tone="gold">Audit trail on</Pill>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-[1.6fr_1fr] gap-3">
        <div data-brick className="overflow-hidden rounded-xl border bg-card">
          <div className="grid grid-cols-[1.7fr_0.6fr_1.4fr_0.9fr] border-b bg-muted/60 px-4 py-2.5 text-[11px] font-extrabold tracking-wide text-muted-foreground uppercase">
            <div>Officer</div>
            <div>Grade</div>
            <div>Unit</div>
            <div className="text-right">Status</div>
          </div>
          {staff.map((s) => (
            <div key={s.id} className="grid grid-cols-[1.7fr_0.6fr_1.4fr_0.9fr] items-center border-b px-4 py-2.5 last:border-b-0">
              <div className="min-w-0">
                <div className="truncate font-extrabold">{s.name}</div>
                <div className="text-[11px] text-muted-foreground tabular-nums">{s.id}</div>
              </div>
              <div className="font-bold tabular-nums">{s.grade}</div>
              <div className="truncate text-[12px] text-muted-foreground">{s.unit}</div>
              <div className="text-right">
                <Pill tone={s.tone}>{s.s}</Pill>
              </div>
            </div>
          ))}
        </div>

        <div data-brick className="rounded-xl border bg-card p-4">
          <div className="text-[11px] font-bold text-muted-foreground uppercase">File movement · today</div>
          <div className="mt-1 text-[14px] font-extrabold">Promotion: B. C. Eze</div>
          <ol className="mt-4 space-y-4 border-l-2 border-dashed pl-4">
            {trail.map((t, i) => (
              <li key={t.t} className="relative">
                <span
                  className={
                    i === trail.length - 1
                      ? "absolute top-1 -left-[23px] size-3 rounded-full bg-[var(--accent-bright)] ring-4 ring-card"
                      : "absolute top-1 -left-[23px] size-3 rounded-full bg-primary ring-4 ring-card dark:bg-[#2f5749]"
                  }
                />
                <div className="text-[11px] font-bold text-muted-foreground tabular-nums">{t.t} · {t.who}</div>
                <div className="text-[12px] font-bold">{t.what}</div>
              </li>
            ))}
          </ol>
          <div className="mt-5 rounded-lg bg-muted px-3 py-2 text-[11px] font-semibold text-muted-foreground">
            Time on desk: 4h 53m · 3 hands
          </div>
        </div>
      </div>
    </AppShell>
  );
}
