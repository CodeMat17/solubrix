import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { solutions } from "@/content/solutions";
import { publishedWork } from "@/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/solutions", "/pricing", "/work", "/about", "/contact", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, priority: p === "" ? 1 : 0.8 })),
    ...solutions.map((s) => ({ url: `${site.url}/solutions/${s.slug}`, priority: 0.9 })),
    ...publishedWork.map((c) => ({ url: `${site.url}/work/${c.slug}`, priority: 0.6 })),
  ];
}
