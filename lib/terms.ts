import { isPlaceholder, site } from "@/content/site";

const fallbacks: Record<string, string> = {
  "[PAYMENT_TERMS]": "agreed in writing before we start",
  "[HOSTING_RENEWAL_TERMS]": "included in your written quote",
};

/** Swap term placeholders in copy for real terms, or a neutral line until they are set. */
export function fillTerms(text: string) {
  return text
    .replace("[PAYMENT_TERMS]", isPlaceholder(site.terms.payment) ? fallbacks["[PAYMENT_TERMS]"] : site.terms.payment)
    .replace(
      "[HOSTING_RENEWAL_TERMS]",
      isPlaceholder(site.terms.hosting) ? fallbacks["[HOSTING_RENEWAL_TERMS]"] : site.terms.hosting,
    );
}

/** "[X months] support" until the real period is set. */
export function supportLabel(value: string) {
  return isPlaceholder(value) ? "Support period included" : value;
}
