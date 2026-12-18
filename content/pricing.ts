export type PlanId = "get-online" | "run-smarter" | "work-247";

export type Plan = {
  id: PlanId;
  name: string;
  price: number; // in Naira
  regularPrice?: number; // only if it is a real price that has been charged
  promise: string;
  bestFor: string;
  includes: string[];
  support: string; // [X months] placeholder until confirmed
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: "get-online",
    name: "Get Online",
    price: 80_000,
    promise: "Look trusted the moment customers search for you.",
    bestFor: "New or growing businesses that need to be found and believed.",
    includes: ["Premium website", "Mobile-ready & fast", "WhatsApp chat button"],
    support: "[X months] support",
  },
  {
    id: "run-smarter",
    name: "Run Smarter",
    price: 180_000,
    promise: "Your whole operation on one screen.",
    bestFor: "Schools, clinics, firms and offices ready to stop chasing paper.",
    includes: [
      "1 management system: school, clinic, law firm, staff or sales",
      "Staff logins & live reports",
      "Workflow automation: receipts, reminders & approvals",
      "Everything in Get Online",
    ],
    support: "[X months] support",
    featured: true,
  },
  {
    id: "work-247",
    name: "Work 24/7",
    price: 250_000,
    promise: "Never miss a customer, even at midnight.",
    bestFor: "Teams that get questions and orders after closing time.",
    includes: [
      "AI agent on WhatsApp + your website",
      "Setup & staff training",
      "Everything in Run Smarter",
    ],
    support: "[X months] support",
  },
];

/** Mobile order puts the main plan first. */
export const mobilePlanOrder: PlanId[] = ["run-smarter", "get-online", "work-247"];

export const comparison: { feature: string; plans: Record<PlanId, boolean | string> }[] = [
  { feature: "Premium website", plans: { "get-online": true, "run-smarter": true, "work-247": true } },
  { feature: "Mobile-ready & fast", plans: { "get-online": true, "run-smarter": true, "work-247": true } },
  { feature: "WhatsApp chat button", plans: { "get-online": true, "run-smarter": true, "work-247": true } },
  {
    feature: "1 management system (school, clinic, law firm, staff or sales)",
    plans: { "get-online": false, "run-smarter": true, "work-247": true },
  },
  { feature: "Staff logins & live reports", plans: { "get-online": false, "run-smarter": true, "work-247": true } },
  {
    feature: "Workflow automation (receipts, reminders & approvals)",
    plans: { "get-online": false, "run-smarter": true, "work-247": true },
  },
  { feature: "AI agent (WhatsApp + web)", plans: { "get-online": false, "run-smarter": false, "work-247": true } },
  { feature: "Setup & staff training", plans: { "get-online": false, "run-smarter": false, "work-247": true } },
  {
    feature: "Support period",
    plans: { "get-online": "[X months]", "run-smarter": "[X months]", "work-247": "[X months]" },
  },
];

export function formatNaira(amount: number) {
  // Manual grouping keeps server and browser output identical.
  return "₦" + String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
