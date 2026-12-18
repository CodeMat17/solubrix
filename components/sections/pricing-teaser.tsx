import Link from "next/link";
import { Section, SectionHead } from "@/components/site/section";
import { PlanCards } from "./plan-cards";

export function PricingTeaser() {
  return (
    <Section id="pricing" className="border-t">
      <SectionHead
        index="05"
        label="Pricing"
        title="Clear prices in Naira. Agreed before we lay the first brick."
        intro="Three ways to start. For most organisations, Run Smarter is the right first step: the system that runs your day, with a premium website in front of it."
      />
      <div className="mt-14 md:mt-24">
        <PlanCards />
      </div>
      <p data-reveal className="mt-12 text-center text-muted-foreground">
        Need something bigger, or several systems together?{" "}
        <Link href="/pricing" className="link-underline font-extrabold text-foreground">
          Compare plans in detail
        </Link>{" "}
        or{" "}
        <Link href="/contact" className="link-underline font-extrabold text-foreground">
          ask for a custom quote
        </Link>
        .
      </p>
    </Section>
  );
}
