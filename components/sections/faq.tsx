import { Plus } from "lucide-react";
import { Section, SectionHead } from "@/components/site/section";
import { fillTerms } from "@/lib/terms";

export function Faq({
  items,
  index = "07",
  title = "Questions we hear before every project.",
}: {
  items: { q: string; a: string }[];
  index?: string;
  title?: string;
}) {
  const resolved = items.map((f) => ({ q: f.q, a: fillTerms(f.a) }));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: resolved.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <Section id="faq" className="border-t">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <SectionHead index={index} label="FAQ" title={title} align="stack" />
        </div>
        <div data-reveal className="md:col-span-7 md:col-start-6">
          {/* Native <details>: answers are in the HTML for search engines and AI assistants, and work without JavaScript. */}
          <div className="faq-list border-t">
            {resolved.map((f) => (
              <details key={f.q} name="faq" className="faq-item group border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-lg font-extrabold sm:text-xl">
                  <span>{f.q}</span>
                  <Plus aria-hidden className="faq-icon size-5 shrink-0 text-accent transition-transform duration-300" />
                </summary>
                <p className="prose-measure pb-6 text-base leading-relaxed text-muted-foreground sm:text-lg">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
