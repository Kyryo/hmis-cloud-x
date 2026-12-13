"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { IntegrationLogoTile } from "@/features/brand/components/integrations/IntegrationLogoTile";
import { LandingPillLabel } from "@/features/brand/components/landing/LandingPillLabel";
import {
  INTEGRATION_CATEGORIES,
  INTEGRATIONS,
  type IntegrationCategoryId,
} from "@/features/brand/constants/integrations-content";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

type Filter = IntegrationCategoryId | "all";

const FILTERS: readonly { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  ...INTEGRATION_CATEGORIES,
];

function categoryLabel(id: IntegrationCategoryId) {
  return INTEGRATION_CATEGORIES.find((category) => category.id === id)?.label ?? id;
}

/** Full filterable directory of every integration. */
export function IntegrationsDirectory() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible =
    filter === "all" ? INTEGRATIONS : INTEGRATIONS.filter((item) => item.category === filter);

  return (
    <section className="bg-white px-[30px] py-16 sm:px-[42px] sm:py-24">
      <div className="mx-auto max-w-6xl">
        <LandingPillLabel>All integrations</LandingPillLabel>
        <h2 className="landing-display mt-6 max-w-[18ch] text-[clamp(1.5rem,2.51vw,2.09rem)] font-normal leading-[1.08] tracking-[-0.03em] text-[color:var(--landing-ink)] text-balance">
          The full list of what Sigma connects to
        </h2>

        <div role="tablist" aria-label="Filter integrations" className="mt-10 flex flex-wrap gap-2">
          {FILTERS.map((option) => (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={filter === option.id}
              onClick={() => setFilter(option.id)}
              className={cn(
                "landing-focus landing-body rounded-md px-4 py-2 text-sm font-medium transition-colors",
                filter === option.id
                  ? "bg-[color:var(--landing-ink)] text-white"
                  : "bg-[color:var(--landing-warm)] text-[color:var(--landing-ledger-ink)] hover:bg-[color:var(--landing-teal-tint)]",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <li
              key={item.id}
              className="group flex flex-col rounded-lg border border-[color:var(--landing-border)] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[color:var(--landing-teal)] hover:shadow-[0_18px_40px_-26px_rgba(31,42,36,0.4)]"
            >
              <IntegrationLogoTile
                integration={item}
                showName
                className="h-20 self-start rounded-lg bg-[color:var(--landing-warm)] px-6 shadow-none"
              />
              <p className="landing-body mt-6 text-[11px] font-semibold uppercase tracking-[0.1em] text-[color:var(--landing-teal)]">
                {categoryLabel(item.category)}
              </p>
              <h3 className="landing-body mt-2 text-lg font-semibold text-[color:var(--landing-ink)]">
                {item.name}
              </h3>
              <p className="landing-body mt-2 text-[0.9375rem] leading-[1.65] text-[color:var(--landing-ledger-ink)]">
                {item.summary}
              </p>
            </li>
          ))}
          <li>
            <Link
              href={ROUTES.contacts}
              className="landing-focus group flex h-full min-h-48 flex-col justify-between rounded-lg border border-dashed border-[color:var(--landing-teal)] bg-[color:var(--landing-teal-tint)] p-6 transition-colors hover:bg-white"
            >
              <span className="landing-body text-lg font-semibold text-[color:var(--landing-ink)]">
                Need another system?
              </span>
              <span className="landing-body inline-flex items-center gap-1.5 text-sm font-medium text-[color:var(--landing-ink)] underline underline-offset-4">
                Request an integration
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
