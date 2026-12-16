"use client";

import { usePathname } from "next/navigation";
import { messageForPath, whatsappHref } from "@/lib/whatsapp";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.92 9.92 0 1 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.07.89.9-3-.2-.31a8.22 8.22 0 1 1 6.86 3.75Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06a6.73 6.73 0 0 1-3.36-2.94c-.25-.44.25-.4.72-1.34.08-.16.04-.3-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.48a.92.92 0 0 0-.66.31 2.78 2.78 0 0 0-.87 2.07 4.83 4.83 0 0 0 1.01 2.56 11.05 11.05 0 0 0 4.23 3.74c1.57.68 2.19.74 2.98.62.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

/** Bottom-right WhatsApp button with a message that matches the page. */
export function WhatsAppFab() {
  const pathname = usePathname();
  const href = whatsappHref(messageForPath(pathname));
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label={external ? "Chat with us on WhatsApp" : "Chat with us"}
      className="group fixed right-4 bottom-4 z-40 flex h-14 items-center gap-2 rounded-full bg-ink pr-5 pl-4 text-ink-foreground shadow-[0_18px_40px_-14px_rgb(7_21_16/0.7)] ring-1 ring-white/10 transition-transform duration-300 hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
    >
      <span className="relative grid size-8 place-items-center rounded-full bg-[#25d366] text-[#0b1f18]">
        <WhatsAppIcon className="size-[18px]" />
        <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-[#f2c14e] ring-2 ring-ink" aria-hidden />
      </span>
      <span className="text-sm font-extrabold">Chat with us</span>
    </a>
  );
}
