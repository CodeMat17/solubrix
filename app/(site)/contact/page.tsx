import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/layout/whatsapp-fab";
import { QuoteForm } from "@/components/sections/quote-form";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { isPlaceholder, site } from "@/content/site";
import { whatsappHref } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Get a quote",
  description: "Tell us what's slowing your organisation down. We reply within one working day with a clear plan and a fixed price in Naira.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { contact } = site;
  const direct = [
    {
      Icon: WhatsAppIcon,
      label: "WhatsApp",
      value: isPlaceholder(contact.whatsapp) ? contact.whatsapp : "Chat with us now",
      href: isPlaceholder(contact.whatsapp) ? null : whatsappHref("Hello Solubrix, I'd like a quote."),
    },
    {
      Icon: Phone,
      label: "Phone",
      value: isPlaceholder(contact.phone) ? "[PHONE_NUMBER]" : contact.phone,
      href: isPlaceholder(contact.phone) ? null : `tel:${contact.phone.replace(/\s/g, "")}`,
    },
    {
      Icon: Mail,
      label: "Email",
      value: isPlaceholder(contact.email) ? "[EMAIL]" : contact.email,
      href: isPlaceholder(contact.email) ? null : `mailto:${contact.email}`,
    },
    { Icon: MapPin, label: "Office", value: isPlaceholder(contact.address) ? "Abuja, Nigeria" : contact.address, href: null },
    { Icon: Clock, label: "Hours", value: contact.hours, href: null },
  ].filter((d) => !isPlaceholder(d.value));

  return (
    <>
      <PageHero
        eyebrow="Get a quote"
        title="Tell us what's slowing you down."
        lead="Five minutes here saves weeks later. We'll reply within one working day with questions, a plan and a fixed price."
      />
      <Section className="pt-0 md:pt-0">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <QuoteForm />
          </div>
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-eyebrow">Prefer to talk?</p>
              <ul className="mt-6 border-t">
                {direct.map(({ Icon, label, value, href }) => {
                  const body = (
                    <>
                      <span className="grid size-11 shrink-0 place-items-center rounded-full border">
                        <Icon className="size-[18px]" />
                      </span>
                      <span>
                        <span className="text-meta block">{label}</span>
                        <span className="mt-1 block font-extrabold">{value}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={label} className="border-b">
                      {href ? (
                        <a
                          href={href}
                          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="flex items-center gap-4 py-5 transition-colors hover:text-accent"
                        >
                          {body}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 py-5">{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
              <div className="mt-8 rounded-xl bg-ink p-7 text-ink-foreground">
                <p className="font-black">What happens next</p>
                <ol className="mt-4 space-y-3 text-sm text-ink-foreground/80">
                  <li>
                    <b className="text-[#f2c14e]">1.</b> We read your message and reply within one working day.
                  </li>
                  <li>
                    <b className="text-[#f2c14e]">2.</b> A short call or visit to understand how you work.
                  </li>
                  <li>
                    <b className="text-[#f2c14e]">3.</b> A written plan with a fixed price in Naira.
                  </li>
                </ol>
              </div>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
