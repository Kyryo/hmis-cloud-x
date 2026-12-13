import { CheckCheck, RefreshCw, Rocket, Scale, Wallet, Zap } from "lucide-react";

import { IntegrationsReveal } from "@/features/brand/components/integrations/IntegrationsReveal";
import {
  getIntegration,
  IntegrationLogoTile,
} from "@/features/brand/components/integrations/IntegrationLogoTile";
import { INTEGRATIONS_ACCOUNTING } from "@/features/brand/constants/integrations-content";

const STAGE_ICONS = [Wallet, RefreshCw, Scale] as const;
const BENEFIT_ICONS = [Rocket, CheckCheck, Zap] as const;

/** Dark section with a diagram of a visit posting to SAP or Baobix. */
export function IntegrationsAccounting() {
  const { title, description, event, stages, benefits } = INTEGRATIONS_ACCOUNTING;

  return (
    <section className="bg-white p-2.5">
      <div className="overflow-hidden rounded-lg bg-[color:var(--landing-teal)] px-6 py-20 sm:px-12 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <IntegrationsReveal className="mx-auto max-w-3xl text-center">
            <h2 className="landing-display text-[clamp(1.5rem,2.79vw,2.27rem)] font-normal leading-[1.08] tracking-[-0.03em] !text-white text-balance">
              {title}
            </h2>
            <p className="landing-body mt-6 text-base leading-[1.7] text-white/70">
              {description}
            </p>
          </IntegrationsReveal>

          <div className="mt-16 grid items-center gap-14 lg:grid-cols-[1fr_0.9fr]">
            <IntegrationsReveal>
              <div className="relative mx-auto max-w-xl py-4">
                <span aria-hidden="true" className="absolute left-1/2 top-6 size-[130%] -translate-x-1/2 rounded-full border border-white/10" />
                <span aria-hidden="true" className="absolute left-1/2 top-16 size-[100%] -translate-x-1/2 rounded-full border border-white/10" />

                <div className="relative grid grid-cols-2 gap-3">
                  {(["sap", "baobix"] as const).map((id) => (
                    <IntegrationLogoTile
                      key={id}
                      integration={getIntegration(id)}
                      className="h-24 rounded-md bg-white/95 px-8"
                    />
                  ))}
                </div>

                <span aria-hidden="true" className="relative mx-auto block h-12 w-px border-l border-dashed border-white/40" />

                <div className="relative mx-auto flex max-w-sm items-center gap-4 rounded-md bg-white/10 px-5 py-4 backdrop-blur">
                  <span className="flex size-10 items-center justify-center rounded-full bg-white text-[color:var(--landing-ink)]">
                    <Wallet className="size-4" aria-hidden="true" />
                  </span>
                  <span className="landing-body flex-1">
                    <span className="block text-sm font-medium text-white">{event.title}</span>
                    <span className="block text-xs text-white/60">{event.detail}</span>
                  </span>
                  <span className="rounded-full bg-emerald-300 px-3 py-1 text-xs font-semibold text-[color:var(--landing-ink)]">
                    {event.status}
                  </span>
                </div>

                <span aria-hidden="true" className="relative mx-auto block h-12 w-px border-l border-dashed border-white/40" />

                <ul className="relative grid grid-cols-3 gap-3 rounded-md bg-white/[0.07] p-3">
                  {stages.map((stage, index) => {
                    const Icon = STAGE_ICONS[index];
                    return (
                      <li
                        key={stage}
                        className="flex flex-col items-center gap-3 rounded bg-white/[0.06] px-2 py-6 text-center"
                      >
                        <span className="flex size-11 items-center justify-center rounded-lg bg-white text-[color:var(--landing-teal)]">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <span className="landing-body text-xs font-medium text-white sm:text-sm">{stage}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </IntegrationsReveal>

            <IntegrationsReveal delay={0.15}>
              <ul className="space-y-10">
                {benefits.map((benefit, index) => {
                  const Icon = BENEFIT_ICONS[index];
                  return (
                    <li key={benefit.title} className="flex gap-5">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-[color:var(--landing-teal)]">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="landing-body text-xl font-semibold text-white">{benefit.title}</h3>
                        <p className="landing-body mt-2 leading-[1.65] text-white/70">{benefit.description}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </IntegrationsReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
