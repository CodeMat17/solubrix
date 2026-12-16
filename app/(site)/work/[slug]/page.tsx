import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/cta-band";
import { Screen } from "@/components/screens/screen";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { caseStudies } from "@/content/work";

// Unpublished entries keep the route valid at build time but always 404.
export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

function getPublished(slug: string) {
  return caseStudies.find((c) => c.slug === slug && c.published);
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getPublished(slug);
  if (!c) return {};
  return { title: c.title, description: c.problem, alternates: { canonical: `/work/${c.slug}` } };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const c = getPublished(slug);
  if (!c) notFound();
  return (
    <>
      <PageHero eyebrow={`${c.client} · ${c.year}`} title={c.title} lead={c.problem} />
      <Section className="border-t">
        <p className="text-eyebrow">The problem</p>
        <p className="text-h3 prose-measure mt-4">{c.problem}</p>
      </Section>
      <Section className="border-t bg-muted/50">
        <p className="text-eyebrow">What we built</p>
        <ul className="mt-6 space-y-2 text-lg font-bold">
          {c.built.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <div className="mt-14 space-y-14">
          {c.screens.map((s) => (
            <div key={s} data-reveal>
              <Screen screen={s} device="laptop" />
            </div>
          ))}
        </div>
      </Section>
      <Section className="border-t">
        <p className="text-eyebrow">The outcome</p>
        <p className="text-h2 mt-4 max-w-[24ch]">{c.outcome}</p>
      </Section>
      <CtaBand />
    </>
  );
}
