import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { SolutionsGrid } from "@/components/sections/solutions-grid";
import { PageHero } from "@/components/site/page-hero";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "AI agents and assistants, workflow automation and integrations, school, clinic, law firm and government systems, custom software, Android and iPhone apps, and premium websites, built in Abuja for Nigerian organisations.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Pick the problem. We'll build the system around it."
        lead="Eight ways we take work off your team's plate. Each one starts with a conversation about what's hurting, never with a product demo you didn't ask for."
      />
      <SolutionsGrid withHead={false} />
      <CtaBand />
    </>
  );
}
