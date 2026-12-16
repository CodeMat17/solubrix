import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { CtaBand } from "@/components/sections/cta-band";
import { Faq } from "@/components/sections/faq";
import { PlanCards } from "@/components/sections/plan-cards";
import { ButtonLink, Arrow } from "@/components/site/button-link";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { campaign } from "@/content/campaign";
import { faqs } from "@/content/faqs";
import { comparison, plans, type PlanId } from "@/content/pricing";
import { isPlaceholder, site } from "@/content/site";
import { fillTerms } from "@/lib/terms";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Fixed prices in Naira: Get Online ₦80,000, Run Smarter ₦180,000, Work 24/7 ₦250,000.",
  alternates: { canonical: "/pricing" },
};

const order: PlanId[] = ["get-online", "run-smarter", "work-247"];

export default function PricingPage() {
  const offersLd = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Solubrix plans",
    itemListElement: plans.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: p.promise,
      price: p.price,
      priceCurrency: "NGN",
      seller: { "@type": "Organization", name: site.name },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offersLd) }} />
      <PageHero
        eyebrow="Pricing"
        title="One price, agreed up front. In Naira."
        lead="No hourly meters, no surprise invoices. Choose where to start, and add more when you're ready."
      >
        {campaign.active && (
          <p
            data-reveal
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-destructive/30 bg-destructive/5 px-4 py-2 text-sm font-extrabold text-destructive dark:text-[#ff8a8e]"
          >
            <span className="size-1.5 rounded-full bg-destructive" aria-hidden />
            {campaign.message}
          </p>
        )}
      </PageHero>

      <Section className="pt-6 md:pt-10">
        <PlanCards headingLevel={2} />
      </Section>

      <Section className="border-t">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 data-reveal className="text-h2 max-w-[18ch]">
            Compare every plan, line by line.
          </h2>
          <p data-reveal className="text-meta md:hidden">
            Swipe the table sideways →
          </p>
        </div>
        <div data-reveal className="mt-12 overflow-hidden rounded-xl border bg-card" data-lenis-prevent-horizontal>
          <Table className="min-w-[640px] text-base">
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="h-auto w-[40%] px-6 py-5 text-meta">What&apos;s included</TableHead>
                {order.map((id) => {
                  const p = plans.find((x) => x.id === id)!;
                  return (
                    <TableHead
                      key={id}
                      className={cn(
                        "h-auto px-4 py-5 text-center text-base font-black text-foreground",
                        p.featured && "bg-primary/[0.06] dark:bg-primary/10",
                      )}
                    >
                      {p.name}
                      {p.featured && <span className="mt-1 block text-xs font-extrabold text-accent uppercase">Recommended</span>}
                    </TableHead>
                  );
                })}
              </TableRow>
            </TableHeader>
            <TableBody>
              {comparison.map((row) => (
                <TableRow key={row.feature} className="hover:bg-muted/40">
                  <TableCell className="px-6 py-4 font-semibold whitespace-normal">{row.feature}</TableCell>
                  {order.map((id) => {
                    const v = row.plans[id];
                    const featured = id === "run-smarter";
                    return (
                      <TableCell
                        key={id}
                        className={cn("px-4 py-4 text-center", featured && "bg-primary/[0.06] dark:bg-primary/10")}
                      >
                        {v === true ? (
                          <Check className="mx-auto size-5 text-accent" strokeWidth={2.8} aria-label="Included" />
                        ) : v === false ? (
                          <Minus className="mx-auto size-4 text-muted-foreground/50" aria-label="Not included" />
                        ) : (
                          <span className="text-sm font-bold">{isPlaceholder(v) ? "Included" : v}</span>
                        )}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-12">
          <div data-reveal className="surface-card p-8 sm:p-10 md:col-span-7">
            <p className="text-eyebrow">Need something bigger?</p>
            <p className="text-h3 mt-4 max-w-[26ch]">
              Several systems, several branches, or a whole agency? We&apos;ll scope it with you and fix the price.
            </p>
            <ButtonLink href="/contact?plan=custom" size="lg" className="mt-8">
              Request a custom quote <Arrow />
            </ButtonLink>
          </div>
          <div data-reveal className="rounded-xl border p-8 sm:p-10 md:col-span-5">
            <p className="text-eyebrow !text-muted-foreground">Good to know</p>
            <ul className="mt-5 space-y-4 text-muted-foreground">
              <li>
                <strong className="text-foreground">Payment:</strong> {fillTerms("[PAYMENT_TERMS]")}.
              </li>
              <li>
                <strong className="text-foreground">Hosting & renewal:</strong> {fillTerms("[HOSTING_RENEWAL_TERMS]")}.
              </li>
              <li>
                <strong className="text-foreground">Ownership:</strong> the code, data and domain are yours.
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <Faq items={faqs} index="—" />
      <CtaBand />
    </>
  );
}
