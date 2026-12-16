import Link from "next/link";
import { isPlaceholder, site } from "@/content/site";
import { solutions } from "@/content/solutions";
import { LogoMark } from "@/components/site/logo";
import { ThemeToggle } from "./theme-toggle";
import { FooterYear } from "./footer-year";

const company = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export function Footer() {
  const { contact } = site;
  const contactLines = [
    !isPlaceholder(contact.email) && { label: contact.email, href: `mailto:${contact.email}` },
    !isPlaceholder(contact.phone) && { label: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
    { label: isPlaceholder(contact.address) ? "Abuja, Nigeria" : contact.address, href: "/contact" },
    { label: contact.hours, href: null },
  ].filter(Boolean) as { label: string; href: string | null }[];
  const socials = site.socials.filter((s) => !isPlaceholder(s.href));

  return (
    <footer className="relative border-t bg-background">
      <div className="container-site py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <LogoMark className="size-10" />
              <span className="text-2xl font-black tracking-[-0.03em]">Solubrix</span>
            </div>
            <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-muted-foreground">
              <span className="font-extrabold text-foreground">Solu</span>tions +{" "}
              <span className="font-extrabold text-foreground">Brix</span>. {site.story.split(". ").slice(1).join(". ")}
            </p>
          </div>

          <nav aria-label="Solutions" className="md:col-span-3">
            <p className="text-meta">Solutions</p>
            <ul className="mt-5 space-y-1">
              {solutions.map((s) => (
                <li key={s.slug}>
                  <Link href={`/solutions/${s.slug}`} className="link-underline inline-flex min-h-9 items-center font-semibold">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="md:col-span-2">
            <p className="text-meta">Company</p>
            <ul className="mt-5 space-y-1">
              {company.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="link-underline inline-flex min-h-9 items-center font-semibold">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <p className="text-meta">Talk to us</p>
            <ul className="mt-5 space-y-1">
              {contactLines.map((c) => (
                <li key={c.label}>
                  {c.href ? (
                    <a href={c.href} className="link-underline inline-flex min-h-9 items-center font-semibold">
                      {c.label}
                    </a>
                  ) : (
                    <span className="inline-flex min-h-9 items-center text-muted-foreground">{c.label}</span>
                  )}
                </li>
              ))}
            </ul>
            {socials.length > 0 && (
              <ul className="mt-4 flex gap-4">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} className="link-underline text-sm font-bold" target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            © <FooterYear /> Solubrix. Built brick by brick in Abuja.
            {site.registration && <> · {site.registration}</>}
          </p>
          <ThemeToggle className="self-start sm:self-auto" />
        </div>
      </div>

      {/* Oversized wordmark, cropped by the page edge */}
      <div aria-hidden className="pointer-events-none overflow-hidden select-none">
        <div className="container-site">
          <div className="translate-y-[18%] text-[clamp(4.5rem,21vw,19rem)] leading-[0.8] font-black tracking-[-0.06em] text-foreground/[0.06] before:content-[attr(data-wordmark)]" data-wordmark="Solubrix">
            {/* Drawn from CSS: decoration only, so it is not read out or checked as body text. */}
          </div>
        </div>
      </div>
    </footer>
  );
}
