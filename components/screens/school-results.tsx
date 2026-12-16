import { AppShell, Pill } from "./app-shell";

const rows = [
  { n: "Adaeze Nwosu", ca: 36, ex: 57 },
  { n: "Babatunde Lawal", ca: 34, ex: 52 },
  { n: "Chiamaka Obi", ca: 38, ex: 58 },
  { n: "Daniel Yakubu", ca: 29, ex: 47 },
  { n: "Esther Akpan", ca: 33, ex: 55 },
  { n: "Fatima Sani", ca: 37, ex: 54 },
  { n: "Gideon Okon", ca: 26, ex: 41 },
  { n: "Halima Garba", ca: 35, ex: 56 },
];

function grade(t: number) {
  if (t >= 75) return "A1";
  if (t >= 70) return "B2";
  if (t >= 65) return "B3";
  if (t >= 60) return "C4";
  if (t >= 55) return "C5";
  if (t >= 50) return "C6";
  return "D7";
}

function ordinal(n: number) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export function SchoolResults() {
  const totals = rows.map((r) => r.ca + r.ex);
  const sorted = [...totals].sort((a, b) => b - a);
  return (
    <AppShell
      org="Greenfield Academy"
      orgSub="Gwarinpa, Abuja"
      mark="G"
      nav={["Dashboard", "Students", "Results", "Fees", "Attendance", "Parents"]}
      active="Results"
      user={{ name: "Mrs. Oluchi Eze", role: "Form Teacher, JSS 2B" }}
    >
      <div className="flex items-end justify-between">
        <div>
          <div className="text-[11px] font-bold tracking-wide text-muted-foreground uppercase">
            First Term · 2026/2027
          </div>
          <div className="mt-1 text-[22px] font-black tracking-tight">Mathematics · JSS 2B</div>
        </div>
        <div className="flex items-center gap-2">
          <Pill tone="good">Auto-saved</Pill>
          <div className="rounded-full bg-primary px-3.5 py-1.5 text-[12px] font-extrabold text-primary-foreground">
            Send to principal
          </div>
        </div>
      </div>

      <div data-brick className="mt-5 overflow-hidden rounded-xl border bg-card">
        <div className="grid grid-cols-[2.2fr_repeat(5,1fr)] border-b bg-muted/60 px-4 py-2.5 text-[11px] font-extrabold tracking-wide text-muted-foreground uppercase">
          <div>Student</div>
          <div className="text-center">CA /40</div>
          <div className="text-center">Exam /60</div>
          <div className="text-center">Total</div>
          <div className="text-center">Grade</div>
          <div className="text-center">Position</div>
        </div>
        {rows.map((r, i) => {
          const t = totals[i];
          const pos = sorted.indexOf(t) + 1;
          return (
            <div
              key={r.n}
              className="grid grid-cols-[2.2fr_repeat(5,1fr)] items-center border-b px-4 py-[9px] last:border-b-0"
            >
              <div className="font-bold">{r.n}</div>
              <div className="text-center tabular-nums">{r.ca}</div>
              <div className="text-center tabular-nums">
                {i === 3 ? (
                  <span className="rounded-md border-2 border-[var(--accent-bright)] px-2 py-0.5 font-bold">{r.ex}</span>
                ) : (
                  r.ex
                )}
              </div>
              <div className="text-center font-extrabold tabular-nums">{t}</div>
              <div className="text-center">
                <Pill tone={t >= 70 ? "good" : t >= 55 ? "muted" : "warn"}>{grade(t)}</Pill>
              </div>
              <div className="text-center font-bold tabular-nums">{ordinal(pos)}</div>
            </div>
          );
        })}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-3">
        <div data-brick className="rounded-xl border bg-card p-3.5">
          <div className="text-[11px] font-bold text-muted-foreground uppercase">Class average</div>
          <div className="mt-1 text-[20px] font-black tabular-nums">
            {(totals.reduce((a, b) => a + b, 0) / totals.length).toFixed(1)}
          </div>
        </div>
        <div data-brick className="rounded-xl border bg-card p-3.5">
          <div className="text-[11px] font-bold text-muted-foreground uppercase">Scores entered</div>
          <div className="mt-1 text-[20px] font-black tabular-nums">32 / 32</div>
        </div>
        <div data-brick className="rounded-xl border bg-card p-3.5">
          <div className="text-[11px] font-bold text-muted-foreground uppercase">Report cards</div>
          <div className="mt-1 text-[20px] font-black">Ready to print</div>
        </div>
      </div>
    </AppShell>
  );
}
