import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal";
import { fillTerms } from "@/lib/terms";

export const metadata: Metadata = { title: "Terms", alternates: { canonical: "/terms" } };

// [LEGAL REVIEW] Have these terms reviewed before launch.
export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      updated="December 2026"
      sections={[
        { h: "Using this website", p: ["The content on this site is for general information. Prices shown are in Naira and may change; the price in your written quote is the one that applies."] },
        { h: "Quotes and payment", p: [`Every project starts with a written quote and scope. Payment terms: ${fillTerms("[PAYMENT_TERMS]")}.`] },
        { h: "Ownership", p: ["Once a project is paid for, the code, content and domain we deliver for you belong to you. We may reuse general know-how and components that contain none of your data."] },
        { h: "Hosting and support", p: [`Hosting and renewal: ${fillTerms("[HOSTING_RENEWAL_TERMS]")}. Each plan includes a support period stated in your quote.`] },
        { h: "Liability", p: ["We build carefully and test thoroughly, but software can fail. Our liability is limited to the amount paid for the project concerned."] },
        { h: "Governing law", p: ["These terms are governed by the laws of the Federal Republic of Nigeria."] },
      ]}
    />
  );
}
