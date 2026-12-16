"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { campaign } from "@/content/campaign";
import { cn } from "@/lib/utils";

/**
 * Thin top bar driven by content/campaign.ts. The date check runs in the browser,
 * so the banner switches itself off after `endsAt` even on a cached page.
 */
export function CampaignBanner() {
  // Rendered on the server when active (no layout shift); hidden in the browser once expired or dismissed.
  const [show, setShow] = useState<boolean>(campaign.active);

  useEffect(() => {
    const dismissed = sessionStorage.getItem(`campaign:${campaign.id}`) === "1";
    const live = Date.now() < new Date(campaign.endsAt).getTime();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads browser-only clock and storage
    if (!live || dismissed) setShow(false);
  }, []);

  if (!show) return null;

  return (
    <div
      className={cn(
        "relative z-50 text-sm font-bold",
        campaign.tone === "seasonal" ? "bg-destructive text-white dark:text-[#0b1f18]" : "bg-ink text-ink-foreground",
      )}
    >
      <div className="container-site flex min-h-10 items-center justify-center gap-3 py-2 pr-10 text-center">
        <span>{campaign.message}</span>
        <Link href={campaign.cta.href} className="whitespace-nowrap underline decoration-2 underline-offset-4 hover:no-underline">
          {campaign.cta.label} →
        </Link>
      </div>
      <button
        type="button"
        aria-label="Dismiss announcement"
        onClick={() => {
          sessionStorage.setItem(`campaign:${campaign.id}`, "1");
          setShow(false);
        }}
        className="absolute top-1/2 right-2 grid size-9 -translate-y-1/2 place-items-center rounded-full opacity-80 hover:opacity-100"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}
