"use client";

import type { RefObject } from "react";
import Link from "next/link";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { nav } from "@/content/site";
import { solutions } from "@/content/solutions";
import { ButtonLink } from "@/components/site/button-link";
import { whatsappHref } from "@/lib/whatsapp";
import { ThemeToggle } from "./theme-toggle";

/** The mobile menu panel. Loaded on demand by MobileNav the first time the menu opens. */
export default function MobileMenu({
  open,
  onOpenChange,
  returnFocus,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  returnFocus: RefObject<HTMLButtonElement | null>;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent finalFocus={returnFocus} side="right" className="w-full gap-0 bg-background p-0 sm:max-w-md" data-lenis-prevent>
        <div className="flex h-[68px] items-center border-b px-5">
          <SheetTitle className="text-eyebrow">Menu</SheetTitle>
        </div>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
          <ul>
            {nav
              .filter((n) => n.href !== "/solutions")
              .map((item) => (
                <li key={item.href} className="border-b">
                  <Link href={item.href} className="flex min-h-14 items-center text-2xl font-black tracking-tight">
                    {item.label}
                  </Link>
                </li>
              ))}
          </ul>
          <p className="text-eyebrow mt-8">Solutions</p>
          <ul className="mt-2">
            {solutions.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/solutions/${s.slug}`}
                  className="flex min-h-12 items-center justify-between text-lg font-bold text-muted-foreground hover:text-foreground"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-3 border-t p-5">
          <ButtonLink href="/contact" size="lg" className="w-full">
            Get a quote
          </ButtonLink>
          <ButtonLink href={whatsappHref("Hello Solubrix, I'd like to talk about a project.")} variant="ghost" size="lg" className="w-full">
            Chat on WhatsApp
          </ButtonLink>
          <div className="flex items-center justify-between pt-2">
            <span className="text-meta">Theme</span>
            <ThemeToggle />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
