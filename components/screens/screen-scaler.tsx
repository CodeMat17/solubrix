"use client";

import { useLayoutEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const cssCanScale = () => typeof CSS !== "undefined" && CSS.supports("scale", "calc(1px / 1px)");

/**
 * Renders a screen at a fixed design size and scales it to fit its frame,
 * so product UIs stay pixel-crisp HTML at any width.
 * Scaling is pure CSS (container units, see .screen-scaler in globals.css), so screens paint
 * before any JavaScript runs. Older browsers fall back to measuring here.
 */
export function ScreenScaler({
  width,
  height,
  className,
  children,
}: {
  width: number;
  height: number;
  className?: string;
  children: React.ReactNode;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = outer.current;
    const screen = inner.current;
    if (!el || !screen || cssCanScale()) return;
    const measure = () => {
      screen.style.transform = `scale(${el.clientWidth / width})`;
      screen.dataset.scaled = "";
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div
      ref={outer}
      className={cn("screen-scaler relative h-full w-full overflow-hidden", className)}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <div
        ref={inner}
        data-screen
        aria-hidden
        className="absolute top-0 left-0"
        style={{ width, height, "--screen-w": `${width}px` } as React.CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}
