import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { isPlaceholder, site } from "@/content/site";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Solubrix | AI agents, workflow automation, management systems & mobile apps in Nigeria",
    template: "%s | Solubrix",
  },
  description: site.description,
  applicationName: "Solubrix",
  openGraph: {
    type: "website",
    siteName: "Solubrix",
    locale: "en_NG",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f2" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1f18" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#org`,
      name: site.name,
      url: site.url,
      slogan: site.tagline,
      description: site.description,
      founder: { "@type": "Person", name: site.founder.name, jobTitle: site.founder.role },
      logo: `${site.url}/icon.svg`,
      areaServed: { "@type": "Country", name: "Nigeria" },
      knowsAbout: [
        "AI agents for customer service on WhatsApp",
        "AI agents and document automation",
        "Workflow automation and API integrations",
        "School management systems",
        "Clinic and hospital records systems",
        "Law firm case management",
        "Government records and staff management",
        "Cooperative society software",
        "Mobile app development for Android and iOS",
        "Premium website development",
      ],
      sameAs: site.socials.map((s) => s.href).filter((href) => !isPlaceholder(href)),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: site.url,
      inLanguage: "en-NG",
      publisher: { "@id": `${site.url}/#org` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#business`,
      name: site.name,
      url: site.url,
      areaServed: "NG",
      priceRange: "₦80,000–₦250,000+",
      address: { "@type": "PostalAddress", addressLocality: "Abuja", addressCountry: "NG" },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG" className={nunito.variable} suppressHydrationWarning>
      <head>
        {/* Lets CSS hide [data-reveal] content only when JS will animate it in. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-dvh">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
