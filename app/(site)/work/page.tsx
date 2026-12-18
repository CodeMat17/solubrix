import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { WorkGrid } from "@/components/sections/work-grid";
import { phoneScreens, Screen } from "@/components/screens/screen";
import { ButtonLink, Arrow } from "@/components/site/button-link";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { publishedWork } from "@/content/work";
import type { ScreenKey } from "@/content/solutions";

export const metadata: Metadata = {
  title: "Work",
  description: "Management systems, AI, workflow automation and mobile apps Solubrix has built for schools, clinics, law firms, government and businesses.",
  alternates: { canonical: "/work" },
};

const gallery: { key: ScreenKey; label: string; sector: string }[] = [
  { key: "staff-registry", label: "Staff registry & file tracking", sector: "Government" },
  { key: "school-results", label: "Results & report cards", sector: "Schools" },
  { key: "patient-record", label: "Patient records", sector: "Health" },
  { key: "case-tracker", label: "Court diary & matters", sector: "Legal" },
  { key: "members-ledger", label: "Members, savings & loans", sector: "Cooperatives" },
  { key: "records-dashboard", label: "Workflow automation & live dashboards", sector: "Business" },
  { key: "mobile-app", label: "Customer & field staff mobile apps", sector: "Mobile" },
  { key: "website", label: "Premium business website", sector: "Business" },
];

export default function WorkPage() {
  const hasWork = publishedWork.length > 0;
  return (
    <>
      <PageHero
        eyebrow="Work"
        title={hasWork ? "Systems that run real organisations, every day." : "We publish proof, not promises."}
        lead={
          hasWork
            ? "A selection of projects our clients have approved for publication. Filter by sector."
            : "We only publish case studies with real numbers that the client has signed off, and that takes time. Meanwhile, here are the kinds of systems we build, and an open offer to see them working."
        }
      />
      {hasWork ? (
        <Section className="pt-0 md:pt-0">
          <WorkGrid items={publishedWork} />
        </Section>
      ) : (
        <Section className="pt-0 md:pt-0">
          <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2">
            {gallery.map((g, i) => (
              <li key={g.key} data-reveal className={i % 2 === 1 ? "md:translate-y-20" : undefined}>
                <div className="overflow-hidden rounded-xl border bg-muted p-6 sm:p-10">
                  {phoneScreens.has(g.key) ? (
                    <Screen screen={g.key} device="phone" className="mx-auto w-[46%] max-w-[260px]" />
                  ) : (
                    <Screen screen={g.key} device={g.key === "website" ? "browser" : "laptop"} eager={i === 0} />
                  )}
                </div>
                <p className="text-meta mt-5">{g.sector}</p>
                <p className="text-h3 mt-2">{g.label}</p>
              </li>
            ))}
          </ul>
          <div data-reveal className="mt-32 flex flex-col items-start gap-6 border-t pt-12 md:flex-row md:items-center md:justify-between">
            <p className="text-h3 max-w-[30ch]">Want to see one of these working with your own data in mind?</p>
            <ButtonLink href="/contact?intent=demo" size="lg">
              Book a live demo <Arrow />
            </ButtonLink>
          </div>
        </Section>
      )}
      <CtaBand />
    </>
  );
}
