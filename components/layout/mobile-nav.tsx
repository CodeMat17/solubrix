"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

// The dialog (and its UI library) is only downloaded when the menu is first opened.
const MobileMenu = dynamic(() => import("./mobile-menu"), { ssr: false });

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          setLoaded(true);
          setOpen(true);
        }}
        // Start fetching the menu as soon as the visitor shows intent.
        onPointerEnter={() => void import("./mobile-menu")}
        onFocus={() => void import("./mobile-menu")}
        className="grid size-11 place-items-center rounded-full text-foreground hover:bg-foreground/5 lg:hidden"
      >
        <Menu className="size-5" strokeWidth={2.2} />
      </button>
      {loaded && <MobileMenu open={open} onOpenChange={setOpen} returnFocus={trigger} />}
    </>
  );
}
