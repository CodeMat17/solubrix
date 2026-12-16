import { problems } from "@/content/home";
import { Section, SectionHead } from "@/components/site/section";

const times = ["9:14 am", "11:47 pm", "Day 6 of month-end", "First search result"];

export function Problems() {
  return (
    <Section id="problems" className="border-t">
      <SectionHead
        index="01"
        label="Sound familiar?"
        title="Most organisations don't have a people problem. They have a paper problem."
        intro="Good teams lose hours every day to things a system should do for them. These are the four we hear about most."
      />
      <div className="mt-14 grid border-t border-l md:mt-20 md:grid-cols-2">
        {problems.map((p, i) => (
          <article
            key={p.title}
            data-reveal
            className="group relative flex min-h-[260px] flex-col border-r border-b p-7 transition-colors duration-500 hover:bg-card sm:p-10"
          >
            <div className="flex items-center justify-between">
              <span className="text-meta">{times[i]}</span>
              <span className="rounded-full border px-3 py-1 text-xs font-extrabold text-muted-foreground">{p.tag}</span>
            </div>
            <h3 className="text-h3 mt-auto max-w-[20ch] pt-12">{p.title}</h3>
            <p className="mt-3 max-w-[40ch] text-lg leading-relaxed text-muted-foreground">{p.body}</p>
            <span
              aria-hidden
              className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--accent-bright)] transition-[width] duration-700 ease-out-brick group-hover:w-full"
            />
          </article>
        ))}
      </div>
    </Section>
  );
}
