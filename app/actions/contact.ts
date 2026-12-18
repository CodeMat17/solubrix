"use server";

import { headers } from "next/headers";
import { site } from "@/content/site";
import { quoteSchema, type QuoteInput } from "@/lib/validations";

export type QuoteResult =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Partial<Record<keyof QuoteInput, string>> };

// Simple in-memory rate limit: 5 submissions per IP per 10 minutes.
// Best effort only on Cloudflare Workers: each isolate keeps its own map and isolates
// are recycled, so for a hard limit use a Workers Rate Limiting binding or KV.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

function escape(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function submitQuote(input: QuoteInput): Promise<QuoteResult> {
  const parsed = quoteSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof QuoteInput, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof QuoteInput;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { ok: false, error: "Please check the highlighted fields.", fieldErrors };
  }

  const data = parsed.data;
  // Honeypot filled: pretend success, send nothing.
  if (data.website) return { ok: true };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return { ok: false, error: "Too many requests from this connection. Please try again in a few minutes, or chat with us on WhatsApp." };
  }

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Organisation", data.organisation],
    ["Sector", data.sector],
    ["Budget", data.budget],
    ["Preferred contact", data.preferred],
    ["Phone / email", data.reach],
    ["Source", data.context || "Unknown"],
    ["What's hurting most", data.pain],
  ];

  const apiKey = process.env.RESEND_API_KEY;
  // Quote requests go to the official inbox; CONTACT_TO_EMAIL can override it (e.g. for testing).
  const to = process.env.CONTACT_TO_EMAIL || site.contact.email;
  const from = process.env.CONTACT_FROM_EMAIL || "Solubrix Website <website@solubrix.com>";

  if (!apiKey) {
    // Not configured yet (e.g. local dev): log so nothing is lost, and still confirm to the visitor.
    console.warn("[quote] RESEND_API_KEY not set. Submission:", Object.fromEntries(rows));
    return { ok: true };
  }

  const html = `<h2>New quote request</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><b>${escape(k)}</b></td><td>${escape(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.reach.includes("@") ? data.reach : undefined,
        subject: `Quote request: ${data.organisation} (${data.sector})`,
        html,
        text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}`);
  } catch (err) {
    console.error("[quote] send failed", err);
    return { ok: false, error: "We couldn't send your request just now. Please try again, or chat with us on WhatsApp." };
  }

  return { ok: true };
}
