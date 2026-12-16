/**
 * Optional campaign banner. Set `active: false` to switch it off manually.
 * It also hides itself automatically once `endsAt` has passed (checked in the browser).
 */
export const campaign = {
  active: true,
  id: "christmas-2026",
  message: "Christmas prices end 31 December 2026",
  cta: { label: "See plans", href: "/pricing" },
  endsAt: "2026-12-31T23:59:59+01:00",
  tone: "seasonal" as "seasonal" | "default", // seasonal uses the red accent, banner only
};
