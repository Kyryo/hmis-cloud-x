import { ArrowUpRight, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { ROUTES } from "@/constants/routes";
import { LandingFinalCta } from "@/features/brand/components/landing/LandingFinalCta";
import { LandingPillLabel } from "@/features/brand/components/landing/LandingPillLabel";
import { SOLUTION_OUTPATIENT as content } from "@/features/brand/content/solution-pillars";
import { buildBreadcrumbSchema } from "@/features/brand/seo/build-brand-schema";
import { JsonLd } from "@/features/brand/seo/json-ld";
import { cn } from "@/lib/utils";

/**
 * Styled to match the home page: inset photo hero, pill labels, and the same
 * heading weights. Photos are from Pexels and Unsplash, free for commercial use.
 */
const STEPS = [
  {
    label: "Arrival",
    title: content.points[0].title,
    body: content.points[0].body,
    photo: "/landing/front-desk/registration.jpg",
    alt: "A patient giving their details at the reception desk",
  },
  {
    label: "Triage",
    title: "Vitals taken before the consultation",
    body: "Vitals are captured on the outpatient record, so the clinician has them when the patient sits down.",
    photo: "/landing/outpatient/triage.jpg",
    alt: "A nurse taking a patient's blood pressure",
  },
  {
    label: "Consultation",
    title: content.points[1].title,
    body: content.points[1].body,
    photo: "/landing/outpatient/consultation.jpg",
    alt: "A doctor going through results with a patient",
  },
  {
    label: "Referral",
    title: content.points[2].title,
    body: content.points[2].body,
    photo: "/landing/outpatient/referral.jpg",
    alt: "A doctor talking with a patient in a corridor",
  },
] as const;

const NEXT = [
  {
    name: "Laboratory",
    body: "Orders and results stay on the visit.",
    photo: "/landing/products/laboratory-1.jpg",
    href: ROUTES.solutionsLaboratory,
  },
  {
    name: "Pharmacy",
    body: "The prescription arrives before the patient does.",
    photo: "/landing/products/pharmacy-1.jpg",
    href: ROUTES.productsPharmacy,
  },
  {
    name: "Billing",
    body: "Charges are already attached to the visit.",
    photo: "/landing/products/billing-1.jpg",
    href: ROUTES.solutionsBilling,
  },
] as const;

const HEADING =
  "landing-display text-[clamp(1.75rem,3.6vw,3rem)] font-normal leading-[1.08] tracking-[-0.03em] text-balance";
const BODY = "landing-body text-base leading-[1.65] text-[color:var(--landing-ledger-ink)]";

/** Card widths are multiples of the row height, so the row scales as one piece. */
function Slide({ width, className, children }: { width: number; className?: string; children: ReactNode }) {
  return (
    <div
      className={cn("relative mr-[var(--gap)] h-[var(--h)] shrink-0 overflow-hidden rounded-lg", className)}
      style={{ width: `calc(var(--h) * ${width})` }}
    >
      {children}
    </div>
  );
}

function Photo({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return <Image src={src} alt={alt} fill priority className={cn("object-cover", className)} sizes="(min-width: 768px) 40vw, 100vw" />;
}

function SlideSet() {
  return (
    <>
      <Slide width={0.85} className="flex flex-col justify-end bg-white p-6 sm:p-8">
        <p className="landing-display text-[clamp(1.25rem,2vw,1.75rem)] font-medium leading-[1.15] tracking-[-0.02em]">
          One visit, one record
        </p>
        <p className="landing-body mt-3 text-[0.9375rem] leading-[1.6] text-[color:var(--landing-ledger-ink)]">
          Registration, triage, orders, and referrals stay together.
        </p>
      </Slide>
      <Slide width={0.67}>
        <Photo src="/landing/outpatient/hero.jpg" alt="A nurse checking a patient's blood pressure" className="object-[62%_center]" />
      </Slide>
      <Slide width={1.47}>
        <Photo src="/landing/products/telemedicine-2.jpg" alt="A doctor smiling at a laptop" />
      </Slide>
      <Slide width={0.98}>
        <Photo src="/landing/outpatient/referral.jpg" alt="A doctor talking with a patient in a corridor" />
        <div className="absolute bottom-[10%] left-[10%] right-0 top-[10%] flex flex-col justify-between rounded-l-lg bg-white p-5 sm:p-7">
          <p className="landing-display text-[clamp(1.25rem,2.2vw,2rem)] font-medium leading-[1.05] tracking-[-0.025em]">
            Visits through
            <br />
            the day
          </p>
          <svg viewBox="0 0 200 90" className="w-full text-[color:var(--landing-teal)]" aria-hidden="true">
            <path d="M0 74 L35 62 L70 28 L105 14 L140 52 L170 40 L200 22 V90 H0 Z" fill="currentColor" opacity="0.15" />
            <path d="M0 74 L35 62 L70 28 L105 14 L140 52 L170 40 L200 22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
          </svg>
          <p className="landing-body flex justify-between pr-5 text-xs text-[color:var(--landing-ledger-ink)]">
            <span>8am</span>
            <span>Example</span>
            <span>5pm</span>
          </p>
        </div>
      </Slide>
      <Slide width={0.67}>
        <Photo src="/landing/products/pharmacy-1.jpg" alt="A pharmacist explaining a prescription to a patient" />
      </Slide>
    </>
  );
}

/**
 * Centred headline over a slowly sliding row of photos and cards. The row is
 * repeated three times so it loops without a gap, and starts with the large
 * photo in the middle of the screen.
 */
function OutpatientHero() {
  return (
    <section className="overflow-hidden bg-[#0a1c1f] pb-8 pt-32">
      <style>{`
        .opd-row { --h: clamp(16rem, 26vw, 32rem); --gap: clamp(0.75rem, 3vw, 3.5rem);
          --set: calc(var(--h) * 4.64 + var(--gap) * 5);
          margin-left: calc(50% - var(--set) - var(--h) * 2.255 - var(--gap) * 2);
          animation: opd-slide 60s linear infinite; }
        .opd-row:hover { animation-play-state: paused; }
        @keyframes opd-slide { to { transform: translateX(calc(var(--set) * -1)); } }
        @media (prefers-reduced-motion: reduce) { .opd-row { animation: none; } }
      `}</style>
      <div className="px-5 text-center">
        <p className="landing-body text-[13px] font-semibold uppercase tracking-[0.08em] text-white/60">Outpatient</p>
        <h1 className="landing-display mt-5 text-[clamp(1.9rem,4.18vw,3.48rem)] font-medium leading-[1.05] tracking-[-0.04em] !text-white">
          Keep the outpatient day
          <em className="block font-medium italic text-white/60">moving forward</em>
        </h1>
      </div>

      <div className="opd-row mt-10 flex w-max">
        {/* Copies only fill out the loop, so screen readers skip them. */}
        <div className="contents" aria-hidden="true">
          <SlideSet />
        </div>
        <SlideSet />
        <div className="contents" aria-hidden="true">
          <SlideSet />
        </div>
      </div>

      <p className="landing-body mx-auto mt-8 flex w-max max-w-[calc(100%-2.5rem)] items-center gap-3 rounded-lg bg-white/10 py-2 pl-2 pr-4 text-sm text-white sm:text-[15px]">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-white/20">
          <Star className="size-4 fill-current" aria-hidden="true" />
        </span>
        Trusted by 41+ facilities across 3 countries
      </p>
    </section>
  );
}

export function BrandOutpatientPage() {
  return (
    <div className="bg-white">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: ROUTES.home },
          { name: "Products", path: ROUTES.ourProducts },
          { name: "Outpatient", path: ROUTES.solutionsOutpatient },
        ])}
      />

      <OutpatientHero />

      <section className="px-5 pt-24 text-center sm:px-8 sm:pt-32">
        <LandingPillLabel>One visit</LandingPillLabel>
        <h2 className={cn(HEADING, "mx-auto mt-6 max-w-[22ch]")}>
          From the front desk to the next department, on one record
        </h2>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <ol className="mx-auto max-w-6xl list-none space-y-16 p-0 sm:space-y-24">
          {STEPS.map((step, index) => (
            <li key={step.label} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div className={cn("relative aspect-[4/3] overflow-hidden rounded-lg", index % 2 === 1 && "lg:order-last")}>
                <Image
                  src={step.photo}
                  alt={step.alt}
                  fill
                  className="object-cover object-[center_30%]"
                  sizes="(min-width: 1024px) 560px, 100vw"
                />
              </div>
              <div>
                <LandingPillLabel>{step.label}</LandingPillLabel>
                <h3 className="landing-display mt-5 max-w-[18ch] text-[clamp(1.5rem,2.6vw,2.2rem)] font-normal leading-[1.12] tracking-[-0.025em]">
                  {step.title}
                </h3>
                <p className={cn(BODY, "mt-4 max-w-[44ch]")}>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="p-2.5">
        <div className="rounded-lg bg-[color:var(--landing-teal)] px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <LandingPillLabel tone="dark">What happens next</LandingPillLabel>
            <h2 className={cn(HEADING, "mt-6 max-w-[20ch] !text-white")}>
              The next team already has what it needs
            </h2>
            <ul className="m-0 mt-12 grid list-none gap-2.5 p-0 md:grid-cols-3">
              {NEXT.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="landing-focus group block h-full rounded-lg bg-white p-2.5">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src={item.photo}
                        alt=""
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        sizes="(min-width: 768px) 33vw, 100vw"
                      />
                    </div>
                    <div className="px-3 pb-4 pt-5">
                      <h3 className="landing-display flex items-center justify-between text-[1.4rem] font-normal tracking-[-0.02em]">
                        {item.name}
                        <ArrowUpRight aria-hidden="true" className="size-5 text-[color:var(--landing-teal)]" />
                      </h3>
                      <p className={cn(BODY, "mt-2 text-[0.9375rem]")}>{item.body}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className={HEADING}>{content.closingTitle}</h2>
            <p className={cn(BODY, "mt-5 max-w-[44ch]")}>{content.closingBody}</p>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-lg">
            <Image
              src="/landing/outpatient/ward-talk.jpg"
              alt="Two doctors discussing a patient"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 560px, 100vw"
            />
          </div>
        </div>
      </section>

      <LandingFinalCta />
    </div>
  );
}
