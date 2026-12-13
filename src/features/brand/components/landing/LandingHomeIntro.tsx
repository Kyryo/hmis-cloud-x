import { LandingHero } from "@/features/brand/components/landing/LandingHero";
import { LandingPromise } from "@/features/brand/components/landing/LandingPromise";
import { LandingSystemAccordion } from "@/features/brand/components/landing/LandingSystemAccordion";
import { LandingQura } from "@/features/brand/components/landing/LandingQura";
import { LandingProcessSection } from "@/features/brand/components/landing/LandingProcessSection";

export function LandingHomeIntro() {
  return (
    <>
      <LandingHero />
      <LandingPromise />
      <LandingSystemAccordion />
      <LandingQura />
      <LandingProcessSection />
    </>
  );
}
