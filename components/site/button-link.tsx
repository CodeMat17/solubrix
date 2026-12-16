import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonStyles = cva(
  "group/btn relative inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full font-extrabold whitespace-nowrap transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-out-brick outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_10px_24px_-12px_rgb(14_42_32/0.6)] hover:bg-[color-mix(in_srgb,var(--primary),var(--background)_12%)] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.35)]",
        ghost: "border border-border-strong bg-transparent text-foreground hover:border-foreground/40 hover:bg-foreground/[0.04]",
        ink: "bg-ink-foreground text-ink hover:bg-[#f2c14e]",
        "ghost-ink": "border border-white/25 text-ink-foreground hover:border-white/60 hover:bg-white/5",
        link: "min-h-0 rounded-none px-0 text-foreground link-underline",
      },
      size: {
        md: "h-11 px-5 text-[0.95rem]",
        lg: "h-13 px-7 text-base",
        sm: "h-10 min-h-10 px-4 text-sm",
      },
    },
    compoundVariants: [{ variant: "link", className: "h-auto px-0" }],
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type Props = VariantProps<typeof buttonStyles> & {
  href: string;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

export function ButtonLink({ href, variant, size, className, children, external, ...rest }: Props) {
  const cls = cn(buttonStyles({ variant, size }), className);
  if (external || href.startsWith("http")) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

/** Arrow that nudges right on hover of the parent button. */
export function Arrow() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className="transition-transform duration-300 ease-out-brick group-hover/btn:translate-x-0.5">
      <path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
