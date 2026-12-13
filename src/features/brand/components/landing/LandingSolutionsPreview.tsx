import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import { LandingPillLabel } from "@/features/brand/components/landing/LandingPillLabel";
import { LANDING_PHOTOS } from "@/features/brand/constants/landing-media";

const SOLUTIONS = [
  {
    category: "Outpatient",
    title: "From the front desk to the consulting room, on one record",
    photo: LANDING_PHOTOS.outpatient,
    href: ROUTES.solutionsOutpatient,
  },
  {
    category: "Occupational health",
    title: "Employer medicals, fitness certificates and programmes in one place",
    photo: LANDING_PHOTOS.occupationalHealth,
    href: ROUTES.solutionsOccupationalHealth,
  },
] as const;

/** Pill label, heading and button row above two large linked photo cards. */
export function LandingSolutionsPreview() {
  return (
    <section className="bg-white px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <LandingPillLabel>Solutions</LandingPillLabel>
        <div className="mt-6 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="landing-display max-w-[14ch] text-[clamp(1.5rem,2.51vw,2.09rem)] font-normal leading-[1.1] tracking-[-0.025em]">
            What this looks like in practice
          </h2>
          <Link
            href={ROUTES.solutions}
            className="landing-focus group inline-flex items-center gap-4 rounded-md bg-[color:var(--landing-ink)] py-2 pl-5 pr-2 text-[15px] font-medium text-white"
          >
            Explore all
            <span className="flex size-10 items-center justify-center rounded bg-[color:var(--landing-teal)] transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </Link>
        </div>

        <ul className="m-0 mt-12 grid list-none gap-5 p-0 md:grid-cols-2">
          {SOLUTIONS.map((solution) => (
            <li key={solution.title}>
              <Link href={solution.href} className="landing-focus group block">
                <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-[color:var(--landing-ink)]">
                  <Image
                    src={solution.photo.src}
                    alt={solution.photo.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <p className="landing-body mt-5 text-[15px] text-[color:var(--landing-ledger-ink)]">
                  {solution.category}
                </p>
                <h3 className="landing-body mt-2 max-w-[28ch] text-[1.6rem] font-normal leading-[1.25] tracking-[-0.01em] text-[color:var(--landing-ink)]">
                  {solution.title}
                </h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
