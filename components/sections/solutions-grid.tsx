import Link from "next/link";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { phoneScreens, ScreenThumb } from "@/components/screens/screen";
import { Section, SectionHead } from "@/components/site/section";
import { solutions } from "@/content/solutions";
import { cn } from "@/lib/utils";

// Bento rhythm on desktop: [wide, n] [n, n, n] [n, wide] [wide, n]
const spans = ["lg:col-span-2", "", "", "", "", "", "lg:col-span-2", "lg:col-span-2", ""];

const spotlightStyle = {
  "--spotlight-card-surface": "var(--card)",
  "--spotlight-card-border": "var(--border)",
  "--spotlight-card-shadow": "none",
} as React.CSSProperties;

export function SolutionsGrid({ withHead = true }: { withHead?: boolean }) {
  // Without the section heading, the card titles are the next level down from the page h1.
  const CardHeading = withHead ? "h3" : "h2";
  return (
    <Section id="solutions" className={withHead ? undefined : "pt-0 md:pt-0"}>
      {withHead && (
        <SectionHead
          index="03"
          label="What we build"
          title="The AI, automation, systems and mobile apps that run your work. A premium website out front."
          intro="Every solution is built around a result you can see in your first month, not a list of features."
        />
      )}
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
        {solutions.map((s, i) => {
          const wide = spans[i] !== "";
          return (
            <li key={s.slug} data-reveal className={cn(spans[i])}>
              <SpotlightCard
                theme="dark"
                spotlightColor="var(--accent-bright)"
                intensity={0.1}
                borderGlow={0.5}
                spotlightSize={320}
                className="group h-full !rounded-[1.75rem] !p-0"
                style={spotlightStyle}
              >
                <Link
                  href={`/solutions/${s.slug}`}
                  className="relative z-[2] flex h-full min-h-[420px] flex-col overflow-hidden rounded-[1.75rem] focus-visible:outline-offset-[-3px]"
                >
                  <div className="p-7 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="text-meta">{s.sector}</span>
                      <span className="text-meta">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <CardHeading className="text-h3 mt-6">{s.name}</CardHeading>
                    <p className="mt-2 max-w-[38ch] leading-relaxed text-muted-foreground">{s.outcome}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold text-accent">
                      See how
                      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </div>
                  <div
                    className={cn(
                      "mt-auto pl-7 transition-transform duration-700 ease-out-brick group-hover:-translate-y-1.5 sm:pl-8",
                      phoneScreens.has(s.primaryScreen) && "flex justify-center pl-0 sm:pl-0",
                    )}
                  >
                    <ScreenThumb
                      screen={s.primaryScreen}
                      className={cn(
                        "max-h-[230px]",
                        phoneScreens.has(s.primaryScreen) ? "w-[58%] max-w-[230px]" : wide ? "w-full" : "w-[135%]",
                      )}
                    />
                  </div>
                </Link>
              </SpotlightCard>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
