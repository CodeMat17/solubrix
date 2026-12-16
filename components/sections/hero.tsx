import Image from "next/image";
import Magnet from "@/components/react-bits/Magnet";
import { ButtonLink, Arrow } from "@/components/site/button-link";
import { hero } from "@/content/home";
import { site } from "@/content/site";
import { SplitWords } from "@/components/motion/split-words";
import { HeroVisual } from "./hero-visual";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-10 pb-24 sm:pt-16 md:pb-36">
      <div aria-hidden className="brick-grid absolute inset-x-0 top-0 -z-10 h-[78%]" />

      <div className="container-site">
        <div className="grid gap-10 md:grid-cols-12 md:items-center md:gap-x-8">
          <div className="md:col-span-7">
            <p className="text-eyebrow flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-[var(--accent)]" aria-hidden />
              {hero.eyebrow}
            </p>

            <h1 className="text-display mt-6 max-w-[17ch]">
              <SplitWords text={hero.title} />
            </h1>
          </div>

          {/*
            Stock photo: Unsplash (free licence), photographer Ninthgrid, Lagos.
            Beside the headline from tablet up; on phones it follows the buttons, so the
            headline and the call to action come first.
          */}
          <div className="order-last md:order-none md:col-span-5">
            <div className="relative aspect-4/3 overflow-hidden rounded-2xl border bg-muted md:aspect-4/5 lg:aspect-5/4">
              <Image
                src={hero.image.src}
                alt={hero.image.alt}
                fill
                loading="eager"
                sizes="(min-width: 1280px) 500px, (min-width: 768px) 40vw, 100vw"
                className="object-cover object-[55%_center]"
              />
            </div>
          </div>

          <div className="grid gap-10 md:col-span-12 md:grid-cols-12 md:items-end">
            <p className="text-lead prose-measure text-muted-foreground md:col-span-6">{hero.sub}</p>
            <div className="md:col-span-6 md:justify-self-end">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Magnet padding={40} magnetStrength={5} wrapperClassName="w-full sm:w-auto">
                  <ButtonLink href="/contact" size="lg" className="w-full sm:w-auto">
                    Get a quote <Arrow />
                  </ButtonLink>
                </Magnet>
                <ButtonLink href="/pricing" variant="ghost" size="lg">
                  See pricing
                </ButtonLink>
              </div>
              {site.trustLine && <p className="mt-4 text-sm font-semibold text-muted-foreground">{site.trustLine}</p>}
            </div>
          </div>
        </div>

        <div className="mt-16 md:mt-24">
          <HeroVisual />
        </div>

        <dl
          data-reveal
          className="mt-20 grid grid-cols-2 border-t md:mt-28 md:grid-cols-4"
          aria-label="Facts about Solubrix"
        >
          {site.facts.map((f) => (
            <div
              key={f.label}
              className="border-b py-6 pr-4 even:border-l even:pl-4 md:border-b-0 md:pl-6 md:first:pl-0 md:[&:not(:first-child)]:border-l"
            >
              <dt className="text-meta">{f.label}</dt>
              <dd className="mt-2 text-3xl font-black tracking-tight">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
