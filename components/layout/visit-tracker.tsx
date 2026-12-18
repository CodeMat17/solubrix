"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { recordVisit } from "@/lib/visit";

/** Remembers how the visitor arrived and the last page they read, for quote emails. Renders nothing. */
export function VisitTracker() {
  const pathname = usePathname();
  useEffect(() => recordVisit(pathname), [pathname]);
  return null;
}
