import { cn } from "@/lib/utils";

type Msg = { from: "them" | "ai"; text: React.ReactNode; time: string };

const thread: Msg[] = [
  { from: "them", text: "Good evening. Do you still have the 2-seater sofa in olive? How much?", time: "11:42 pm" },
  {
    from: "ai",
    text: (
      <>
        Good evening! Yes, the <b>Lagos 2-seater in olive</b> is in stock (3 left).
        <br />
        Price: <b>₦485,000</b>, free delivery within Abuja.
      </>
    ),
    time: "11:42 pm",
  },
  { from: "them", text: "Can it get to Lokogoma by Saturday?", time: "11:43 pm" },
  {
    from: "ai",
    text: (
      <>
        Yes. Saturday deliveries to Lokogoma go out between 10am and 2pm. Shall I reserve one for you?
      </>
    ),
    time: "11:43 pm",
  },
  { from: "them", text: "Yes please", time: "11:44 pm" },
];

export function AiChat() {
  return (
    <div className="flex h-full w-full flex-col bg-[#efeae0] text-[14px] text-[#14231c] dark:bg-[#0a1813] dark:text-[#eef3ee]">
      <div className="flex items-center gap-3 bg-ink px-4 pt-11 pb-3 text-ink-foreground">
        <svg viewBox="0 0 16 16" className="size-4 opacity-80" aria-hidden>
          <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <div className="grid size-9 place-items-center rounded-full bg-[#f2c14e] text-[13px] font-black text-[#0e2a20]">K</div>
        <div className="leading-tight">
          <div className="text-[14px] font-extrabold">Kora Interiors</div>
          <div className="text-[11px] opacity-75">Assistant · replies instantly</div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 overflow-hidden px-3 py-4">
        <div className="mx-auto rounded-full bg-black/5 px-3 py-1 text-[11px] font-bold opacity-70 dark:bg-white/10">Today</div>
        {thread.map((m, i) => (
          <div
            key={i}
            data-chat
            className={cn(
              "max-w-[82%] rounded-2xl px-3.5 py-2.5 leading-snug shadow-[0_1px_0_rgb(0_0_0/0.06)]",
              m.from === "them"
                ? "self-end rounded-br-md bg-[#d9f2c9] dark:bg-[#1f4a37]"
                : "self-start rounded-bl-md bg-white dark:bg-[#163326]",
            )}
          >
            {m.text}
            <div className="mt-1 text-right text-[10px] font-semibold opacity-80">{m.time}</div>
          </div>
        ))}
        <div data-chat className="max-w-[86%] self-start rounded-2xl rounded-bl-md bg-white p-3 dark:bg-[#163326]">
          <div className="text-[13px] leading-snug">
            Done. Reserved until <b>Friday, 12 noon</b>.
          </div>
          <div className="mt-2.5 rounded-xl border border-black/10 p-2.5 dark:border-white/10">
            <div className="text-[11px] font-bold uppercase opacity-80">Payment link</div>
            <div className="mt-0.5 text-[13px] font-extrabold">Pay ₦485,000 securely</div>
          </div>
          <div className="mt-2 text-[11px] font-semibold opacity-80">I&apos;ve also let our sales team know. ✓✓</div>
        </div>
      </div>

      <div className="flex items-center gap-2 px-3 pb-6">
        <div className="flex h-10 flex-1 items-center rounded-full bg-white px-4 text-[13px] opacity-80 dark:bg-[#163326]">Message</div>
        <div className="grid size-10 place-items-center rounded-full bg-ink text-[#f2c14e]">
          <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
            <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}
