import { faqs } from "@/content/faqs";
import { formatNaira, plans } from "@/content/pricing";
import { isPlaceholder, site } from "@/content/site";
import { solutions } from "@/content/solutions";
import { fillTerms } from "@/lib/terms";

/**
 * /llms.txt: a plain-Markdown summary of the site for AI assistants and answer engines
 * (the llmstxt.org convention). Built from the same content files as the pages, so it stays in step.
 */

export function GET() {
  const contact = [
    !isPlaceholder(site.contact.email) && `- Email: ${site.contact.email}`,
    !isPlaceholder(site.contact.phone) && `- Phone: ${site.contact.phone}`,
    `- Quote form: ${site.url}/contact`,
    `- Hours: ${site.contact.hours}`,
  ].filter(Boolean);

  const body = `# ${site.name}

> ${site.description}

${site.name} is a software studio based in Abuja, Nigeria, founded by ${site.founder.name} (${site.founder.bio.replace(/\.$/, "")}). It builds AI agents that answer customers on WhatsApp day and night and process documents, workflow automation and integrations that connect payments, banks and business software, management systems (records, results, patients, cases, staff, members), and Android and iPhone apps for customers and field staff. Premium website development sits on top of that work. Prices are fixed and agreed before work starts.

## Solutions

${solutions.map((s) => `- [${s.name}](${site.url}/solutions/${s.slug}): ${s.outcome}`).join("\n")}

## Pricing (one-off build, in Nigerian Naira)

${plans.map((p) => `- ${p.name}: ${formatNaira(p.price)}. ${p.promise} Best for: ${p.bestFor} Includes: ${p.includes.join(", ")}.`).join("\n")}

Full details: ${site.url}/pricing

## Frequently asked questions

${faqs.map((f) => `### ${f.q}\n\n${fillTerms(f.a)}`).join("\n\n")}

## Contact

${contact.join("\n")}

## Pages

- [Home](${site.url}/)
- [Solutions](${site.url}/solutions)
- [Pricing](${site.url}/pricing)
- [Work](${site.url}/work)
- [About](${site.url}/about)
- [Contact](${site.url}/contact)
`;

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
