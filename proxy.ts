import { NextResponse, type NextRequest } from "next/server";
import { solutions } from "@/content/solutions";
import { caseStudies } from "@/content/work";

// With cacheComponents, pages stream from a prerendered shell, so a notFound() inside
// /solutions/[slug] or /work/[slug] arrives after the 200 status is sent (a "soft 404").
// Checking the slug here, before rendering starts, lets unknown slugs return a real 404.
const knownSlugs: Record<string, Set<string>> = {
  solutions: new Set(solutions.map((s) => s.slug)),
  work: new Set(caseStudies.filter((c) => c.published).map((c) => c.slug)),
};

// Matches nothing, so Next renders app/(site)/not-found.tsx with a 404 status.
const NOT_FOUND_PATH = "/__not-found";

function isUnknownSlug(pathname: string) {
  const match = /^\/(solutions|work)\/([^/]+)\/?$/.exec(pathname);
  if (!match) return false;
  try {
    return !knownSlugs[match[1]].has(decodeURIComponent(match[2]));
  } catch {
    return true; // malformed percent-encoding
  }
}

function withSecurityHeaders(response: NextResponse) {
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("X-Frame-Options", "SAMEORIGIN");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  return response;
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl;

  // Redirect www → apex
  if (url.hostname.startsWith("www.")) {
    url.hostname = url.hostname.replace(/^www\./, "");
    return NextResponse.redirect(url, 308);
  }

  if (isUnknownSlug(url.pathname)) {
    return withSecurityHeaders(NextResponse.rewrite(new URL(NOT_FOUND_PATH, request.url)));
  }

  return withSecurityHeaders(NextResponse.next());
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg|.*\\.(?:png|jpg|jpeg|svg|webp|avif)$).*)"],
};
