import { cn } from "@/lib/utils";

export function BrowserFrame({
  url = "solubrix.com",
  className,
  children,
}: {
  url?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[14px] border border-border-strong bg-card shadow-[var(--shadow-soft)]",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b bg-muted/60 px-3.5 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
        </div>
        <div className="mx-auto flex h-6 w-full max-w-64 items-center justify-center gap-1.5 rounded-md border bg-background px-3 text-[11px] font-semibold text-muted-foreground">
          <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden>
            <path d="M3.5 5V3.8a2.5 2.5 0 0 1 5 0V5" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <rect x="2.5" y="5" width="7" height="5.5" rx="1.2" fill="currentColor" />
          </svg>
          {url}
        </div>
        <div className="w-[42px]" aria-hidden />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
