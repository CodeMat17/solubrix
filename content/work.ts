import type { ScreenKey } from "./solutions";

export type Sector = "schools" | "health" | "legal" | "government" | "business";

export type CaseStudy = {
  slug: string;
  client: string;
  sector: Sector;
  title: string;
  problem: string;
  built: string[];
  screens: ScreenKey[];
  outcome: string; // only real, client-approved numbers
  year: string;
  /** Keep false until the client has approved publication. Unpublished entries never render. */
  published: boolean;
};

export const sectors: { id: Sector | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "schools", label: "Schools" },
  { id: "health", label: "Health" },
  { id: "legal", label: "Legal" },
  { id: "government", label: "Government" },
  { id: "business", label: "Business" },
];

/**
 * [CASE STUDY] placeholders. Fill in with real, client-approved projects and set `published: true`.
 * Nothing here is shown on the live site while `published` is false.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "case-study-1",
    client: "[CLIENT NAME]",
    sector: "government",
    title: "[CASE STUDY TITLE]",
    problem: "[THE PROBLEM, IN THE CLIENT'S WORDS]",
    built: ["[WHAT WE BUILT]"],
    screens: ["staff-registry", "case-tracker"],
    outcome: "[REAL, CLIENT-APPROVED OUTCOME]",
    year: "[YEAR]",
    published: false,
  },
  {
    slug: "case-study-2",
    client: "[CLIENT NAME]",
    sector: "schools",
    title: "[CASE STUDY TITLE]",
    problem: "[THE PROBLEM, IN THE CLIENT'S WORDS]",
    built: ["[WHAT WE BUILT]"],
    screens: ["school-results", "records-dashboard"],
    outcome: "[REAL, CLIENT-APPROVED OUTCOME]",
    year: "[YEAR]",
    published: false,
  },
];

export const publishedWork = caseStudies.filter((c) => c.published);

/** [REAL TESTIMONIALS ONLY]. The section stays hidden until at least two exist. */
export const testimonials: { quote: string; name: string; role: string; org: string }[] = [];
