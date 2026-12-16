import { Section, SectionHead } from "@/components/site/section";
import { Process } from "./process";

export function ProcessSection() {
  return (
    <Section id="process" className="border-t">
      <SectionHead
        index="04"
        label="How we build"
        title="Brick by brick, and you watch every one go in."
        intro="No three-month silence followed by a surprise. You see working software every week, and you can steer it."
      />
      <div className="mt-16 md:mt-24">
        <Process />
      </div>
    </Section>
  );
}
