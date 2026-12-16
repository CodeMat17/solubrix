"use client";

import { useEffect, useState } from "react";

/** Starts at the build year (deterministic for prerender) and corrects itself in the browser. */
export function FooterYear() {
  const [year, setYear] = useState(2026);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the clock is browser-only
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
