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

---

## 2. Tech stack (non-negotiable)

| Layer | Choice |
|---|---|
| Framework | **Next.js (latest, App Router)** with React Server Components |
| Language | **TypeScript** (strict mode) |
| Styling | **Tailwind CSS v4** (CSS-first `@theme` config) |
| UI kit | **shadcn/ui** (Radix primitives), customised to the Solubrix tokens |
| Motion | **framer-motion** |
| Theming | `next-themes`: light + dark + system, no flash on load |
| Font | **Nunito** via `next/font/google` (weights 400, 600, 700, 800, 900) |
| Forms | `react-hook-form` + `zod`, submitted via **Server Actions** |
| Email | Resend (or SMTP) for contact/quote form notifications |
| Icons | `lucide-react` (stroke icons only, no emoji in UI) |
| Analytics | Vercel Analytics or Plausible (privacy-friendly) |
| Hosting | Vercel (or self-hosted Node), Cloudflare DNS |

### 2.1 Important Next.js note
Next.js has **replaced `middleware.ts` with `proxy.ts`**. Any request interception (redirects, `www` → apex, locale or campaign handling, security headers) lives in **`proxy.ts`** at the project root. Do **not** create `middleware.ts`.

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

### 3.5 Motion (framer-motion)
- Section reveal: fade + 16 px rise, `duration 0.6`, `ease [0.22, 1, 0.36, 1]`, stagger children 0.08s, triggered once with `whileInView` (`viewport={{ once: true, margin: "-80px" }}`).
- Hero: product screens assemble **brick by brick**. Dashboard panels slide in one after another (KPI cards → chart → table), then the phone with the AI chat floats in.
- Pricing: middle card gently lifts on load; cards scale 1.02 on hover (desktop only).
- Respect `prefers-reduced-motion`: use `useReducedMotion()` and disable transforms (opacity only).
- No scroll-jacking, no parallax on mobile.

---

## 4. Sitemap

```
/                         Home
/solutions                All solutions overview
/solutions/websites       Premium websites
/solutions/schools        School management
/solutions/clinics        Clinic & hospital management
/solutions/law-firms      Law firm management
/solutions/government     MDA staff registry, records & workflow
/solutions/ai-employee    AI employee (WhatsApp + web assistant)
/solutions/custom         Custom management systems (cooperatives, associations, inventory…)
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
- Sub: *Solubrix builds premium websites, management systems and AI employees that keep everything in one place, so you can find anything in seconds and serve customers around the clock.*
- CTAs: **Get a quote** (primary) · **See pricing** (ghost)
- Visual: real product screens (see §8): laptop dashboard + phone AI chat, assembling brick by brick.
- Trust line under CTAs: `[e.g. "Trusted by teams in Abuja, Lagos & Enugu"]`. Only if true.

**2. Sound familiar? (problems)**: 4 cards, each a short painful scene:
- *"Where is that file?"* Staff files buried in cabinets; nobody knows who signed what.
- *Customers message at night.* By morning they've bought elsewhere.
- *Month-end takes a week.* And the figures still don't add up.
- *Your website looks older than your business.* So people trust your competitor instead.

**3. After Solubrix (outcomes)**: before/after split with a toggle switch (framer-motion layout animation):
- Any record found in **seconds**
- Customers answered **24/7**, even at midnight
- Live reports **on your phone**
- A website that makes you look like the leader

**4. Solutions grid**: 7 cards (websites, schools, clinics, law firms, government, AI employee, custom). Each card = one outcome sentence + small product screen thumbnail + "See how →". No feature lists here.

**5. How we build (brick by brick)**: 4 steps with a brick-stacking animation:
1. **Listen:** we sit with your team and map the mess.
2. **Lay the foundation:** data, roles, security.
3. **Build brick by brick:** weekly demos, you see progress.
4. **Hand over & support:** training, then we stay on call.

**6. Featured work**: 2–3 case studies (real projects only; `[CASE STUDY]` placeholders until approved by clients).

**7. Pricing teaser**: the 3 plans (see §7), middle plan highlighted, link to `/pricing`.

**8. Testimonials**: `[REAL TESTIMONIALS ONLY]`. Hide the section entirely until at least 2 genuine ones exist.

**9. FAQ**: shadcn `Accordion`: timelines, hosting, ownership of code/data, support, payment terms, offline use.

**10. CTA band.**

### 6.2 Solution pages (template, same structure for each)
1. Hero: problem-first headline specific to the sector, e.g.
   - Schools: *"Results day shouldn't mean three sleepless nights."*
   - Clinics: *"A patient's history should never depend on who's on shift."*
   - Law firms: *"Never miss a court date or lose a case file again."*
   - Government: *"Every staff file, minute and signature: found in seconds, tracked forever."*
   - AI employee: *"Your best staff member never sleeps, never forgets, never keeps customers waiting."*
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
- Founder: **Matthew Chukwu**, full-stack & AI developer, 13+ years building systems for government agencies and businesses in Nigeria. `[PHOTO]`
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
| AI employee (WhatsApp + web) |  |  | ✓ |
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
  includes: string[];
  featured?: boolean;
};
```

---

## 8. Imagery: real product screens, not stock

- Every visual is a **real (or realistic, fully built) UI screen** rendered as a React component or high-res screenshot: records dashboard, school results sheet, patient record, case-file tracker, AI WhatsApp conversation, website mockups.
- Build reusable device frames: `<LaptopFrame>`, `<PhoneFrame>`, `<BrowserFrame>`. Screens inside are HTML/Tailwind (crisp at any size, theme-aware) where possible; otherwise `next/image` AVIF/WebP screenshots.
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
│  │  └─ contact/page.tsx
│  ├─ actions/contact.ts          # Server Action
│  ├─ layout.tsx                  # Nunito, ThemeProvider, header/footer
│  ├─ globals.css                 # Tailwind v4 theme tokens
│  ├─ opengraph-image.tsx
│  ├─ sitemap.ts
│  └─ robots.ts
├─ components/
│  ├─ ui/                         # shadcn components
│  ├─ layout/ (header, footer, mobile-nav, theme-toggle, campaign-banner, whatsapp-fab)
│  ├─ sections/ (hero, problems, outcomes, solutions-grid, process, pricing, faq, cta-band)
│  ├─ frames/ (laptop-frame, phone-frame, browser-frame)
│  ├─ screens/ (records-dashboard, school-results, patient-record, case-tracker, ai-chat)
│  └─ motion/ (reveal, stagger, brick-build)
├─ content/ (pricing.ts, solutions.ts, faqs.ts, campaign.ts, site.ts)
├─ lib/ (utils.ts, validations.ts, whatsapp.ts)
├─ public/ (logo, favicons, og assets)
└─ proxy.ts                       # NOT middleware.ts
```

All copy lives in `content/*.ts` so text changes never touch components.

---

## 10. SEO, performance, accessibility

**SEO**
- Per-page `generateMetadata`, canonical URLs, Open Graph + Twitter cards (dynamic OG image with brand colours).
- JSON-LD: `Organization`, `LocalBusiness` (Abuja), `Service` per solution, `FAQPage`, `Offer` for plans.
- Target phrases: "school management software Nigeria", "clinic management system Nigeria", "law firm software Nigeria", "website design Abuja", "AI WhatsApp assistant for business".

**Performance (budgets)**
- Lighthouse ≥ 95 on mobile for Performance, Accessibility, Best Practices, SEO.
- LCP < 2.0 s on 4G, CLS < 0.05, JS per route < 150 KB gzip.
- Server Components by default; `"use client"` only for motion, theme toggle, forms, menus.
- Lazy-load below-the-fold motion; `next/image` with explicit sizes.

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
- [ ] Lighthouse mobile ≥ 95 across the board; no invented stats or testimonials anywhere.
