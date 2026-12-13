import {
  IntegrationLogoTile,
} from "@/features/brand/components/integrations/IntegrationLogoTile";
import { INTEGRATIONS } from "@/features/brand/constants/integrations-content";

/** Slow-scrolling strip of platform logos. */
export function IntegrationsMarquee() {
  const loop = [...INTEGRATIONS, ...INTEGRATIONS, ...INTEGRATIONS, ...INTEGRATIONS];

  return (
    <section aria-label="Platforms Sigma connects to" className="overflow-hidden bg-white py-12">
      <p className="landing-body mb-8 text-center text-sm font-medium uppercase tracking-[0.1em] text-[color:var(--landing-ledger-ink)]">
        Connects with the platforms you use
      </p>
      <div className="integrations-marquee-track flex w-max items-center gap-6">
        {loop.map((integration, index) => (
          <span key={`${integration.id}-${index}`} aria-hidden={index >= INTEGRATIONS.length}>
            <IntegrationLogoTile
              integration={integration}
              showName
              className="h-20 min-w-44 rounded-lg border border-[color:var(--landing-border)] px-6 shadow-none"
            />
          </span>
        ))}
      </div>
    </section>
  );
}
