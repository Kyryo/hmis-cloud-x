import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { LANDING_FINAL_CTA } from "@/features/brand/constants/landing-home-content";

/** Flat dark closing call to action. */
export function LandingFinalCta() {
  return (
    <section className="bg-white p-2.5">
      <div className="rounded-lg bg-[color:var(--landing-teal)] px-6 py-24 text-center sm:py-32">
        <h2 className="landing-display mx-auto max-w-[20ch] whitespace-pre-line text-[clamp(1.5rem,2.65vw,2.27rem)] font-normal leading-[1.1] tracking-[-0.025em] !text-white text-balance">
          {LANDING_FINAL_CTA.title}
        </h2>
        <p className="landing-body mx-auto mt-6 max-w-[42ch] text-base leading-[1.7] text-white/70">
          {LANDING_FINAL_CTA.description}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={LANDING_FINAL_CTA.primaryCta.href}
            className="landing-focus landing-btn-light group inline-flex items-center gap-4 rounded-md py-2 pl-5 pr-2 text-[15px] font-semibold"
          >
            {LANDING_FINAL_CTA.primaryCta.label}
            <span className="flex size-10 items-center justify-center rounded bg-[color:var(--landing-ink)] transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </Link>
          <Link
            href={LANDING_FINAL_CTA.secondaryCta.href}
            className="landing-focus inline-flex min-h-12 items-center justify-center rounded-md border border-white/30 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
          >
            {LANDING_FINAL_CTA.secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
