import Link from "next/link";
import { cn } from "@/lib/utils";

/** The gold "S" brick mark: two offset courses of brick forming an S. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8", className)} aria-hidden>
      <rect width="32" height="32" rx="9" className="fill-ink" />
      <g fill="#F2C14E">
        <rect x="9" y="4.4" width="15" height="3.6" rx="1" />
        <rect x="7" y="9.2" width="7" height="3.6" rx="1" />
        <rect x="15.2" y="9.2" width="9.8" height="3.6" rx="1" opacity=".22" />
        <rect x="9" y="14" width="14" height="3.6" rx="1" />
        <rect x="7" y="18.8" width="9.8" height="3.6" rx="1" opacity=".22" />
        <rect x="18" y="18.8" width="7" height="3.6" rx="1" />
        <rect x="8" y="23.6" width="15" height="3.6" rx="1" />
      </g>
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label="Solubrix home">
      <LogoMark />
      <span className="text-[1.2rem] font-black tracking-[-0.03em]">Solubrix</span>
    </Link>
  );
}
