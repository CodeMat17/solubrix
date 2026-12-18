import { CampaignBanner } from "@/components/layout/campaign-banner";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { VisitTracker } from "@/components/layout/visit-tracker";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";
import { SmoothScroll } from "@/components/motion/smooth-scroll";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-full bg-primary px-5 py-3 font-extrabold text-primary-foreground focus:translate-y-0"
      >
        Skip to content
      </a>
      <CampaignBanner />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      <WhatsAppFab />
      <SmoothScroll />
      <VisitTracker />
    </>
  );
}
