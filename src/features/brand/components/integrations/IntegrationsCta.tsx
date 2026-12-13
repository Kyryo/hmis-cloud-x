import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { INTEGRATIONS_CTA } from "@/features/brand/constants/integrations-content";

/** Flat dark closing call to action for integration requests. */
export function IntegrationsCta() {
  return (
    <section className="bg-white p-2.5">
      <div className="rounded-lg bg-[color:var(--landing-teal)] px-6 py-24 text-center sm:py-28">
        <h2 className="landing-display mx-auto max-w-[20ch] text-[clamp(1.5rem,2.65vw,2.27rem)] font-normal leading-[1.1] tracking-[-0.025em] !text-white text-balance">
          {INTEGRATIONS_CTA.title}
        </h2>
        <p className="landing-body mx-auto mt-6 max-w-[46ch] text-base leading-[1.7] text-white/70">
          {INTEGRATIONS_CTA.description}
        </p>
        <Link
          href={INTEGRATIONS_CTA.cta.href}
          className="landing-focus landing-btn-light group mt-10 inline-flex items-center gap-4 rounded-md py-2 pl-5 pr-2 text-[15px] font-semibold"
        >
          {INTEGRATIONS_CTA.cta.label}
          <span className="flex size-10 items-center justify-center rounded bg-[color:var(--landing-ink)] transition-transform duration-200 group-hover:translate-x-0.5">
            <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </section>
  );
}
