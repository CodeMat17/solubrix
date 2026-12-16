import { Check } from "lucide-react";
import { ButtonLink, Arrow } from "@/components/site/button-link";
import { formatNaira, mobilePlanOrder, plans } from "@/content/pricing";
import { supportLabel } from "@/lib/terms";
import { cn } from "@/lib/utils";

/**
 * The three plans. Run Smarter is dominant at every breakpoint:
 * first on mobile, centre and lifted on desktop, the only filled button.
 */
export function PlanCards({ headingLevel = 3 }: { headingLevel?: 2 | 3 } = {}) {
  const PlanHeading = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul className="grid gap-4 lg:grid-cols-3 lg:items-stretch lg:gap-0">
      {plans.map((plan) => {
        const featured = !!plan.featured;
        const mobileOrder = mobilePlanOrder.indexOf(plan.id);
        return (
          <li
            key={plan.id}
            data-reveal
            style={{ order: mobileOrder }}
            className={cn(
              "lg:!order-none",
              featured ? "relative z-10 lg:-my-6" : "lg:first:-mr-px lg:last:-ml-px",
            )}
          >
            <article
              className={cn(
                "flex h-full flex-col p-7 sm:p-9 lg:transition-transform lg:duration-500 lg:ease-out-brick lg:hover:scale-[1.02]",
                featured
                  ? "rounded-[1.75rem] bg-primary text-primary-foreground shadow-[0_40px_80px_-40px_rgb(14_42_32/0.75)] lg:py-12"
                  : "rounded-[1.75rem] border bg-card lg:rounded-none lg:first:rounded-l-[1.75rem] lg:last:rounded-r-[1.75rem]",
              )}
              aria-label={`${plan.name} plan`}
            >
              <div className="flex items-center justify-between gap-3">
                <PlanHeading className="text-xl font-black tracking-tight">{plan.name}</PlanHeading>
                {featured && (
                  <span className="rounded-full bg-[#f2c14e] px-3 py-1 text-xs font-black tracking-wide text-[#0e2a20] uppercase dark:bg-[#0e2a20] dark:text-[#f2c14e]">
                    Recommended
                  </span>
                )}
              </div>
              <p className={cn("mt-2 min-h-[3em] leading-snug", featured ? "opacity-85" : "text-muted-foreground")}>
                {plan.promise}
              </p>

              <div className="mt-8 flex items-baseline gap-2">
                {plan.regularPrice && (
                  <s className="text-lg font-bold opacity-80">{formatNaira(plan.regularPrice)}</s>
                )}
                <span className="text-[clamp(2.5rem,2rem+1.5vw,3.25rem)] leading-none font-black tracking-[-0.04em] tabular-nums">
                  {formatNaira(plan.price)}
                </span>
              </div>
              <p className={cn("mt-2 text-sm font-semibold", featured ? "opacity-75" : "text-muted-foreground")}>
                One-off build · {supportLabel(plan.support)}
              </p>

              <ul className={cn("mt-8 space-y-3 border-t pt-8", featured ? "border-current/15" : "")}>
                {plan.includes.map((item) => (
                  <li key={item} className="flex gap-3 leading-snug">
                    <Check
                      className={cn("mt-0.5 size-[18px] shrink-0", featured ? "text-[#f2c14e] dark:text-[#0e2a20]" : "text-accent")}
                      strokeWidth={2.6}
                    />
                    <span className="font-semibold">{item}</span>
                  </li>
                ))}
              </ul>

              <p className={cn("mt-8 text-sm leading-relaxed", featured ? "opacity-75" : "text-muted-foreground")}>
                Best for: {plan.bestFor}
              </p>

              <div className="mt-auto pt-8">
                <ButtonLink
                  href={`/contact?plan=${plan.id}`}
                  variant={featured ? "ink" : "ghost"}
                  size="lg"
                  className={cn("w-full", featured && "dark:bg-[#0e2a20] dark:text-[#f7f3e8] dark:hover:bg-[#163326]")}
                >
                  {featured ? (
                    <>
                      Start with {plan.name} <Arrow />
                    </>
                  ) : (
                    <>Choose {plan.name}</>
                  )}
                </ButtonLink>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
