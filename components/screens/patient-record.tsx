import { AppShell, Pill } from "./app-shell";

const visits = [
  { date: "08 Dec 2026", by: "Dr. A. Ibrahim", note: "BP review. Amlodipine 5mg continued. Advised low-salt diet.", tag: "Consult" },
  { date: "21 Nov 2026", by: "Lab · K. Danjuma", note: "FBC, lipid profile. LDL slightly raised; flagged to doctor.", tag: "Lab" },
  { date: "02 Oct 2026", by: "Nurse R. Okeke", note: "Vitals taken. BP 148/94. Referred for doctor review.", tag: "Triage" },
];

export function PatientRecord() {
  return (
    <AppShell
      org="Cedar Clinic"
      orgSub="Garki Area 2, Abuja"
      mark="C"
      nav={["Front desk", "Patients", "Appointments", "Lab", "Pharmacy", "Billing & HMO"]}
      active="Patients"
      user={{ name: "Dr. Amina Ibrahim", role: "Medical Officer" }}
    >
      <div className="grid h-full grid-cols-[250px_1fr] gap-4">
        <div className="flex flex-col gap-3">
          <div data-brick className="rounded-xl border bg-card p-4">
            <div className="grid size-12 place-items-center rounded-full bg-accent-soft text-[15px] font-black">TO</div>
            <div className="mt-3 text-[17px] font-black tracking-tight">Tunde Oyelaran</div>
            <div className="text-[12px] text-muted-foreground">Male · 52 yrs · CC-004812</div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <Pill tone="bad">Allergy: Penicillin</Pill>
              <Pill tone="warn">Hypertension</Pill>
              <Pill>HMO · Gold plan</Pill>
            </div>
          </div>
          <div data-brick className="rounded-xl border bg-card p-4">
            <div className="text-[11px] font-bold text-muted-foreground uppercase">Latest vitals</div>
            <div className="mt-3 grid grid-cols-2 gap-y-3">
              {[
                ["BP", "136/88"],
                ["Pulse", "78 bpm"],
                ["Temp", "36.7°C"],
                ["Weight", "84 kg"],
              ].map(([k, v]) => (
                <div key={k}>
                  <div className="text-[11px] text-muted-foreground">{k}</div>
                  <div className="text-[15px] font-extrabold tabular-nums">{v}</div>
                </div>
              ))}
            </div>
          </div>
          <div data-brick className="rounded-xl border bg-card p-4">
            <div className="text-[11px] font-bold text-muted-foreground uppercase">Next appointment</div>
            <div className="mt-1.5 text-[14px] font-extrabold">Tue, 5 Jan · 10:30am</div>
            <div className="text-[11px] text-muted-foreground">Reminder sent on WhatsApp</div>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-3">
          <div data-brick className="rounded-xl border bg-card p-4">
            <div className="flex items-center justify-between">
              <div className="text-[13px] font-extrabold">Current prescriptions</div>
              <Pill tone="good">Dispensed</Pill>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                ["Amlodipine", "5mg · once daily"],
                ["Atorvastatin", "10mg · at night"],
                ["Aspirin", "75mg · once daily"],
              ].map(([d, s]) => (
                <div key={d} className="rounded-lg border bg-background px-3 py-2">
                  <div className="text-[12px] font-extrabold">{d}</div>
                  <div className="text-[11px] text-muted-foreground">{s}</div>
                </div>
              ))}
            </div>
          </div>
          <div data-brick className="flex-1 rounded-xl border bg-card">
            <div className="flex items-center justify-between border-b px-4 py-3">
              <div className="text-[13px] font-extrabold">Visit history</div>
              <div className="text-[11px] font-semibold text-muted-foreground">14 visits since 2021</div>
            </div>
            <div className="divide-y">
              {visits.map((v) => (
                <div key={v.date} className="flex gap-4 px-4 py-3">
                  <div className="w-[92px] shrink-0">
                    <div className="text-[12px] font-extrabold tabular-nums">{v.date}</div>
                    <div className="mt-1">
                      <Pill>{v.tag}</Pill>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[12px] leading-snug">{v.note}</div>
                    <div className="mt-1 text-[11px] text-muted-foreground">Signed · {v.by}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
