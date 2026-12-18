"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { nav } from "@/content/site";
import { solutions } from "@/content/solutions";
import { Logo } from "@/components/site/logo";
import { ButtonLink } from "@/components/site/button-link";
import { cn } from "@/lib/utils";
import { ThemeSwitch } from "./theme-toggle";
import { MobileNav } from "./mobile-nav";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mega-menu when the route changes (adjusting state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const open = () => {
    window.clearTimeout(closeTimer.current);
    setMenuOpen(true);
  };
  const close = () => {
    closeTimer.current = window.setTimeout(() => setMenuOpen(false), 120);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || menuOpen
          ? "border-b bg-background/80 backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent",
      )}
    >
      <div className="container-site flex h-[68px] items-center gap-6">
        <Logo />

        <nav aria-label="Main" className="ml-6 hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            if (item.href === "/solutions") {
              return (
                <div key={item.href} className="relative" onMouseEnter={open} onMouseLeave={close}>
                  <button
                    type="button"
                    aria-expanded={menuOpen}
                    aria-controls="solutions-menu"
                    onClick={() => setMenuOpen((v) => !v)}
                    className={cn(
                      "flex h-11 items-center gap-1 rounded-full px-3.5 text-[0.95rem] font-bold text-muted-foreground transition-colors hover:text-foreground",
                      (active || menuOpen) && "text-foreground",
                    )}
                  >
                    Solutions
                    <ChevronDown
                      className={cn("size-3.5 transition-transform duration-300", menuOpen && "rotate-180")}
                      strokeWidth={2.5}
                    />
                  </button>
                </div>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-11 items-center rounded-full px-3.5 text-[0.95rem] font-bold text-muted-foreground transition-colors hover:text-foreground",
                  active && "text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <ThemeSwitch className="hidden sm:grid" />
          <ButtonLink href="/contact" size="sm" className="hidden sm:inline-flex">
            Get a quote
          </ButtonLink>
          <MobileNav />
        </div>
      </div>

      {/* Solutions mega-menu */}
      <div
        id="solutions-menu"
        onMouseEnter={open}
        onMouseLeave={close}
        className={cn(
          "absolute inset-x-0 top-full hidden border-b bg-background/95 backdrop-blur-xl transition-[opacity,transform] duration-300 ease-out-brick lg:block",
          menuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <div className="container-site grid grid-cols-12 gap-8 py-10">
          <div className="col-span-3 border-r pr-8">
            <p className="text-eyebrow">Solutions</p>
            <p className="mt-3 text-[1.35rem] leading-snug font-black tracking-tight">
              The AI, automation, systems and mobile apps that run your work. A premium website out front.
            </p>
            <Link
              href="/solutions"
              className="link-underline mt-5 inline-block text-sm font-extrabold"
              tabIndex={menuOpen ? 0 : -1}
            >
              See all solutions →
            </Link>
          </div>
          <ul className="col-span-9 grid grid-cols-3 gap-x-6 gap-y-1">
            {solutions.map((s, i) => (
              <li key={s.slug}>
                <Link
                  href={`/solutions/${s.slug}`}
                  tabIndex={menuOpen ? 0 : -1}
                  className="group block rounded-2xl p-4 transition-colors hover:bg-muted"
                >
                  <span className="text-meta">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-1.5 block font-extrabold">{s.name}</span>
                  <span className="mt-1 block text-sm leading-snug text-muted-foreground">{s.outcome}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
