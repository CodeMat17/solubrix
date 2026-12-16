import { cn } from "@/lib/utils";

/** Header for inner pages: eyebrow, big statement, optional lead, optional side slot. */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative isolate overflow-hidden pt-14 pb-16 sm:pt-20 md:pb-24", className)}>
      <div aria-hidden className="brick-grid absolute inset-x-0 top-0 -z-10 h-full opacity-70" />
      <div className="container-site">
        <p className="text-eyebrow flex items-center gap-3">
          <span className="inline-block h-px w-8 bg-[var(--accent)]" aria-hidden />
          {eyebrow}
        </p>
        <h1 className="text-display mt-6 max-w-[18ch]">
          {title}
        </h1>
        {lead && (
          <p className="text-lead prose-measure mt-7 text-muted-foreground">
            {lead}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
