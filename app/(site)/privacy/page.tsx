import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal";

export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };

// [LEGAL REVIEW] Have this reviewed against the Nigeria Data Protection Act 2023 before launch.
export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="December 2026"
      sections={[
        {
          h: "Who we are",
          p: ["Solubrix is a software studio based in Abuja, Nigeria. This policy explains what we collect through this website and how we use it."],
        },
        {
          h: "What we collect",
          p: [
            "When you send a quote request, we collect what you type: your name, organisation, sector, budget range, contact details and your message.",
            "Any analytics we use are privacy-friendly: they count visits without building personal profiles.",
          ],
        },
        {
          h: "How we use it",
          p: ["Only to reply to you, prepare a proposal, and deliver work you ask for. We never sell your data or share it for marketing."],
        },
        {
          h: "Client systems",
          p: ["Data inside systems we build for clients belongs to the client. We access it only to support the system, under the agreement with that client."],
        },
        {
          h: "How long we keep it",
          p: ["Quote requests are kept for up to 24 months, then deleted unless we're working together."],
        },
        {
          h: "Your rights",
          p: ["You can ask to see, correct or delete the information we hold about you at any time. Contact us through the contact page and we'll respond within 30 days."],
        },
      ]}
    />
  );
}
