"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import { LandingFinalCta } from "@/features/brand/components/landing/LandingFinalCta";
import { LandingPillLabel } from "@/features/brand/components/landing/LandingPillLabel";
import { SOLUTION_INPATIENT as content } from "@/features/brand/content/solution-pillars";
import { buildBreadcrumbSchema } from "@/features/brand/seo/build-brand-schema";
import { JsonLd } from "@/features/brand/seo/json-ld";
import { cn } from "@/lib/utils";

/** Photos are from Pexels, free for commercial use. `place` is where each sits on wide screens. */
const COLLAGE = [
  {
    label: "Admission",
    photo: "/landing/inpatient/admission.jpg",
    alt: "A patient in a wheelchair arriving at the admissions desk",
    place: "lg:left-[2.5%] lg:top-[15%] lg:h-[35%] lg:w-[17%]",
  },
  {
    label: "Ward round",
    photo: "/landing/products/inpatient-1.jpg",
    alt: "A doctor and a nurse talking with a patient in bed",
    place: "lg:right-[2.5%] lg:top-[14%] lg:h-[32%] lg:w-[19%]",
  },
  {
    label: "Care",
    photo: "/landing/products/inpatient-2.jpg",
    alt: "A nurse setting up a drip beside a patient",
    place: "lg:bottom-[5%] lg:left-[8%] lg:h-[33%] lg:w-[18%]",
  },
  {
    label: "Discharge",
    photo: "/landing/inpatient/discharge.jpg",
    alt: "A smiling patient being wheeled out by a nurse",
    place: "lg:bottom-[7%] lg:right-[8%] lg:h-[39%] lg:w-[15%]",
  },
] as const;

const CARDS = [
  { photo: "/landing/inpatient/ward-move.jpg", alt: "A nurse moving a patient through the ward" },
  { photo: "/landing/products/workforce-2.jpg", alt: "A doctor and a nurse going through a patient file" },
  { photo: "/landing/products/theatre-1.jpg", alt: "A surgical team operating" },
] as const;

const RELATED = [
  { name: "Theatre", photo: "/landing/products/theatre-2.jpg", href: ROUTES.solutionsTheatre },
  { name: "Laboratory", photo: "/landing/products/laboratory-1.jpg", href: ROUTES.solutionsLaboratory },
  { name: "Pharmacy", photo: "/landing/products/pharmacy-1.jpg", href: ROUTES.productsPharmacy },
] as const;

const HEADING =
  "landing-display text-[clamp(1.6rem,3vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.03em] text-balance";
const BODY = "landing-body text-base leading-[1.65] text-[color:var(--landing-ledger-ink)]";

/** Headline in the middle, with the four moments of a stay floating around it. */
function StayHero() {
  return (
    <section className="relative overflow-hidden px-5 pb-6 pt-32 lg:flex lg:h-dvh lg:min-h-[42rem] lg:items-center lg:justify-center lg:py-0">
      <style>{`
        @keyframes stay-float { from { translate: 0 -7px; } to { translate: 0 7px; } }
        .stay-float { animation: stay-float 5s ease-in-out infinite alternate; }
        @media (prefers-reduced-motion: reduce) { .stay-float { animation: none; } }
      `}</style>

      <div className="relative z-10 mx-auto flex max-w-[30rem] flex-col items-center text-center lg:pt-12 xl:max-w-[38rem]">
        <LandingPillLabel>Inpatient</LandingPillLabel>
        <h1 className="landing-display mt-6 text-[clamp(2.25rem,4.6vw,4rem)] font-medium leading-[1.04] tracking-[-0.04em]">
          Every stay, <em className="font-medium italic !text-[color:var(--landing-teal)]">from admission to home</em>
        </h1>
        <p className={cn(BODY, "mt-5 max-w-[30rem]")}>{content.description}</p>
        <Link
          href={ROUTES.contacts}
          className="landing-focus landing-btn-primary group mt-8 inline-flex min-h-12 items-center gap-2 rounded-md px-6 py-3 text-[15px] font-semibold"
        >
          Book a demo
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      <ul className="m-0 mt-12 grid list-none grid-cols-2 gap-2.5 p-0 lg:contents">
        {COLLAGE.map((item, i) => (
          <li
            key={item.label}
            className={cn("stay-float relative aspect-[4/5] overflow-hidden rounded-2xl lg:absolute lg:aspect-auto", item.place)}
            style={{ animationDelay: `${i * -1.4}s` }}
          >
            <Image src={item.photo} alt={item.alt} fill priority className="object-cover" sizes="(min-width: 1024px) 20vw, 50vw" />
            <span className="landing-body absolute bottom-3 left-3 rounded-md bg-white px-3 py-1.5 text-sm font-medium text-[color:var(--landing-ink)]">
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A small photo that sits inside a line of the headline. */
function InlinePhoto({ src }: { src: string }) {
  return (
    <span className="relative mx-1 inline-block h-[0.85em] w-[1.7em] overflow-hidden rounded-full align-[-0.08em]">
      <Image src={src} alt="" fill className="object-cover" sizes="140px" />
    </span>
  );
}

export function BrandInpatientPage() {
  return (
    <div className="bg-white">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: ROUTES.home },
          { name: "Products", path: ROUTES.ourProducts },
          { name: "Inpatient", path: ROUTES.solutionsInpatient },
        ])}
      />
      <StayHero />

      <section className="px-5 py-24 text-center sm:px-8 sm:py-32">
        <h2 className="landing-display mx-auto max-w-[22ch] text-[clamp(1.9rem,4.4vw,3.75rem)] font-medium leading-[1.3] tracking-[-0.035em]">
          The night nurse <InlinePhoto src="/landing/products/inpatient-2.jpg" /> writes it down. The morning round{" "}
          <InlinePhoto src="/landing/products/inpatient-1.jpg" /> picks it up.{" "}
          <em className="font-medium italic !text-[color:var(--landing-teal)]">
            Nothing gets lost <InlinePhoto src="/landing/inpatient/discharge.jpg" /> in between.
          </em>
        </h2>
      </section>

      <section className="px-2.5 pb-2.5">
        <ul className="m-0 grid list-none gap-2.5 p-0 lg:grid-cols-[1.35fr_1fr] lg:grid-rows-2">
          {content.points.map((point, i) => (
            <li
              key={point.title}
              className={cn(
                "group relative flex min-h-[26rem] items-end overflow-hidden rounded-lg p-5 sm:p-8",
                i === 0 ? "lg:row-span-2 lg:min-h-[46rem]" : "lg:min-h-[22.7rem]",
              )}
            >
              <Image
                src={CARDS[i].photo}
                alt={CARDS[i].alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,rgb(10_28_31/0.88)_100%)]" />
              <div className="relative">
                <h3 className="landing-display text-[clamp(1.35rem,2.2vw,1.9rem)] font-medium leading-[1.15] tracking-[-0.025em] !text-white">
                  {point.title}
                </h3>
                <p className="landing-body mt-2 max-w-[46ch] text-[0.9375rem] leading-[1.6] text-white/85">{point.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="p-2.5">
        <div className="relative flex min-h-[34rem] items-end overflow-hidden rounded-lg p-3 sm:items-center sm:p-12">
          <Image src="/landing/inpatient/corridor.jpg" alt="A nurse walking a wheelchair down a ward corridor" fill className="object-cover" sizes="100vw" />
          <div className="relative max-w-[30rem] rounded-lg bg-white p-7 sm:p-10">
            <h2 className={HEADING}>{content.closingTitle}</h2>
            <p className={cn(BODY, "mt-4")}>{content.closingBody}</p>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <LandingPillLabel>Connected to</LandingPillLabel>
          <ul className="m-0 mt-8 grid list-none gap-4 p-0 sm:grid-cols-3">
            {RELATED.map((item) => (
              <li key={item.name}>
                <Link href={item.href} className="landing-focus group block">
                  <div className="relative aspect-[3/2] overflow-hidden rounded-lg">
                    <Image src={item.photo} alt="" fill className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" sizes="(min-width: 640px) 33vw, 100vw" />
                  </div>
                  <span className="landing-body mt-4 flex items-center justify-between text-lg font-medium text-[color:var(--landing-ink)]">
                    {item.name}
                    <ArrowUpRight aria-hidden="true" className="size-5 text-[color:var(--landing-teal)]" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LandingFinalCta />
    </div>
  );
}
