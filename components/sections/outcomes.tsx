import { Section, SectionHead } from "@/components/site/section";
import { OutcomesToggle } from "./outcomes-toggle";

export function Outcomes() {
  return (
    <Section id="outcomes" className="bg-muted/50 dark:bg-muted/30">
      <SectionHead
        index="02"
        label="After Solubrix"
        title="Same team. Same building. A completely different week."
        intro="Flip the switch to see what changes when the work lives in one system and the routine steps run themselves."
      />
      <div data-reveal className="mt-14 md:mt-20 md:pl-[25%]">
        <OutcomesToggle />
      </div>
    </Section>
  );
}
