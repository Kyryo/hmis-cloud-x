import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import { LandingPillLabel } from "@/features/brand/components/landing/LandingPillLabel";
import { LANDING_WHY_SIGMA } from "@/features/brand/constants/landing-home-content";
import { LANDING_PROOF_STATS } from "@/features/brand/constants/landing-tokens";

/** Pill label, large statement, then a tinted stat card beside a dark card. */
export function LandingAboutStats() {
  const stat = LANDING_PROOF_STATS[0];

  return (
    <section className="bg-white px-5 pb-24 pt-8 sm:pb-32">
      <div className="mx-auto max-w-5xl text-center">
        <LandingPillLabel>About</LandingPillLabel>
        <p className="landing-display mx-auto mt-8 max-w-[26ch] text-[clamp(1.31rem,2.02vw,1.67rem)] font-normal leading-[1.25] tracking-[-0.02em] text-balance">
          {LANDING_WHY_SIGMA.closing}
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-4xl gap-4 md:grid-cols-2">
        <div className="relative flex min-h-[27rem] flex-col justify-between overflow-hidden rounded-xl bg-[color:var(--landing-teal-tint)] p-8">
          <p className="landing-body max-w-[22ch] text-[15px] leading-[1.6] text-[color:var(--landing-ledger-ink)]">
            Clinics, hospitals and occupational health teams run their day on
            one connected record.
          </p>
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            className="absolute bottom-0 right-0 h-48 w-48 text-[color:var(--landing-teal)]/50"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <path d="M40 40 V150 H100 C150 150 170 100 200 60" />
          </svg>
          <div className="relative">
            <p className="landing-display text-[3.75rem] font-normal leading-none tracking-[-0.03em]">
              {stat.value}
            </p>
            <p className="landing-body mt-2 text-lg text-[color:var(--landing-ledger-ink)]">
              {stat.label}
            </p>
          </div>
        </div>

        <div className="relative flex min-h-[27rem] flex-col justify-between overflow-hidden rounded-xl bg-[color:var(--landing-teal)] p-8 shadow-xl">
          <Link
            href={ROUTES.about}
            aria-label="Read more about Sigma Health"
            className="landing-focus flex size-14 items-center justify-center self-end rounded-md bg-white text-[color:var(--landing-ink)] transition-colors hover:bg-[color:var(--landing-teal-hover)]"
          >
            <ArrowUpRight className="size-6" aria-hidden="true" />
          </Link>
          <p className="landing-body max-w-[26ch] text-[15px] leading-[1.7] text-white/75">
            {LANDING_WHY_SIGMA.paragraphs.join(" ")}
          </p>
        </div>
      </div>
    </section>
  );
}
