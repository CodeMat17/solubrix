import Link from "next/link";
import { Screen } from "@/components/screens/screen";
import { ButtonLink, Arrow } from "@/components/site/button-link";
import { Section, SectionHead } from "@/components/site/section";
import { publishedWork } from "@/content/work";
import { whatsappHref } from "@/lib/whatsapp";

/**
 * Featured work when client-approved case studies exist.
 * Until then: an honest invitation to see the systems running, live.
 */
export function Proof() {
  if (publishedWork.length > 0) {
    return (
      <Section id="work" className="border-t">
        <SectionHead index="06" label="Selected work" title="Built for real organisations, running every day." />
        <ul className="mt-14 grid gap-6 md:mt-20 md:grid-cols-2">
          {publishedWork.slice(0, 3).map((c) => (
            <li key={c.slug} data-reveal>
              <Link href={`/work/${c.slug}`} className="group block">
                <div className="overflow-hidden rounded-xl border bg-muted p-6 sm:p-10">
                  <div className="transition-transform duration-700 ease-out-brick group-hover:scale-[1.02]">
                    <Screen screen={c.screens[0]} device="laptop" />
                  </div>
                </div>
                <p className="text-meta mt-5">
                  {c.client} · {c.year}
                </p>
                <h3 className="text-h3 mt-2">{c.title}</h3>
                <p className="mt-2 text-muted-foreground">{c.outcome}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    );
  }

  return (
    <Section id="work" className="border-t">
      <div className="grid items-center gap-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <SectionHead
            index="06"
            label="See it working"
            align="stack"
            title="Don't take our word for it. Click through it."
            intro="The screens on this page show the kind of systems we build. Book a 30-minute walkthrough and we will show you working software for your sector, with your questions on the table."
          />
          <div data-reveal className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact?intent=demo" size="lg">
              Book a live demo <Arrow />
            </ButtonLink>
            <ButtonLink
              href={whatsappHref("Hello Solubrix, I'd like to see a live demo.")}
              variant="ghost"
              size="lg"
            >
              Ask on WhatsApp
            </ButtonLink>
          </div>
        </div>
        <div data-reveal className="relative md:col-span-7">
          <div className="rotate-[-1.5deg] transition-transform duration-700 hover:rotate-0">
            <Screen screen="school-results" device="browser" />
          </div>
          <div className="absolute -bottom-10 -left-4 w-[58%] rotate-[2deg] sm:-left-10">
            <Screen screen="case-tracker" device="browser" />
          </div>
        </div>
      </div>
    </Section>
  );
}
