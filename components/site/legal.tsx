import { PageHero } from "./page-hero";

export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: { h: string; p: string[] }[];
}) {
  return (
    <>
      <PageHero eyebrow={`Last updated ${updated}`} title={title} />
      <section className="border-t pb-24">
        <div className="container-site grid gap-10 pt-14 md:grid-cols-12">
          <nav aria-label="On this page" className="hidden md:col-span-3 md:block">
            <ol className="sticky top-28 space-y-2 text-sm font-bold text-muted-foreground">
              {sections.map((s, i) => (
                <li key={s.h}>
                  <a href={`#s${i}`} className="hover:text-foreground">
                    {s.h}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="prose-measure md:col-span-8 md:col-start-5">
            {sections.map((s, i) => (
              <div key={s.h} id={`s${i}`} className="scroll-mt-28 border-b py-8 first:pt-0">
                <h2 className="text-h3">{s.h}</h2>
                {s.p.map((p, j) => (
                  <p key={j} className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
