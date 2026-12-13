import { Check } from "lucide-react";
import Image from "next/image";

import { IntegrationsReveal } from "@/features/brand/components/integrations/IntegrationsReveal";
import {
  getIntegration,
  IntegrationLogoTile,
} from "@/features/brand/components/integrations/IntegrationLogoTile";
import { LANDING_PHOTOS } from "@/features/brand/constants/landing-media";
import { INTEGRATIONS_ECOSYSTEM } from "@/features/brand/constants/integrations-content";

/** Three-column layout: story and stats, photo with a logo chain, benefits. */
export function IntegrationsEcosystem() {
  const { title, heading, description, stats, chain, points } = INTEGRATIONS_ECOSYSTEM;

  return (
    <section className="bg-white px-[30px] py-16 sm:px-[42px] sm:py-24">
      <div className="mx-auto max-w-7xl">
        <IntegrationsReveal>
          <h2 className="landing-display mx-auto max-w-[22ch] text-center text-[clamp(1.5rem,2.79vw,2.27rem)] font-normal leading-[1.08] tracking-[-0.03em] text-[color:var(--landing-ink)] text-balance">
            {title}
          </h2>
        </IntegrationsReveal>

        <div className="mt-16 grid items-stretch gap-12 lg:grid-cols-[1fr_0.9fr_1fr] lg:gap-16">
          <IntegrationsReveal className="flex flex-col justify-between gap-12">
            <div>
              <h3 className="landing-display max-w-[14ch] text-[1.9rem] font-normal leading-[1.15] tracking-[-0.02em] text-[color:var(--landing-ink)]">
                {heading}
              </h3>
              <p className="landing-body mt-5 max-w-[42ch] leading-[1.7] text-[color:var(--landing-ledger-ink)]">
                {description}
              </p>
            </div>
            <dl className="flex gap-12">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="landing-display text-4xl font-normal tracking-[-0.03em] text-[color:var(--landing-ink)]">
                    {stat.value}
                  </dt>
                  <dd className="landing-body mt-2 text-sm text-[color:var(--landing-ledger-ink)]">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </IntegrationsReveal>

          <IntegrationsReveal delay={0.1}>
            <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-lg lg:max-w-none">
              <Image
                src={LANDING_PHOTOS.facilityOverview.src}
                alt={LANDING_PHOTOS.facilityOverview.alt}
                fill
                sizes="(min-width: 1024px) 30vw, 90vw"
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-[color:var(--landing-ink)]/15" />
              <div className="absolute inset-x-0 top-10 bottom-0 flex flex-col items-center gap-7">
                <span aria-hidden="true" className="absolute bottom-0 top-8 w-px bg-white/80" />
                {chain.map((id) => (
                  <IntegrationLogoTile
                    key={id}
                    integration={getIntegration(id)}
                    className="relative h-16 w-32 rounded-2xl px-4 py-3 sm:h-[4.5rem] sm:w-36"
                  />
                ))}
              </div>
            </div>
          </IntegrationsReveal>

          <IntegrationsReveal delay={0.2} className="flex flex-col justify-center">
            <ul className="space-y-9">
              {points.map((point) => (
                <li key={point.title}>
                  <div className="flex items-center gap-3">
                    <span className="flex size-6 items-center justify-center rounded-full bg-[color:var(--landing-ink)] text-white">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    <h3 className="landing-body text-[1.1rem] font-medium text-[color:var(--landing-ink)]">
                      {point.title}
                    </h3>
                  </div>
                  <p className="landing-body mt-3 pl-9 leading-[1.65] text-[color:var(--landing-ledger-ink)]">
                    {point.description}
                  </p>
                </li>
              ))}
            </ul>
          </IntegrationsReveal>
        </div>
      </div>
    </section>
  );
}
