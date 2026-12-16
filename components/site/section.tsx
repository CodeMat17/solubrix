import { cn } from "@/lib/utils";

export function Section({
  id,
  className,
  children,
  bleed,
  ...rest
}: React.HTMLAttributes<HTMLElement> & { bleed?: boolean }) {
  return (
    <section id={id} className={cn("relative py-20 md:py-32", className)} {...rest}>
      {bleed ? children : <div className="container-site">{children}</div>}
    </section>
  );
}

/**
 * Editorial section head: index + label in a narrow column, the statement in a wide one.
 * Collapses to a stack on mobile.
 */
export function SectionHead({
  index,
  label,
  title,
  intro,
  className,
  align = "split",
}: {
  index?: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
  align?: "split" | "stack";
}) {
  return (
    <div
      className={cn(
        "grid gap-5",
        align === "split" && "md:grid-cols-12 md:gap-8",
        className,
      )}
    >
      <div data-reveal className={cn("flex items-center gap-3", align === "split" && "md:col-span-3 md:items-start md:pt-3")}>
        {index && <span className="text-meta">{index}</span>}
        {index && <span className="h-px w-8 bg-border-strong" aria-hidden />}
        <span className="text-eyebrow">{label}</span>
      </div>
      <div className={cn(align === "split" && "md:col-span-9")}>
        <h2 data-reveal className="text-h2 max-w-[22ch]">
          {title}
        </h2>
        {intro && (
          <p data-reveal className="text-lead mt-5 max-w-[56ch] text-muted-foreground">
            {intro}
          </p>
        )}
      </div>
    </div>
  );
}
