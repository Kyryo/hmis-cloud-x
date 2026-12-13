import { IntegrationsAccounting } from "@/features/brand/components/integrations/IntegrationsAccounting";
import { IntegrationsCta } from "@/features/brand/components/integrations/IntegrationsCta";
import { IntegrationsDirectory } from "@/features/brand/components/integrations/IntegrationsDirectory";
import { IntegrationsEcosystem } from "@/features/brand/components/integrations/IntegrationsEcosystem";
import { IntegrationsHero } from "@/features/brand/components/integrations/IntegrationsHero";
import { IntegrationsMarquee } from "@/features/brand/components/integrations/IntegrationsMarquee";

export function BrandIntegrationsPage() {
  return (
    <>
      <IntegrationsHero />
      <IntegrationsMarquee />
      <IntegrationsEcosystem />
      <IntegrationsAccounting />
      <IntegrationsDirectory />
      <IntegrationsCta />
    </>
  );
}
