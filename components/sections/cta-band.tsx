import { ButtonLink, Arrow } from "@/components/site/button-link";
import { WhatsAppIcon } from "@/components/layout/whatsapp-fab";
import { whatsappHref } from "@/lib/whatsapp";

export function CtaBand({
  title = "Let's build yours, brick by brick.",
  sub = "Tell us what's slowing you down. We'll reply within one working day with a clear plan and a fixed price in Naira.",
  message = "Hello Solubrix, I'd like to talk about a project.",
}: {
  title?: string;
  sub?: string;
  message?: string;
}) {
  return (
    <section className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink text-ink-foreground dark:ring-1 dark:ring-border">
        <div
          aria-hidden
          className="brick-grid absolute inset-0 -z-10 opacity-60 [--border:rgb(247_243_232/0.09)]"
        />
        <div aria-hidden className="absolute -right-24 -bottom-40 -z-10 size-[28rem] rounded-full bg-[#f2c14e]/10 blur-3xl" />
        <div className="container-site py-20 md:py-28">
          <div className="grid items-end gap-10 md:grid-cols-12">
            <div className="md:col-span-8">
              <p data-reveal className="text-eyebrow !text-[#f2c14e]">Start a project</p>
              <h2 data-reveal className="text-h2 mt-5 max-w-[16ch] !text-[clamp(2.25rem,1.4rem+3.6vw,4.25rem)] !leading-[1.02]">
                {title}
              </h2>
              <p data-reveal className="text-lead mt-6 max-w-[52ch] text-ink-foreground/75">
                {sub}
              </p>
            </div>
            <div data-reveal className="flex flex-col gap-3 sm:flex-row md:col-span-4 md:flex-col md:items-stretch">
              <ButtonLink href="/contact" variant="ink" size="lg">
                Get a quote <Arrow />
              </ButtonLink>
              <ButtonLink href={whatsappHref(message)} variant="ghost-ink" size="lg">
                <WhatsAppIcon /> Chat on WhatsApp
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
