import { CtaBand } from "@/components/sections/cta-band";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Manifesto } from "@/components/sections/manifesto";
import { Outcomes } from "@/components/sections/outcomes";
import { PricingTeaser } from "@/components/sections/pricing-teaser";
import { Problems } from "@/components/sections/problems";
import { ProcessSection } from "@/components/sections/process-section";
import { Proof } from "@/components/sections/proof";
import { SolutionsGrid } from "@/components/sections/solutions-grid";
import { Testimonials } from "@/components/sections/testimonials";
import { faqs } from "@/content/faqs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problems />
      <Outcomes />
      <SolutionsGrid />
      <Manifesto />
      <ProcessSection />
      <Proof />
      <PricingTeaser />
      <Testimonials />
      <Faq items={faqs} />
      <CtaBand />
    </>
  );
}
