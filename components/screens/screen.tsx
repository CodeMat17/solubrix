import Image from "next/image";
import type { ScreenKey } from "@/content/solutions";
import { Device } from "@/components/frames/device";
import { AiChat } from "./ai-chat";
import { CaseTracker } from "./case-tracker";
import { MembersLedger } from "./members-ledger";
import { MobileApp } from "./mobile-app";
import { PatientRecord } from "./patient-record";
import { RecordsDashboard } from "./records-dashboard";
import { SchoolResults } from "./school-results";
import { ScreenScaler } from "./screen-scaler";
import { StaffRegistry } from "./staff-registry";
import { WebsiteMock } from "./website-mock";

const screens: Record<ScreenKey, { el: () => React.ReactNode; label: string }> = {
  "records-dashboard": { el: RecordsDashboard, label: "Business dashboard showing collections, orders and recent activity" },
  "school-results": { el: SchoolResults, label: "School result sheet with scores, grades and positions" },
  "patient-record": { el: PatientRecord, label: "Clinic patient record with allergies, vitals, prescriptions and visit history" },
  "case-tracker": { el: CaseTracker, label: "Law firm case tracker with court diary and matters" },
  "staff-registry": { el: StaffRegistry, label: "Government staff registry with nominal roll and file movement trail" },
  "ai-chat": { el: AiChat, label: "AI assistant answering a customer on WhatsApp late at night" },
  website: { el: WebsiteMock, label: "A premium business website designed by Solubrix" },
  "members-ledger": { el: MembersLedger, label: "Cooperative ledger with savings and loan balances" },
  "mobile-app": { el: MobileApp, label: "A branded customer mobile app with live delivery tracking and a wallet" },
};

/** Screens designed for a phone (360×760) rather than a laptop or browser (1100×688). */
export const phoneScreens: ReadonlySet<ScreenKey> = new Set<ScreenKey>(["ai-chat", "mobile-app"]);

/** Fictional client addresses shown in the browser bar. */
const urls: Partial<Record<ScreenKey, string>> = {
  website: "korainteriors.ng",
  "school-results": "portal.greenfieldacademy.ng",
  "case-tracker": "chambers.belloadamu.ng",
  "patient-record": "records.cedarclinic.ng",
  "staff-registry": "registry.sampleagency.gov.ng",
  "members-ledger": "unitycoop.ng",
  "records-dashboard": "app.bluegate.ng",
};

/**
 * A product screen in its device frame.
 * `live`: the screen is real HTML (used in the home hero, where it is built brick by brick).
 * Otherwise it is a pre-rendered image of that same screen, one per theme, which keeps pages
 * light to lay out and hydrate. Images live in public/screens/<key>-light|dark.png.
 */
export function Screen({
  screen,
  device,
  className,
  live = false,
  eager = false,
}: {
  screen: ScreenKey;
  device: "laptop" | "phone" | "browser";
  className?: string;
  live?: boolean;
  /** Above the fold: load the image straight away instead of lazily. */
  eager?: boolean;
}) {
  const { el: El, label } = screens[screen];
  const size = device === "phone" ? { width: 360, height: 760 } : { width: 1100, height: 688 };
  return (
    <div role="img" aria-label={label} className={className}>
      <Device device={device} url={urls[screen]} className={device === "phone" ? "w-full" : undefined}>
        {live ? (
          <ScreenScaler {...size}>
            <El />
          </ScreenScaler>
        ) : (
          <ScreenImage screen={screen} {...size} eager={eager} sizes={device === "phone" ? "250px" : "(min-width: 1024px) 800px, 100vw"} />
        )}
      </Device>
    </div>
  );
}

function ScreenImage({
  screen,
  width,
  height,
  sizes,
  eager,
}: {
  screen: ScreenKey;
  width: number;
  height: number;
  sizes: string;
  eager: boolean;
}) {
  const loading = eager ? "eager" : "lazy";
  return (
    <div className="relative w-full" style={{ aspectRatio: `${width} / ${height}` }}>
      <Image src={`/screens/${screen}-light.png`} alt="" fill sizes={sizes} loading={loading} className="object-cover object-top-left dark:hidden" />
      <Image src={`/screens/${screen}-dark.png`} alt="" fill sizes={sizes} loading={loading} className="hidden object-cover object-top-left dark:block" />
    </div>
  );
}

/**
 * Frameless crop of a screen for cards and thumbnails.
 * Thumbnails are pre-rendered images of the live screens (public/screens/*-light|dark.png),
 * one per theme, so a grid of cards stays light: no hundreds of extra DOM nodes to lay out and hydrate.
 * To refresh them after changing a screen, capture each one again at its design size.
 */
export function ScreenThumb({ screen, className }: { screen: ScreenKey; className?: string }) {
  const { label } = screens[screen];
  const phone = phoneScreens.has(screen);
  const width = phone ? 360 : 1100;
  const height = phone ? 760 : 688;
  const sizes = phone ? "230px" : "(min-width: 1024px) 560px, 90vw";
  return (
    <div
      className={
        "overflow-hidden border border-border-strong bg-background " +
        (phone ? "rounded-t-[1.6rem] border-b-0 " : "rounded-tl-xl border-r-0 border-b-0 ") +
        (className ?? "")
      }
    >
      <Image src={`/screens/${screen}-light.png`} alt={label} width={width} height={height} sizes={sizes} className="block h-auto w-full dark:hidden" />
      <Image src={`/screens/${screen}-dark.png`} alt={label} width={width} height={height} sizes={sizes} className="hidden h-auto w-full dark:block" />
    </div>
  );
}
