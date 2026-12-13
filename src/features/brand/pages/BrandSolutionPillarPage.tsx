import Image from "next/image";
import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import { BrandSplitHero } from "@/features/brand/components/landing/BrandSplitHero";
import type { SolutionPillarContent } from "@/features/brand/content/solution-pillars";
import { buildBreadcrumbSchema } from "@/features/brand/seo/build-brand-schema";
import { JsonLd } from "@/features/brand/seo/json-ld";

export function BrandSolutionPillarPage({
  content,
}: {
  content: SolutionPillarContent;
}) {
  const secondary = content.related.find((link) => link.href !== ROUTES.contacts);
  const path = `/solutions/${content.slug}`;
  const pageName = content.eyebrow.replace(/^Solutions ·\s*/, "");

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: ROUTES.home },
          { name: "Solutions", path: ROUTES.solutions },
          { name: pageName, path },
        ])}
      />
      <BrandSplitHero
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
        src={content.image}
        alt={content.imageAlt}
        imageClassName={content.imageClassName}
        actions={
          <>
            <Link
              href={ROUTES.contacts}
              className="landing-focus landing-btn-primary inline-flex min-h-11 items-center justify-center rounded-full px-7 py-3 text-sm font-semibold"
            >
              Book a demo
            </Link>
            {secondary ? (
              <Link
                href={secondary.href}
                className="landing-focus landing-btn-secondary inline-flex min-h-11 items-center justify-center rounded-full border px-7 py-3 text-sm font-semibold"
              >
                {secondary.label}
              </Link>
            ) : null}
          </>
        }
      />

      <section className="border-t border-[color:var(--landing-border)] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
          <h2 className="landing-display text-[clamp(1.15rem,1.67vw,1.29rem)] font-semibold tracking-[-0.03em] text-[color:var(--landing-ink)]">
            What is {pageName} in Sigma HMIS?
          </h2>
          <p className="landing-body mt-4 max-w-[46rem] text-base leading-[1.7] text-[color:var(--landing-ledger-ink)] sm:text-lg">
            {content.description}
          </p>
        </div>
      </section>

      <section className="border-t border-[color:var(--landing-border)] bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 sm:px-10 md:grid-cols-2 md:items-start lg:px-12">
          <div>
            <h2 className="landing-display max-w-[14ch] text-[clamp(1.48rem,2.23vw,1.81rem)] font-semibold tracking-[-0.04em] text-[color:var(--landing-ink)]">
              What this looks like in Sigma
            </h2>
            <p className="landing-body mt-4 max-w-[34rem] text-base leading-[1.7] text-[color:var(--landing-ledger-ink)]">
              Capabilities map to outcomes your team can run every day, not a
              feature dump disconnected from the visit.
            </p>
          </div>
          <ol className="border-t border-[color:var(--landing-border)]">
            {content.points.map((point, index) => (
              <li
                key={point.title}
                className="border-b border-[color:var(--landing-border)] py-7"
              >
                <p className="landing-display text-sm font-semibold tabular-nums text-[color:var(--landing-teal)]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="landing-display mt-2 text-xl font-semibold tracking-[-0.02em] text-[color:var(--landing-ink)]">
                  {point.title}
                </h3>
                <p className="landing-body mt-2 text-base leading-[1.7] text-[color:var(--landing-ledger-ink)]">
                  {point.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[color:var(--landing-warm)] py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 sm:px-10 md:grid-cols-2 lg:px-12">
          <Image
            src={content.image}
            alt={content.imageAlt}
            width={1400}
            height={1750}
            className={`aspect-[4/5] w-full object-cover ${content.imageClassName ?? "object-center"}`}
            sizes="(min-width: 768px) 42vw, 100vw"
          />
          <blockquote className="max-w-[30rem]">
            <span
              aria-hidden="true"
              className="mb-7 block h-0.5 w-12 bg-[color:var(--landing-teal)]"
            />
            <p className="landing-display text-[clamp(1.31rem,2.09vw,1.67rem)] font-medium italic leading-[1.2] tracking-[-0.035em] text-[color:var(--landing-ink)]">
              {content.closingTitle}
            </p>
            <p className="landing-body mt-5 text-base leading-[1.7] text-[color:var(--landing-ledger-ink)]">
              {content.closingBody}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {content.related.map((link) => (
                <Link
                  key={`${link.href}-${link.label}`}
                  href={link.href}
                  className="landing-focus inline-flex min-h-11 items-center justify-center rounded-full border border-[color:var(--landing-border)] bg-white px-5 py-2.5 text-sm font-semibold text-[color:var(--landing-ink)] transition-colors hover:border-[color:var(--landing-teal)] hover:text-[color:var(--landing-teal)]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </blockquote>
        </div>
      </section>
    </>
  );
}
