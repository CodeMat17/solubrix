import { isPlaceholder, site } from "@/content/site";
import { getSolution } from "@/content/solutions";

export function whatsappHref(message: string) {
  const number = site.contact.whatsapp;
  if (isPlaceholder(number)) return "/contact";
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

/** A prefilled message that tells us which page the visitor was reading. */
export function messageForPath(pathname: string) {
  const solution = pathname.startsWith("/solutions/") ? getSolution(pathname.split("/")[2] ?? "") : undefined;
  if (solution) return `Hello Solubrix, I'm interested in ${solution.name.toLowerCase()}. Can we talk?`;
  if (pathname.startsWith("/pricing")) return "Hello Solubrix, I'd like to know which plan fits my organisation.";
  if (pathname.startsWith("/work")) return "Hello Solubrix, I saw your work and would like something similar.";
  if (pathname.startsWith("/contact")) return "Hello Solubrix, I'd like a quote.";
  return "Hello Solubrix, I'd like to talk about a project.";
}
