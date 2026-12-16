import { ButtonLink, Arrow } from "@/components/site/button-link";

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden py-32 md:py-48">
      <div aria-hidden className="brick-grid absolute inset-0 -z-10" />
      <div className="container-site">
        <p className="text-eyebrow">404</p>
        <h1 className="text-display mt-6 max-w-[16ch]">This brick hasn&apos;t been laid yet.</h1>
        <p className="text-lead mt-6 max-w-[48ch] text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist, or it has moved.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">
            Back to home <Arrow />
          </ButtonLink>
          <ButtonLink href="/contact" variant="ghost" size="lg">
            Talk to us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
