/**
 * Site-wide facts. Every value wrapped in [BRACKETS] is a placeholder
 * that must be replaced before launch (see SOLUBRIX.md §11).
 * Components check `isPlaceholder()` and hide or soften anything not yet real.
 */

export const site = {
  name: "Solubrix",
  tagline: "Solutions, built brick by brick.",
  url: "https://solubrix.com",
  description:
    "Solubrix builds AI agents, workflow automation, integrations, management systems and mobile apps for businesses, schools, clinics, law firms and government in Nigeria, with premium websites to front them.",
  story:
    "Solubrix started with a simple idea: solutions should be built, not bolted on. Brick by brick, we turn the daily chaos of running an organisation into systems that just work.",
  founder: {
    name: "Matthew Chukwu",
    role: "Founder, software & AI engineer",
    bio: "13+ years building systems for government agencies and businesses in Nigeria.",
    photo: null as string | null, // [PHOTO] e.g. "/team/matthew.jpg"
  },
  contact: {
    whatsapp: "2348063856120", // digits only, international format
    phone: "+234 806 385 6120", // display format
    email: "info@solubrix.com",
    address: "[OFFICE_ADDRESS], Abuja",
    hours: "Mon–Fri, 8am–6pm WAT",
  },
  socials: [
    { label: "LinkedIn", href: "[LINKEDIN_URL]" },
    { label: "X", href: "[X_URL]" },
    { label: "Instagram", href: "[INSTAGRAM_URL]" },
  ],
  /** Shown under the hero CTAs only when true. Set to null to hide. */
  trustLine: null as string | null, // e.g. "Trusted by teams in Abuja, Lagos & Enugu"
  terms: {
    payment: "[PAYMENT_TERMS]", // e.g. "70% to start, 30% on delivery"
    hosting: "[HOSTING_RENEWAL_TERMS]",
  },
  registration: null as string | null, // [RC NUMBER] if Ltd
  /** Lines used on the site that are true from day one. */
  facts: [
    { label: "Years building systems in Nigeria", value: "13+" },
    { label: "Working demo, every week", value: "Weekly" },
    { label: "Of the code & data owned by you", value: "100%" },
    { label: "Prices, agreed before we start", value: "Fixed ₦" },
  ],
} as const;

export function isPlaceholder(value: string | null | undefined): boolean {
  return !value || /\[[^\]]+\]/.test(value);
}

export const nav = [
  { label: "Solutions", href: "/solutions" },
  { label: "Pricing", href: "/pricing" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
