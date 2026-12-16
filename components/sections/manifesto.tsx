import { site } from "@/content/site";

/**
 * The name story, read out word by word as you scroll. The words light up in CSS
 * (a scroll-driven animation, see .manifesto in globals.css), so no script is needed.
 */
export function Manifesto() {
  const words = site.story.split(" ");
  const last = Math.max(words.length - 1, 1);
  return (
    <section className="relative border-t py-24 md:py-40">
      <div className="container-site">
        <p data-reveal className="text-eyebrow">Why “Solubrix”</p>
        <h2 className="manifesto mt-8 max-w-[64rem] text-[clamp(1.875rem,1.2rem+3vw,3.75rem)] leading-[1.12] font-black tracking-[-0.03em]">
          {words.map((w, i) => (
            <span key={i}>
              <span className="manifesto-word" style={{ "--p": i / last } as React.CSSProperties}>
                {w}
              </span>
              {i < words.length - 1 ? " " : null}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
