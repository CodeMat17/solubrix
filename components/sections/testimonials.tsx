import { Section, SectionHead } from "@/components/site/section";
import { testimonials } from "@/content/work";

/** Hidden until at least two real testimonials exist. */
export function Testimonials() {
  if (testimonials.length < 2) return null;
  return (
    <Section id="testimonials" className="border-t">
      <SectionHead index="—" label="In their words" title="What clients say once the paper is gone." />
      <ul className="mt-14 grid gap-6 md:mt-20 md:grid-cols-2">
        {testimonials.map((t) => (
          <li key={t.name} data-reveal className="surface-card p-8 sm:p-10">
            <blockquote className="text-xl leading-relaxed font-semibold">“{t.quote}”</blockquote>
            <p className="mt-6 font-extrabold">{t.name}</p>
            <p className="text-sm text-muted-foreground">
              {t.role}, {t.org}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
