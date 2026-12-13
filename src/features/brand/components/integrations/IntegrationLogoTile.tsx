import { FlaskConical, Mail, type LucideIcon } from "lucide-react";
import Image from "next/image";

import {
  INTEGRATIONS,
  type IntegrationIcon,
  type IntegrationItem,
} from "@/features/brand/constants/integrations-content";
import { cn } from "@/lib/utils";

const ICONS: Record<IntegrationIcon, LucideIcon> = {
  flask: FlaskConical,
  mail: Mail,
};

export function getIntegration(id: string): IntegrationItem {
  const found = INTEGRATIONS.find((item) => item.id === id);
  if (!found) throw new Error(`Unknown integration: ${id}`);
  return found;
}

type IntegrationLogoTileProps = {
  integration: IntegrationItem;
  /** Tailwind size classes for the tile. */
  className?: string;
  /** Show the platform name beside icon-only integrations. */
  showName?: boolean;
};

/** White rounded tile holding a platform's brand logo (or a glyph). */
export function IntegrationLogoTile({
  integration,
  className,
  showName = false,
}: IntegrationLogoTileProps) {
  const Icon = integration.icon ? ICONS[integration.icon] : null;

  return (
    <span
      className={cn(
        "flex items-center justify-center gap-2 rounded-xl bg-white p-3 shadow-[0_10px_30px_-14px_rgba(15,23,42,0.45)]",
        className,
      )}
    >
      {integration.logo ? (
        <Image
          src={integration.logo.src}
          alt={integration.name}
          width={integration.logo.width}
          height={integration.logo.height}
          className="max-h-full w-auto max-w-full object-contain"
        />
      ) : Icon ? (
        <>
          <Icon className="size-1/2 text-[color:var(--landing-teal)]" aria-hidden="true" />
          <span className={showName ? "landing-body text-sm font-semibold text-[color:var(--landing-ink)]" : "sr-only"}>
            {integration.name}
          </span>
        </>
      ) : null}
    </span>
  );
}
