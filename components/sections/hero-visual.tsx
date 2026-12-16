import { Screen } from "@/components/screens/screen";

/**
 * The hero's product scene, assembled brick by brick in CSS (see globals.css):
 * laptop rises → dashboard panels → phone floats in → chat bubbles.
 * On large screens the phone drifts up a little faster than the laptop as you scroll.
 * Reduced motion: everything is simply there.
 */
export function HeroVisual() {
  return (
    <div data-hero-visual className="relative">
      <div data-laptop className="relative mx-auto w-full max-w-[1040px] lg:mr-[9%]">
        <Screen screen="records-dashboard" device="laptop" live />
      </div>
      <div
        data-phone-drift
        className="absolute right-0 -bottom-6 w-[30%] max-w-[250px] min-w-[120px] sm:-bottom-10 lg:right-[1%] lg:bottom-[-8%]"
      >
        <div data-phone>
          <Screen screen="ai-chat" device="phone" live />
        </div>
      </div>
    </div>
  );
}
