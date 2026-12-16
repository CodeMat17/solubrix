import { AppShell, Kpi, Pill } from "./app-shell";

const members = [
  { n: "Ifeanyi Chukwuemeka", no: "M-0143", sav: "₦1,240,000", loan: "₦450,000", s: "On track", tone: "good" as const },
  { n: "Grace Ayodele", no: "M-0098", sav: "₦860,500", loan: "—", s: "No loan", tone: "muted" as const },
  { n: "Musa Abdullahi", no: "M-0211", sav: "₦312,000", loan: "₦600,000", s: "1 month late", tone: "bad" as const },
  { n: "Patience Udoh", no: "M-0057", sav: "₦2,015,000", loan: "₦1,200,000", s: "On track", tone: "good" as const },
  { n: "Segun Olatunji", no: "M-0176", sav: "₦540,000", loan: "₦150,000", s: "Final payment", tone: "warn" as const },
];

export function MembersLedger() {
  return (
    <AppShell
      org="Unity Staff Co-op"
      orgSub="Multipurpose Cooperative"
      mark="U"
      nav={["Overview", "Members", "Contributions", "Loans", "Guarantors", "AGM reports"]}
      active="Members"
      user={{ name: "Mr. Peter Agu", role: "Treasurer" }}
    >
      <div className="grid grid-cols-3 gap-3">
        <Kpi label="Total savings" value="₦48.6m" note="↑ ₦2.1m this month" tone="good" />
        <Kpi label="Loans outstanding" value="₦19.3m" note="96% repaying on time" tone="good" />
        <Kpi label="Members" value="312" note="6 joined this month" />
      </div>
      <div data-brick className="mt-3 overflow-hidden rounded-xl border bg-card">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <div className="text-[13px] font-extrabold">Members</div>
          <div className="text-[11px] font-bold text-accent">Export AGM statement</div>
        </div>
        <div className="grid grid-cols-[1.8fr_0.7fr_1fr_1fr_1fr] border-b bg-muted/60 px-4 py-2.5 text-[11px] font-extrabold tracking-wide text-muted-foreground uppercase">
          <div>Member</div>
          <div>No.</div>
          <div className="text-right">Savings</div>
          <div className="text-right">Loan balance</div>
          <div className="text-right">Status</div>
        </div>
        {members.map((m) => (
          <div key={m.no} className="grid grid-cols-[1.8fr_0.7fr_1fr_1fr_1fr] items-center border-b px-4 py-[11px] last:border-b-0">
            <div className="font-extrabold">{m.n}</div>
            <div className="text-muted-foreground tabular-nums">{m.no}</div>
            <div className="text-right font-bold tabular-nums">{m.sav}</div>
            <div className="text-right font-bold tabular-nums">{m.loan}</div>
            <div className="text-right">
              <Pill tone={m.tone}>{m.s}</Pill>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
