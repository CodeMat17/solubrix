# Solubrix — Ultra-Premium Website Build Spec

> Hand this file to Claude Code (or any developer) as the single source of truth for building **solubrix.com** (domain placeholder).
> Every `[PLACEHOLDER]` must be replaced with real information before launch. Never ship invented stats, clients or testimonials.

---

## 1. Brand

### 1.1 Name & story
**Solubrix** = **Solu**tions + **Brix** (bricks). The name came from combining the ideas of *creating* and *building* solutions: every system we deliver is built the way a great building is, brick by brick, on a solid foundation.

Use this story on the About page and in the footer microcopy:

> "Solubrix started with a simple idea: solutions should be *built*, not bolted on. Brick by brick, we turn the daily chaos of running an organisation into systems that just work."

### 1.2 Taglines (pick one as primary, keep others for sections/ads)
- **Primary:** *Solutions, built brick by brick.*
- Alt: *Built to run your business. Not the other way round.*
- Alt: *From chaos to control.*

### 1.3 Voice
- Talk about **problems and outcomes**, not features. ("Find any file in seconds", not "Advanced search module with filters".)
- Confident, warm, plain English. Short sentences. Nigerian context where it helps (NEPA-proof offline mode, WhatsApp-first, Naira pricing).
- Never hype words: "revolutionary", "cutting-edge", "synergy", "seamless".
- Address the reader as "you". Refer to Solubrix as "we".

### 1.4 Who we serve
1. **Businesses & SMEs:** shops, logistics, fashion, real estate.
2. **Schools:** private primary/secondary schools, training centres.
3. **Clinics & hospitals:** private clinics, labs, pharmacies.
4. **Law firms & chambers.**
5. **Government MDAs & agencies:** staff records, registry, workflow.
6. **Associations & cooperatives:** members, dues, loans.

### 1.5 Positioning
Websites alone are now a commodity: anyone with an AI tool can make one. Solubrix leads with the harder, higher-value work and treats the website as the front door to it.

Order of offerings, everywhere on the site (nav, solutions grid, footer, meta text, pitches):
1. **AI agents & assistants**: answer customers on WhatsApp and the web, read and file documents, book appointments, hand hot leads to staff.
2. **Workflow automation & integrations**: connect payments (Paystack, Flutterwave), bank alerts, WhatsApp, SMS, email, spreadsheets and accounting software; automate receipts, reminders and approvals; live dashboards on top.
3. **Sector management systems**: government, schools, clinics, law firms.
4. **Custom software & platforms**: cooperatives, associations, logistics, portals and apps.
5. **Mobile app development**: Android and iPhone apps for customers, members and field staff (ordering, bookings, payments, tracking, offline field work), wired to the same systems and AI agents.
6. **Premium website development**: last, framed as the fast, premium front door wired to the systems behind it.

Wording rules:
- Say **"AI agents"**, never "AI employee(s)", in names, titles, pricing and SEO text. Always "AI agents", never a bare "agents" (in Nigeria that reads as POS or sales agents). The "staff member who never sleeps" line stays as the plain-language metaphor in story copy.
- Say **"workflow automation"** rather than plain "automation" where the offering is named.
- Never lead a headline, hero or meta description with websites.

---

## 2. Tech stack (as built)

| Layer | Choice |
|---|---|
| Framework | **Next.js 16.5** (App Router, React 19 Server Components), with `cacheComponents` and `partialPrefetching` on. Read `node_modules/next/dist/docs/` before changing framework code: this version differs from older Next.js. |
| Language | **TypeScript** (strict mode) |
| Styling | **Tailwind CSS v4** (CSS-first `@theme` config, Turbopack loader) |
| UI kit | **shadcn/ui** on **Base UI** primitives (`@base-ui/react`), customised to the Solubrix tokens. Vendored **React Bits** pieces live in `components/react-bits`. |
| Motion | **CSS first**: keyframes and scroll-driven animations (`animation-timeline: view()`). **GSAP + ScrollTrigger** only for the process wall and name bricks, loaded when those sections near the viewport. **Lenis** smooth scroll, loaded on the first wheel event, off on touch and for reduced motion. See §3.5. |
| Theming | `next-themes`: light + dark + system, no flash on load |
| Font | **Nunito** via `next/font/google` (weights 400, 600, 700, 800, 900) |
| Forms | `react-hook-form` + `zod`, submitted via **Server Actions** |
| Email | **Resend** HTTP API (`fetch`, Workers-safe) for quote notifications. Without `RESEND_API_KEY`, submissions are only logged. |
| Toasts | `sonner` |
| Icons | `lucide-react` (stroke icons only, no emoji in UI) |
| Analytics | `[TO DECIDE]`: Cloudflare Web Analytics or Plausible (privacy-friendly, no cookies). No Vercel-only services. |
| Hosting | **Cloudflare Workers** via the **OpenNext** adapter (`@opennextjs/cloudflare`), deployed from GitHub. Cloudflare DNS. Images through the Workers `IMAGES` binding. |
| Package manager | **Yarn 1** |

### 2.0 Cloudflare Workers notes
- Config: `wrangler.jsonc` (worker `solubrix`, `IMAGES` binding) and `open-next.config.ts` (static-assets incremental cache, no ISR).
- Scripts: `yarn dev` (Next dev server), `yarn preview` (OpenNext build → `populateCache local` → `wrangler dev`; skipping `populateCache` makes cached pages return 500s on the Worker), `yarn deploy`, `yarn cf-typegen`.
- Secrets (`RESEND_API_KEY`, optional `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL`) go in Cloudflare: Worker → Settings → Variables and Secrets. Locally: `.env.local` for `yarn dev`, `.dev.vars` for `yarn preview` (see the `.example` files).
- Use only Web APIs that Workers supports (no Node-only modules such as `fs` at runtime).
- Keep the Worker bundle well under the **3 MiB** (gzipped) free-plan cap; it was about 2.3 MiB at setup. Check the size after adding dependencies.
- The quote form's rate limit is in memory, per Worker instance. For a hard limit, move it to a Workers Rate Limiting binding or KV.

### 2.1 Important Next.js note
Next.js has **replaced `middleware.ts` with `proxy.ts`**. Any request interception (redirects, `www` → apex, locale or campaign handling, security headers) lives in **`proxy.ts`** at the project root. Do **not** create `middleware.ts`.

The live `proxy.ts` does three things: `www` → apex redirect, security headers, and a real 404 for unknown `/solutions/*` and `/work/*` slugs (with `cacheComponents`, a `notFound()` inside the page would arrive after a 200 status). Permanent URL moves, such as `/solutions/ai-employee` → `/solutions/ai-agents`, go in `redirects()` in `next.config.ts`. The example below is the minimal starting point:

```ts
// proxy.ts
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const url = request.nextUrl;

  // Redirect www → apex
  if (url.hostname.startsWith("www.")) {
    url.hostname = url.hostname.replace(/^www\./, "");
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|avif)$).*)"],
};
```

---

## 3. Design system

### 3.1 Principles
- **Mobile-first.** Design at 375 px first, then scale up (`sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1440).
- **Ultra-premium = restraint.** Generous whitespace, few colours, large confident type, real product screens, subtle motion. No gradient washes, no stock-photo handshakes, no emoji.
- **Light and dark themes are equal citizens.** Both must be designed and tested, not auto-inverted.

### 3.2 Colour tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `--background` | `#FAF8F2` (ivory) | `#0B1F18` (night evergreen) | Page |
| `--foreground` | `#0E2A20` | `#F7F3E8` | Body text |
| `--card` | `#FFFFFF` | `#11291F` | Cards |
| `--muted` | `#EEF2EE` | `#163326` | Subtle surfaces |
| `--muted-foreground` | `#4B5E55` | `#B9CBBF` | Secondary text |
| `--primary` | `#0E2A20` (evergreen) | `#F2C14E` (gold) | Primary buttons |
| `--primary-foreground` | `#F7F3E8` | `#0E2A20` | Text on primary |
| `--accent` | `#B7861A` (deep gold, text-safe) | `#F2C14E` | Highlights, links |
| `--accent-soft` | `#F7E7B8` | `#3A3218` | Badges, pills |
| `--border` | `#DCE3DE` | `#24453A` | Lines |
| `--ring` | `#B7861A` | `#F2C14E` | Focus ring |
| `--destructive` | `#C8323A` | `#F0646A` | Errors (and seasonal red) |

- All text must pass **WCAG AA (4.5:1)**; check gold-on-ivory and grey labels in both themes.
- Seasonal campaigns (e.g. Christmas) may add `#C8323A` red as a temporary accent via a campaign banner only. Never repaint the whole site.

Tailwind v4 setup (`app/globals.css`):
```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

@theme inline {
  --font-sans: var(--font-nunito), system-ui, sans-serif;
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-accent: var(--accent);
  --color-accent-soft: var(--accent-soft);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-card: var(--card);
  --color-border: var(--border);
  --color-ring: var(--ring);
  --radius-lg: 1.25rem;
  --radius-xl: 1.75rem;
}

:root { /* light values from table */ }
.dark { /* dark values from table */ }
```

### 3.3 Typography (Nunito)
| Style | Mobile | Desktop | Weight |
|---|---|---|---|
| Display (hero) | 40 / 1.05 | 72 / 1.02 | 900, tracking -0.02em |
| H2 | 30 / 1.15 | 48 / 1.1 | 900 |
| H3 | 22 / 1.25 | 28 / 1.2 | 800 |
| Body L | 18 / 1.6 | 20 / 1.6 | 400–600 |
| Body | 16 / 1.6 | 17 / 1.65 | 400 |
| Eyebrow | 13 / 1.2 uppercase, tracking 0.12em | same | 800, accent colour |

Max line length for body copy: **68ch**.

### 3.4 Shape, depth, spacing
- Radius: cards `rounded-xl` (28 px), buttons `rounded-full`, inputs `rounded-lg`.
- Shadows: one soft elevation only (`0 20px 50px -20px rgb(0 0 0 / 0.25)`); dark mode uses borders instead of heavy shadows.
- Section spacing: `py-20` mobile, `py-32` desktop. Container `max-w-7xl px-5 sm:px-8`.
- Signature motif: a subtle **brick grid** (thin 1 px lines in `--border`, offset rows) used sparingly behind the hero and the CTA band. This ties the visual identity to the name.

### 3.5 Motion (CSS first, GSAP lazy)
Motion must never cost page-load JavaScript. The rule: **CSS by default; GSAP only when a section needs it, and only once it is near the viewport.**
- **Section reveal** (`[data-reveal]`): pure CSS. A rise plus a short blur-in, eased with `--ease-out-brick` (`cubic-bezier(0.22, 1, 0.36, 1)`), driven by scroll (`animation-timeline: view()`). Reveals do not fade up from transparent, so half-revealed text still passes contrast checks.
- **Hero:** headline and product scene animate in CSS: dashboard panels assemble **brick by brick** (KPI cards → chart → table), then the phone with the AI chat floats in.
- **Manifesto** (name story): words light up on scroll, CSS only.
- **Outcomes toggle:** CSS transitions (sliding pill, text rise).
- **GSAP + ScrollTrigger:** only the process "brick wall" and the About page name bricks, through `components/motion/use-lazy-gsap.ts`, which imports GSAP when the section approaches.
- **Lenis** smooth scroll: loaded on the first wheel event; off on touch devices and for reduced motion.
- **Pricing:** featured card sits taller; cards scale 1.02 on hover (desktop only), CSS.
- Below-the-fold sections use `.cv-auto` (`content-visibility: auto`).
- Respect `prefers-reduced-motion`: no transforms, content shown immediately.
- No scroll-jacking, no parallax on mobile. Don't add animation libraries or large client components to the initial load.

---

## 4. Sitemap

```
/                         Home
/solutions                All solutions overview
/solutions/ai-agents      AI agents & assistants (WhatsApp + web, documents)
/solutions/automation     Workflow automation & integrations
/solutions/government     MDA staff registry, records & workflow
/solutions/schools        School management
/solutions/clinics        Clinic & hospital management
/solutions/law-firms      Law firm management
/solutions/custom         Custom software & platforms (cooperatives, associations, logistics…)
/solutions/mobile-apps    Mobile app development (Android & iPhone)
/solutions/websites       Premium website development
                          (/solutions/ai-employee permanently redirects to /solutions/ai-agents)
/pricing                  Plans
/work                     Case studies / portfolio
/about                    Story, the name, how we build
/contact                  Quote form, WhatsApp, email, office
/privacy, /terms          Legal
```

---

## 5. Global components

- **Header:** logo (gold "S" brick mark + "Solubrix" wordmark), nav (Solutions mega-menu, Pricing, Work, About), theme toggle, primary CTA **"Get a quote"**. Sticky with blur on scroll. Mobile: sheet menu (shadcn `Sheet`) with large tap targets (≥ 44 px).
- **Campaign banner (optional, toggleable):** thin top bar driven by a config file, e.g. Christmas: *"Christmas prices end 31 December 2026 → See plans"*. Auto-hides after the end date.
- **Floating WhatsApp button:** bottom-right, opens `https://wa.me/[WHATSAPP_NUMBER]?text=...` with a prefilled message based on the current page.
- **Footer:** brand story line, solutions links, company links, contact, socials, theme toggle, © year.
- **CTA band:** reused at the bottom of most pages: *"Let's build yours, brick by brick."* + "Get a quote" + "Chat on WhatsApp".

---

## 6. Page-by-page content

### 6.1 Home `/`

**1. Hero**
- Eyebrow: *For businesses, schools, clinics, law firms & government*
- H1: **Stop running your organisation on paper, phone calls and guesswork.**
- Sub: *Solubrix builds AI agents, workflow automation, management systems and mobile apps that connect your work in one place, so you can find anything in seconds, stop retyping data and serve customers around the clock. Then we put a premium website in front of it.*
- CTAs: **Get a quote** (primary) · **See pricing** (ghost)
- Visual: real product screens (see §8): laptop dashboard + phone AI chat, assembling brick by brick.
- Trust line under CTAs: `[e.g. "Trusted by teams in Abuja, Lagos & Enugu"]`. Only if true.

**2. Sound familiar? (problems)**: 4 cards, each a short painful scene:
- *"Where is that file?"* Staff files buried in cabinets; nobody knows who signed what.
- *Customers message at night.* By morning they've bought elsewhere.
- *Month-end takes a week.* And the figures still don't add up.
- *Five apps, none of them talking.* So your staff retype the same figures into each one, and the errors multiply. (Tag: Workflow.)

**3. After Solubrix (outcomes)**: before/after split with a toggle switch (CSS transitions, see §3.5):
- Any record found in **seconds**
- Customers answered **24/7**, even at midnight
- Live reports **on your phone**
- Entered **once**, and every system updates itself

**4. Solutions grid**: 9 cards, in the §1.5 order (AI agents, workflow automation, government, schools, clinics, law firms, custom, mobile apps, websites). Heading: *"The AI, automation, systems and mobile apps that run your work. A premium website out front."* Each card = one outcome sentence + small product screen thumbnail + "See how →". No feature lists here.

**5. How we build (brick by brick)**: 4 steps with a brick-stacking animation (lazy GSAP):
1. **Listen:** we sit with your team and map the workflow: every hand-off, every retyped figure.
2. **Lay the foundation:** data, roles, security, and which steps the system should do by itself.
3. **Build brick by brick:** weekly demos, you see progress.
4. **Hand over & support:** training, then we stay on call.

**6. Featured work**: 2–3 case studies (real projects only; `[CASE STUDY]` placeholders until approved by clients).

**7. Pricing teaser**: the 3 plans (see §7), middle plan highlighted, link to `/pricing`.

**8. Testimonials**: `[REAL TESTIMONIALS ONLY]`. Hide the section entirely until at least 2 genuine ones exist.

**9. FAQ**: shadcn `Accordion`: timelines (systems first, websites second), connecting the software you already use (workflow automation), hosting, ownership of code/data, support, payment terms, offline use.

**10. CTA band.**

### 6.2 Solution pages (template, same structure for each)
1. Hero: problem-first headline specific to the sector, e.g.
   - Schools: *"Results day shouldn't mean three sleepless nights."*
   - Clinics: *"A patient's history should never depend on who's on shift."*
   - Law firms: *"Never miss a court date or lose a case file again."*
   - AI agents: *"Your best staff member never sleeps, never forgets, never keeps customers waiting."*
   - Workflow automation: *"Your staff shouldn't be the cable between your systems."*
   - Government: *"Every staff file, minute and signature: found in seconds, tracked forever."*
   - Mobile apps: *"Your customers live on their phones. Your business should too."*
   - Websites: *"Your website is your first impression. Make it the best one in your industry."*
2. "A day without Solubrix" vs "A day with Solubrix": two-column story timeline (8am, 12pm, 6pm, 11pm).
3. Real product screens for that sector (2–4), with short outcome captions.
4. Outcomes list (max 6, outcome-phrased).
5. Recommended plan card (usually **Run Smarter**).
6. Sector FAQ → CTA band.

### 6.3 Pricing `/pricing`
- Christmas/campaign ribbon when active.
- 3 plan cards + comparison table below (shadcn `Table`, horizontally scrollable on mobile).
- "Need something bigger?" → custom quote CTA.
- Payment notes: `[PAYMENT TERMS, e.g. 70% to start, 30% on delivery]`, `[HOSTING/RENEWAL TERMS]`.

### 6.4 Work `/work`
Filterable grid by sector (schools, health, legal, government, business). Each case study page: the problem → what we built (screens) → the outcome (only real, client-approved numbers).

### 6.5 About `/about`
- The name story (§1.1) with a brick animation spelling **SOLU + BRIX → SOLUBRIX**.
- Founder: **Matthew Chukwu**, software & AI engineer, 13+ years building systems for government agencies and businesses in Nigeria. `[PHOTO]`
- How we work, our values (clarity, craft, ownership, support).

### 6.6 Contact `/contact`
- Quote form: name, organisation, sector (select), what's hurting most (textarea), budget range (select: ₦80k–₦180k / ₦180k–₦250k / ₦250k+ / Not sure), preferred contact (WhatsApp / call / email).
- Validation with zod; Server Action sends email + shows success state; honeypot + rate limiting for spam.
- Direct options: WhatsApp `[NUMBER]`, phone `[NUMBER]`, email `[EMAIL]`, office `[ADDRESS, Abuja]`.

---

## 7. Pricing plans

Store in `content/pricing.ts` so campaigns can change prices in one place.

| | **Get Online** | **Run Smarter** ⭐ (main target) | **Work 24/7** |
|---|---|---|---|
| Price | **₦80,000** | **₦180,000** | **₦250,000** |
| Promise | Look trusted the moment customers search for you | Your whole operation on one screen | Never miss a customer, even at midnight |
| Premium website | ✓ | ✓ | ✓ |
| Mobile-ready & fast | ✓ | ✓ | ✓ |
| WhatsApp chat button | ✓ | ✓ | ✓ |
| 1 management system (school, clinic, law firm, staff or sales) |  | ✓ | ✓ |
| Staff logins & live reports |  | ✓ | ✓ |
| Workflow automation (receipts, reminders & approvals) |  | ✓ | ✓ |
| AI agent (WhatsApp + web) |  |  | ✓ |
| Setup & staff training |  |  | ✓ |
| Support period | `[X months]` | `[X months]` | `[X months]` |

Rules for the **Run Smarter** card:
- Visually dominant: larger, gold (`--accent`) background in dark mode / evergreen in light mode, "Most popular" ribbon, the only card with a filled primary button.
- On mobile, show it **first** (order: Run Smarter, Get Online, Work 24/7) or default the swipeable carousel to it.
- Only show a crossed-out "regular price" if it is a real price that has actually been charged.

```ts
// content/pricing.ts
export type Plan = {
  id: "get-online" | "run-smarter" | "work-247";
  name: string;
  price: number;           // in Naira
  regularPrice?: number;   // only if real
  promise: string;
  bestFor: string;
  includes: string[];
  support: string;         // "[X months] support" until confirmed
  featured?: boolean;
};
```

---

## 8. Imagery: real product screens, not stock

- Every visual is a **real (or realistic, fully built) UI screen** rendered as a React component or high-res screenshot: records dashboard, school results sheet, patient record, case-file tracker, AI WhatsApp conversation, website mockups.
- Build reusable device frames: `<LaptopFrame>`, `<PhoneFrame>`, `<BrowserFrame>`. Screens are built as HTML/Tailwind components (`components/screens`), but only the home hero renders them live (`<Screen live />`). Everywhere else they are shown as pre-captured images, `public/screens/<key>-light.png` and `<key>-dark.png`, served through `next/image` (AVIF first). **If a screen component changes, capture its images again.**
- Sample data in screens must look realistic and Nigerian (names, ₦ amounts, Abuja/Lagos addresses) but must never be real people's data.
- Optional: one tasteful photo per sector of real Solubrix clients/team. Never generic stock.

---

## 9. Project structure

```
solubrix/
├─ app/
│  ├─ (site)/
│  │  ├─ page.tsx
│  │  ├─ solutions/[slug]/page.tsx
│  │  ├─ pricing/page.tsx
│  │  ├─ work/page.tsx
│  │  ├─ work/[slug]/page.tsx
│  │  ├─ about/page.tsx
│  │  ├─ contact/page.tsx
│  │  ├─ privacy/page.tsx, terms/page.tsx
│  │  ├─ not-found.tsx
│  │  └─ layout.tsx               # header, footer, banner, WhatsApp button, visit tracker
│  ├─ actions/contact.ts          # Server Action (Resend, honeypot, rate limit)
│  ├─ layout.tsx                  # Nunito, ThemeProvider, metadata, JSON-LD
│  ├─ globals.css                 # Tailwind v4 theme tokens + CSS motion
│  ├─ opengraph-image.jpg         # static OG image (+ .alt.txt); source in design/
│  ├─ llms.txt/route.ts           # Markdown summary for AI assistants, built from content/
│  ├─ sitemap.ts
│  └─ robots.ts
├─ components/
│  ├─ ui/                         # shadcn components (Base UI)
│  ├─ layout/ (header, footer, mobile-nav, mobile-menu, theme-toggle, campaign-banner, whatsapp-fab, visit-tracker)
│  ├─ sections/ (hero, problems, outcomes, solutions-grid, process, pricing, faq, cta-band, quote-form, …)
│  ├─ frames/ (laptop-frame, phone-frame, browser-frame)
│  ├─ screens/ (records-dashboard, school-results, patient-record, case-tracker, staff-registry, members-ledger, ai-chat, mobile-app, website-mock)
│  ├─ motion/ (use-lazy-gsap, smooth-scroll, split-words)
│  └─ react-bits/                 # vendored React Bits components
├─ content/ (site.ts, home.ts, solutions.ts, pricing.ts, faqs.ts, work.ts, campaign.ts)
├─ lib/ (utils.ts, validations.ts, whatsapp.ts, terms.ts, visit.ts)
├─ public/ (logo, favicons, images, screens/)
├─ next.config.ts                 # redirects, image formats
├─ open-next.config.ts            # OpenNext Cloudflare adapter
├─ wrangler.jsonc                 # Worker config
└─ proxy.ts                       # NOT middleware.ts
```

All copy lives in `content/*.ts` so text changes never touch components.

---

## 10. SEO, performance, accessibility

**SEO**
- Per-page `generateMetadata`, canonical URLs, Open Graph + Twitter cards (static OG image in brand colours; update it when the positioning changes).
- `/llms.txt` summarises the site for AI assistants and answer engines, generated from `content/`.
- JSON-LD: `Organization`, `LocalBusiness` (Abuja), `Service` per solution, `FAQPage`, `Offer` for plans.
- Target phrases: "AI agents for business Nigeria", "AI WhatsApp assistant for business", "workflow automation Nigeria", "Paystack integration Nigeria", "school management software Nigeria", "clinic management system Nigeria", "law firm software Nigeria", "mobile app development Nigeria", "premium website development Abuja".

**Performance (budgets)**
- Target **100** on mobile Lighthouse for Performance, Accessibility, Best Practices and SEO; never below 95.
- LCP < 2.0 s on 4G, CLS < 0.05, JS per route < 150 KB gzip.
- Server Components by default; `"use client"` only for motion, theme toggle, forms, menus. The mobile menu dialog loads when first opened.
- CSS motion first; GSAP and Lenis lazy-loaded (§3.5). Product screens as images outside the hero (§8).
- `next/image` with explicit sizes, AVIF then WebP.
- Worker bundle under the 3 MiB gzipped cap (§2.0).

**Accessibility**
- WCAG 2.2 AA in both themes. Visible focus rings, skip link, semantic landmarks, alt text, labelled form fields, ≥ 44 px touch targets, reduced-motion support.

---

## 11. Content placeholders to fill before launch

- [ ] Domain: `[solubrix.com?]`
- [ ] WhatsApp / phone: `[ ]`
- [ ] Email: `[ ]`
- [ ] Office address: `[ ]`
- [ ] Social links: `[ ]`
- [ ] Support period per plan: `[ ]`
- [ ] Payment & hosting terms: `[ ]`
- [ ] Case studies (client-approved): `[ ]`
- [ ] Testimonials (real): `[ ]`
- [ ] Founder photo: `[ ]`
- [ ] Company registration details (if Ltd): `[ ]`
- [ ] Analytics choice (Cloudflare Web Analytics or Plausible): `[ ]`
- [ ] `RESEND_API_KEY` set as a Worker secret: `[ ]`

---

## 12. Acceptance checklist

- [ ] Looks premium at 375 px first; nothing cramped, nothing overflowing.
- [ ] Light and dark themes both polished; no theme flash on load.
- [ ] Nunito everywhere; no fallback font flash.
- [ ] Every section speaks in problems → outcomes, not feature lists.
- [ ] Run Smarter (₦180,000) is clearly the most attractive plan on every breakpoint.
- [ ] Real product screens in hero and on every solution page.
- [ ] WhatsApp button works with page-aware prefilled messages.
- [ ] Contact form validates, sends, and handles spam.
- [ ] Campaign banner turns off automatically after its end date.
- [ ] `proxy.ts` handles redirects/headers; no `middleware.ts` exists.
- [ ] Lighthouse mobile ≥ 95 across the board (target 100); no invented stats or testimonials anywhere.
- [ ] `yarn preview` runs cleanly on the local Workers runtime before every deploy.
