import { cn } from "@/lib/utils";

/** A client's own branded mobile app (iOS & Android), built by Solubrix. Design size 360×760. */

const steps = [
  { label: "Picked up", time: "9:14am", done: true },
  { label: "At Wuse hub", time: "11:02am", done: true },
  { label: "Out for delivery", time: "1:40pm", done: true },
  { label: "Delivered", time: "ETA 3:30pm", done: false },
];

const orders = [
  { id: "SL-20418", to: "Gwarinpa", amount: "₦4,500", status: "Delivered" },
  { id: "SL-20377", to: "Lekki Phase 1", amount: "₦12,800", status: "Delivered" },
  { id: "SL-20351", to: "Asokoro", amount: "₦3,200", status: "Delivered" },
];

const actions = [
  { label: "Send parcel", icon: "M2.5 5 8 2.5 13.5 5v6L8 13.5 2.5 11V5ZM2.5 5 8 7.5 13.5 5M8 7.5v6" },
  { label: "Top up", icon: "M8 3v10M3 8h10" },
  { label: "Get a quote", icon: "M4 2.5h8v11H4zM6 5.5h4M6 8h4M6 10.5h2" },
];

export function MobileApp() {
  return (
    <div className="flex h-full w-full flex-col bg-background text-[14px] text-foreground">
      <div className="bg-ink px-5 pt-11 pb-16 text-ink-foreground">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="grid size-9 place-items-center rounded-xl bg-[#f2c14e] text-[14px] font-black text-[#0e2a20]">S</div>
            <div className="leading-tight">
              <div className="text-[11px] font-semibold opacity-75">Good afternoon</div>
              <div className="text-[15px] font-extrabold">Amaka</div>
            </div>
          </div>
          <div className="relative grid size-9 place-items-center rounded-full bg-white/10">
            <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
              <path
                d="M8 2.5a3.5 3.5 0 0 0-3.5 3.5v2.4L3.3 10.6h9.4L11.5 8.4V6A3.5 3.5 0 0 0 8 2.5ZM6.6 12.4a1.5 1.5 0 0 0 2.8 0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </svg>
            <span className="absolute top-1.5 right-2 size-2 rounded-full bg-[#f2c14e]" />
          </div>
        </div>
        <div className="mt-5 text-[11px] font-bold tracking-wide uppercase opacity-70">Wallet balance</div>
        <div className="mt-1 text-[28px] leading-none font-black tabular-nums">₦38,250</div>
      </div>

      <div className="-mt-11 flex flex-1 flex-col gap-3 overflow-hidden px-4">
        <div data-brick className="rounded-2xl border bg-card p-4 shadow-[0_12px_30px_-18px_rgb(7_21_16/0.45)]">
          <div className="flex items-center justify-between">
            <div className="text-[12px] font-extrabold">Tracking SL-20452</div>
            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-extrabold text-accent">Live</span>
          </div>
          <div className="mt-1 text-[11px] font-semibold text-muted-foreground">Wuse II → Maitama · Rider: Ibrahim</div>
          <ol className="mt-3.5 flex flex-col gap-2.5">
            {steps.map((s, i) => (
              <li key={s.label} className="flex items-center gap-3">
                <span
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded-full border-2",
                    s.done ? "border-accent bg-accent text-background" : "border-border-strong",
                    i === 2 && "ring-4 ring-accent/20",
                  )}
                >
                  {s.done && (
                    <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden>
                      <path d="m2.5 6.2 2.3 2.3 4.7-4.9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  )}
                </span>
                <span className={cn("flex-1 text-[13px]", s.done ? "font-extrabold" : "font-semibold text-muted-foreground")}>
                  {s.label}
                </span>
                <span className="text-[11px] font-semibold text-muted-foreground tabular-nums">{s.time}</span>
              </li>
            ))}
          </ol>
        </div>

        <div data-brick className="grid grid-cols-3 gap-2">
          {actions.map((a) => (
            <div key={a.label} className="rounded-xl border bg-card px-2 py-3 text-center text-[11px] font-extrabold">
              <div className="mx-auto mb-1.5 grid size-7 place-items-center rounded-lg bg-accent-soft text-accent">
                <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
                  <path d={a.icon} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              {a.label}
            </div>
          ))}
        </div>

        <div data-brick className="rounded-2xl border bg-card">
          <div className="border-b px-4 py-2.5 text-[12px] font-extrabold">Recent deliveries</div>
          {orders.map((o) => (
            <div key={o.id} className="flex items-center justify-between border-b px-4 py-2.5 last:border-b-0">
              <div className="leading-tight">
                <div className="text-[13px] font-extrabold">{o.to}</div>
                <div className="text-[11px] font-semibold text-muted-foreground">{o.id}</div>
              </div>
              <div className="text-right leading-tight">
                <div className="text-[13px] font-extrabold tabular-nums">{o.amount}</div>
                <div className="text-[11px] font-bold text-success">{o.status}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-4 border-t bg-card px-2 pt-2.5 pb-6 text-center text-[10px] font-bold text-muted-foreground">
        {["Home", "Track", "Wallet", "Account"].map((t, i) => (
          <div key={t} className={cn(i === 0 && "text-accent")}>
            <div className={cn("mx-auto mb-1 h-1 w-5 rounded-full", i === 0 ? "bg-accent" : "bg-transparent")} />
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}
