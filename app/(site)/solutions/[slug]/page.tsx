import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { CtaBand } from "@/components/sections/cta-band";
import { Faq } from "@/components/sections/faq";
import { Screen } from "@/components/screens/screen";
import { ButtonLink, Arrow } from "@/components/site/button-link";
import { Section, SectionHead } from "@/components/site/section";
import { formatNaira, plans } from "@/content/pricing";
import { site } from "@/content/site";
import { getSolution, solutions } from "@/content/solutions";
import { supportLabel } from "@/lib/terms";
import { whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const ogImage = [
  {
    url: "/opengraph-image.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Solubrix: Solutions, built brick by brick. AI agents, workflow automation, management systems and premium websites.",
  },
];

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) return {};
  return {
    title: s.name,
    description: `${s.headline} ${s.sub}`,
    keywords: s.keywords,
    alternates: { canonical: `/solutions/${s.slug}` },
    // Setting openGraph here replaces the root one, so the site image must be named again.
    openGraph: { title: `${s.name} | Solubrix`, description: s.outcome, url: `/solutions/${s.slug}`, images: ogImage },
    twitter: { card: "summary_large_image", images: ogImage },
  };
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) notFound();
  const plan = plans.find((p) => p.id === s.plan)!;
  const idx = solutions.findIndex((x) => x.slug === s.slug);
  const next = solutions[(idx + 1) % solutions.length];
  const primary = s.screens[0];
  const message = `Hello Solubrix, I'm interested in ${s.name.toLowerCase()}. Can we talk?`;

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.sub,
    areaServed: "NG",
    provider: { "@type": "Organization", name: site.name, url: site.url },
    offers: { "@type": "Offer", price: plan.price, priceCurrency: "NGN", name: plan.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />

      {/* 1. Hero */}
      <section className="relative isolate overflow-hidden pt-14 pb-20 sm:pt-20 md:pb-32">
        <div aria-hidden className="brick-grid absolute inset-x-0 top-0 -z-10 h-[70%]" />
        <div className="container-site">
          <nav aria-label="Breadcrumb" className="text-meta flex items-center gap-2">
            <Link href="/solutions" className="link-underline hover:text-foreground">
              Solutions
            </Link>
            <span aria-hidden>/</span>
            <span className="text-accent">{s.short}</span>
          </nav>
          <h1 className="text-display mt-6 max-w-[19ch]">{s.headline}</h1>
          <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
            <p data-reveal className="text-lead prose-measure text-muted-foreground md:col-span-7">
              {s.sub}
            </p>
            <div data-reveal className="flex flex-col gap-3 sm:flex-row md:col-span-5 md:justify-end">
              <ButtonLink href={`/contact?solution=${s.slug}`} size="lg">
                Get a quote <Arrow />
              </ButtonLink>
              <ButtonLink href={whatsappHref(message)} variant="ghost" size="lg">
                Chat on WhatsApp
              </ButtonLink>
            </div>
          </div>
          <div data-reveal className={cn("mt-16 md:mt-20", primary.device === "phone" && "mx-auto max-w-[300px]")}>
            <Screen screen={primary.key} device={primary.device} eager />
          </div>
        </div>
      </section>

      {/* 2. A day without / with */}
      <Section className="border-t">
        <SectionHead
          index="01"
          label="A day in your organisation"
          title="Same day. Two very different evenings."
        />
        <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2">
          {[
            { label: "A day without Solubrix", moments: s.without, dark: false },
            { label: "A day with Solubrix", moments: s.with, dark: true },
          ].map((col) => (
            <div
              key={col.label}
              data-reveal
              className={cn(
                "rounded-xl p-7 sm:p-10",
                col.dark ? "bg-ink text-ink-foreground" : "border bg-card",
              )}
            >
              <p className={cn("text-eyebrow", col.dark ? "!text-[#f2c14e]" : "!text-muted-foreground")}>{col.label}</p>
              <ol className="mt-8">
                {col.moments.map((m) => (
                  <li
                    key={m.time}
                    className={cn(
                      "grid grid-cols-[4.5rem_1fr] gap-4 border-t py-5",
                      col.dark ? "border-white/12" : "",
                    )}
                  >
                    <span
                      className={cn(
                        "pt-0.5 text-sm font-black tabular-nums",
                        col.dark ? "text-[#f2c14e]" : "text-muted-foreground",
                      )}
                    >
                      {m.time}
                    </span>
                    <span className={cn("text-lg leading-snug", col.dark ? "font-bold" : "text-muted-foreground")}>
                      {m.text}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </Section>

      {/* 3. Screens */}
      {s.screens.length > 1 && (
        <Section className="border-t bg-muted/50 dark:bg-muted/30">
          <SectionHead index="02" label="What you'll use" title="Real screens. Plain words. No training manual." />
          <div className="mt-14 space-y-20 md:mt-20 md:space-y-28">
            {s.screens.map((sc, i) => (
              <figure key={sc.key + i} data-reveal className="grid items-center gap-8 md:grid-cols-12">
                <div
                  className={cn(
                    sc.device === "phone" ? "mx-auto w-full max-w-[280px] md:col-span-4" : "md:col-span-8",
                    i % 2 === 1 && "md:order-2",
                  )}
                >
                  <Screen screen={sc.key} device={sc.device} />
                </div>
                <figcaption className={cn(sc.device === "phone" ? "md:col-span-8 md:px-10" : "md:col-span-4")}>
                  <span className="text-meta">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-h3 mt-3 max-w-[22ch]">{sc.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      {/* 4. Outcomes + 5. Recommended plan */}
      <Section className="border-t">
        <div className="grid gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <SectionHead index="03" label="What changes" title="What you get, in results." align="stack" />
            <ul className="mt-10 border-t">
              {s.outcomes.map((o) => (
                <li key={o} data-reveal className="flex items-start gap-4 border-b py-5 text-lg font-bold sm:text-xl">
                  <Check className="mt-1 size-5 shrink-0 text-accent" strokeWidth={2.8} />
                  {o}
                </li>
              ))}
            </ul>
          </div>
          <aside data-reveal className="md:col-span-4 md:col-start-9">
            <div className="rounded-xl bg-primary p-8 text-primary-foreground md:sticky md:top-28">
              <p className="text-xs font-black tracking-[0.12em] uppercase opacity-75">Recommended plan</p>
              <p className="mt-3 text-2xl font-black">{plan.name}</p>
              <p className="mt-1 opacity-80">{plan.promise}</p>
              <p className="mt-6 text-5xl font-black tracking-[-0.04em] tabular-nums">{formatNaira(plan.price)}</p>
              <p className="mt-1 text-sm font-semibold opacity-75">One-off build · {supportLabel(plan.support)}</p>
              <ul className="mt-6 space-y-2 border-t border-current/15 pt-6">
                {plan.includes.map((i) => (
                  <li key={i} className="flex gap-2.5 text-sm font-semibold">
                    <Check className="mt-0.5 size-4 shrink-0" strokeWidth={2.8} /> {i}
                  </li>
                ))}
              </ul>
              <ButtonLink
                href={`/contact?plan=${plan.id}&solution=${s.slug}`}
                variant="ink"
                size="lg"
                className="mt-8 w-full dark:bg-[#0e2a20] dark:text-[#f7f3e8] dark:hover:bg-[#163326]"
              >
                Start with {plan.name} <Arrow />
              </ButtonLink>
              <Link href="/pricing" className="mt-4 block text-center text-sm font-bold underline-offset-4 opacity-80 hover:underline">
                Compare all plans
              </Link>
            </div>
          </aside>
        </div>
      </Section>

      {/* 6. FAQ */}
      <Faq items={s.faqs} index="04" title={`${s.short}: your questions, answered.`} />

      {/* Next solution */}
      <section className="border-t">
        <Link href={`/solutions/${next.slug}`} className="group block">
          <div className="container-site flex items-center justify-between gap-6 py-12 md:py-16">
            <div>
              <p className="text-meta">Next solution</p>
              <p className="text-h2 mt-2 transition-colors group-hover:text-accent">{next.name}</p>
            </div>
            <span aria-hidden className="text-4xl font-black transition-transform duration-500 group-hover:translate-x-2">
              →
            </span>
          </div>
        </Link>
      </section>

      <CtaBand message={message} />
    </>
  );
}
