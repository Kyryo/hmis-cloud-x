import { ArrowRight } from "lucide-react";
import Link from "next/link";

import {
  getIntegration,
  IntegrationLogoTile,
} from "@/features/brand/components/integrations/IntegrationLogoTile";
import { LandingPillLabel } from "@/features/brand/components/landing/LandingPillLabel";
import {
  INTEGRATION_ORBIT,
  INTEGRATIONS_HERO,
} from "@/features/brand/constants/integrations-content";

const RINGS = {
  outer: { inset: "0%", spin: "integrations-orbit-slow" },
  inner: { inset: "21%", spin: "integrations-orbit-fast" },
} as const;

/** Flat dark hero: headline on the left, logos orbiting Sigma on the right. */
export function IntegrationsHero() {
  return (
    <section className="px-2.5 pb-2.5 pt-[5.75rem]">
      <div className="relative overflow-hidden rounded-lg bg-[color:var(--landing-teal)]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 sm:px-12 lg:min-h-[calc(100dvh-6.5rem)] lg:grid-cols-[1fr_1.05fr] lg:py-12">
          <div>
            <LandingPillLabel tone="dark">{INTEGRATIONS_HERO.eyebrow}</LandingPillLabel>
            <h1 className="landing-display mt-6 max-w-[14ch] text-[clamp(1.74rem,3.9vw,3.31rem)] font-normal leading-[1.02] tracking-[-0.03em] !text-white text-balance">
              {INTEGRATIONS_HERO.title}
            </h1>
            <p className="landing-body mt-6 max-w-[48ch] text-base leading-[1.7] text-white/70">
              {INTEGRATIONS_HERO.description}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href={INTEGRATIONS_HERO.primaryCta.href}
                className="landing-focus landing-btn-light group inline-flex items-center gap-4 self-start rounded-md py-2 pl-5 pr-2 text-[15px] font-semibold"
              >
                {INTEGRATIONS_HERO.primaryCta.label}
                <span className="flex size-10 items-center justify-center rounded bg-[color:var(--landing-ink)] transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
              <Link
                href={INTEGRATIONS_HERO.secondaryCta.href}
                className="landing-focus inline-flex min-h-12 items-center self-start rounded-md border border-white/30 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                {INTEGRATIONS_HERO.secondaryCta.label}
              </Link>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[34rem]" aria-hidden="true">
            {(["outer", "inner"] as const).map((ring) => (
              <div
                key={ring}
                style={{ inset: RINGS[ring].inset }}
                className="absolute rounded-full border border-white/15"
              />
            ))}
            <div className="absolute inset-[38%] rounded-full bg-white shadow-[0_0_0_18px_rgba(255,255,255,0.12),0_0_80px_rgba(255,255,255,0.25)]" />
            <span className="landing-display absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-[color:var(--landing-teal)] sm:text-2xl">
              Sigma
            </span>

            {(["outer", "inner"] as const).map((ring) => (
              <div
                key={`${ring}-nodes`}
                style={{ inset: RINGS[ring].inset }}
                className={`absolute ${RINGS[ring].spin}`}
              >
                {INTEGRATION_ORBIT.filter((node) => node.ring === ring).map((node) => (
                  <div
                    key={node.id}
                    style={{ transform: `rotate(${node.angle}deg)` }}
                    className="absolute inset-0"
                  >
                    <div
                      style={{ transform: `translate(-50%, -50%) rotate(${-node.angle}deg)` }}
                      className="absolute left-1/2 top-0"
                    >
                      <div className={`${RINGS[ring].spin}-counter`}>
                        <IntegrationLogoTile
                          integration={getIntegration(node.id)}
                          className="h-14 w-20 sm:h-16 sm:w-28"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
