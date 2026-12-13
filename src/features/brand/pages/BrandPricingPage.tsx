import Link from "next/link";

import { ROUTES } from "@/constants/routes";

const POINTS = [
  {
    title: "Facility-sized plans",
    body: "Pricing depends on how your team works: locations, modules, claim volume, and whether occupational health is in scope.",
  },
  {
    title: "No surprise complexity",
    body: "We will walk through what is included, what optional support looks like, and how onboarding is handled for your rollout.",
  },
  {
    title: "Access through sales",
    body: "We provision your workspace after mapping the modules, sites, and support your facility needs.",
  },
] as const;

export function BrandPricingPage() {
  return (
    <>
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="mx-auto max-w-3xl px-6 text-center sm:px-10">
          <p className="landing-body text-sm font-semibold text-[color:var(--landing-teal)]">
            Pricing
          </p>
          <h1 className="landing-display mt-4 text-[clamp(1.67rem,3.62vw,2.96rem)] font-semibold leading-[1.05] tracking-[-0.05em] text-[color:var(--landing-ink)] text-balance">
            Talk to sales.
          </h1>
          <p className="landing-body mx-auto mt-6 max-w-[34rem] text-base leading-[1.7] text-[color:var(--landing-ledger-ink)] sm:text-lg">
            We do not publish a one-size plan page. Tell us about your facility
            and we will share pricing that matches how you deliver care, bill,
            claim, and collect.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={ROUTES.contacts}
              className="landing-focus landing-btn-primary inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 text-[15px] font-semibold"
            >
              Book a demo
            </Link>
            <a
              href="mailto:hello@sigmaconnect.org?subject=Sigma%20pricing"
              className="landing-focus landing-btn-secondary inline-flex min-h-12 items-center justify-center rounded-full border px-7 py-3 text-[15px] font-semibold"
            >
              Email sales
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-[color:var(--landing-border)] bg-[color:var(--landing-warm)] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {POINTS.map((point) => (
              <div key={point.title}>
                <h2 className="landing-display text-xl font-semibold tracking-[-0.02em] text-[color:var(--landing-ink)]">
                  {point.title}
                </h2>
                <p className="landing-body mt-3 text-sm leading-[1.7] text-[color:var(--landing-ledger-ink)] sm:text-base">
                  {point.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center sm:px-10">
          <p className="landing-body text-base leading-[1.7] text-[color:var(--landing-ledger-ink)]">
            Prefer email? Reach us at{" "}
            <a
              href="mailto:hello@sigmaconnect.org?subject=Sigma%20pricing"
              className="landing-focus font-semibold text-[color:var(--landing-teal)] underline-offset-4 hover:underline"
            >
              hello@sigmaconnect.org
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
