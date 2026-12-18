import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/sections/cta-band";
import { NameBricks } from "@/components/sections/name-bricks";
import { PageHero } from "@/components/site/page-hero";
import { Section, SectionHead } from "@/components/site/section";
import { principles, process } from "@/content/home";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Solubrix = Solutions + Bricks. An Abuja software studio building AI agents, workflow automation, management systems and mobile apps, with premium websites on top, brick by brick.",
  alternates: { canonical: "/about" },
};

const values = [
  { title: "Clarity", body: "Plain words, fixed prices, weekly demos. You always know where your project stands." },
  { title: "Craft", body: "Fast, careful, beautiful software. The details your staff feel every day are the ones we sweat." },
  { title: "Ownership", body: "Your code, your data, your domain. We earn the next project; we don't trap you into it." },
  { title: "Support", body: "We train your people on site and stay on call. A system is only finished when it's being used." },
];

export default function AboutPage() {
  const { founder } = site;
  return (
    <>
      <PageHero
        eyebrow="About Solubrix"
        title="Solutions should be built, not bolted on."
        lead="We're a software studio in Abuja. We build the AI agents, workflow automation, management systems and mobile apps that let Nigerian organisations stop running on paper, phone calls and guesswork, and the premium websites that sit in front of them."
      />

      <Section className="border-t">
        <SectionHead index="01" label="The name" title="Two ideas, one word." />
        <div className="mt-10 md:mt-16">
          <NameBricks />
        </div>
        <p data-reveal className="text-lead prose-measure mx-auto mt-10 text-center text-muted-foreground">
          {site.story}
        </p>
      </Section>

      <Section className="border-t bg-muted/50 dark:bg-muted/30">
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-8">
          <div data-reveal className="md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border bg-ink">
              {founder.photo ? (
                <Image
                  src={founder.photo}
                  alt={`${founder.name}, ${founder.role}`}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center">
                  <div aria-hidden className="brick-grid absolute inset-0 opacity-50 [--border:rgb(247_243_232/0.1)]" />
                  <span className="relative text-[clamp(5rem,12vw,9rem)] font-black tracking-tighter text-[#f2c14e]">MC</span>
                </div>
              )}
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p data-reveal className="text-eyebrow">The founder</p>
            <h2 data-reveal className="text-h2 mt-5">{founder.name}</h2>
            <p data-reveal className="mt-2 font-bold text-muted-foreground">{founder.role}</p>
            <p data-reveal className="text-lead mt-8 text-muted-foreground">
              {founder.bio} Solubrix is the studio that grew out of that work: the same care for records, security
              and audit trails that government work demands, brought to schools, clinics, chambers and growing
              businesses.
            </p>
          </div>
        </div>
      </Section>

      <Section className="border-t">
        <SectionHead index="02" label="What we value" title="Four bricks we don't compromise on." />
        <ul className="mt-14 grid border-t border-l sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {values.map((v, i) => (
            <li key={v.title} data-reveal className="border-r border-b p-7 sm:p-9">
              <span className="text-meta">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-h3 mt-10">{v.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{v.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="border-t">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <SectionHead index="03" label="How we work" title="Built for how Nigeria actually works." align="stack" />
          </div>
          <div className="md:col-span-7">
            <ul className="border-t">
              {principles.map((p) => (
                <li key={p.title} data-reveal className="grid gap-2 border-b py-6 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <span className="text-lg font-black">{p.title}</span>
                  <span className="text-lg leading-relaxed text-muted-foreground">{p.body}</span>
                </li>
              ))}
              {process.map((p, i) => (
                <li key={p.title} data-reveal className="grid gap-2 border-b py-6 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <span className="text-lg font-black">
                    <span className="mr-2 text-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    {p.title}
                  </span>
                  <span className="text-lg leading-relaxed text-muted-foreground">{p.body}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
