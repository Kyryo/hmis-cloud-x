import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import { LandingFinalCta } from "@/features/brand/components/landing/LandingFinalCta";
import { LandingPillLabel } from "@/features/brand/components/landing/LandingPillLabel";
import { SOLUTION_LABORATORY as content } from "@/features/brand/content/solution-pillars";
import { buildBreadcrumbSchema } from "@/features/brand/seo/build-brand-schema";
import { JsonLd } from "@/features/brand/seo/json-ld";
import { cn } from "@/lib/utils";

/** Photos are from Pexels, free for commercial use. */

/**
 * The hero is two racks of test tubes. Each tube holds a photo, wears a cap, and
 * carries a label with a test the lab runs.
 */
const TUBES_LEFT = [
  { photo: "/landing/laboratory/tech.jpg", alt: "A lab technician looking into a microscope", test: "Full blood count", cap: "bg-[#c4703f]", height: "h-[74%]", focus: "object-[40%_center]" },
  { photo: "/landing/laboratory/tubes.jpg", alt: "A pile of blood collection tubes", test: "Malaria test", cap: "bg-[color:var(--landing-teal)]", height: "h-[96%]", focus: "object-center" },
  { photo: "/landing/laboratory/gloves.jpg", alt: "A lab scientist in gloves beside a microscope", test: "Liver panel", cap: "bg-[#e0b24a]", height: "h-[82%]", focus: "object-[60%_center]" },
] as const;

const TUBES_RIGHT = [
  { photo: "/landing/laboratory/trays.jpg", alt: "Trays of sample tubes seen from above", test: "Urinalysis", cap: "bg-[#7b5ea7]", height: "h-[84%]", focus: "object-center" },
  { photo: "/landing/laboratory/chart.jpg", alt: "A clinician reading a printed lab report", test: "Blood glucose", cap: "bg-[#c4703f]", height: "h-[100%]", focus: "object-[center_35%]" },
  { photo: "/landing/laboratory/vials.jpg", alt: "A rack of labelled blood sample vials", test: "Typhoid test", cap: "bg-[color:var(--landing-teal)]", height: "h-[72%]", focus: "object-[40%_center]" },
] as const;

/** One sample, from the order to the report. */
const STAGES = [
  { n: "01", title: "Ordered", body: "The clinician orders the test during the visit.", photo: "/landing/laboratory/chart.jpg", alt: "A clinician reading a lab chart", lift: "" },
  { n: "02", title: "Sample taken", body: "The sample is labelled with the patient and the order.", photo: "/landing/laboratory/vials.jpg", alt: "A rack of labelled blood sample vials", lift: "lg:mt-16" },
  { n: "03", title: "Processing", body: "The bench sees what is waiting and what is running.", photo: "/landing/laboratory/bench.jpg", alt: "A technician working at a microscope", lift: "" },
  { n: "04", title: "Reported", body: "The result lands back on the visit that asked for it.", photo: "/landing/laboratory/results.jpg", alt: "Gloved hands over printed lab results", lift: "lg:mt-16" },
] as const;

const RELATED = [
  { name: "Radiology", photo: "/landing/products/radiology-1.jpg", href: ROUTES.solutionsRadiology },
  { name: "Outpatient", photo: "/landing/outpatient/consultation.jpg", href: ROUTES.solutionsOutpatient },
  { name: "Inpatient", photo: "/landing/products/inpatient-1.jpg", href: ROUTES.solutionsInpatient },
] as const;

const BODY = "landing-body text-base leading-[1.65] text-[color:var(--landing-ledger-ink)]";

type Tube = (typeof TUBES_LEFT)[number] | (typeof TUBES_RIGHT)[number];

/**
 * Three tubes with coloured liquid inside, standing either side of the headline.
 */
function TubeRack({ tubes, className, delay }: { tubes: readonly Tube[]; className?: string; delay: number }) {
  return (
    <div className={cn("flex flex-col", className)}>
      <ul className="m-0 flex h-[15rem] list-none items-end justify-center gap-2 overflow-hidden p-0 sm:h-[22rem] sm:gap-4 lg:h-[min(38rem,calc(100dvh-7rem))] lg:justify-between lg:gap-0 lg:overflow-visible">
        {tubes.map((tube, i) => (
          <li
            key={tube.test}
            className={cn(
              "tube-in group relative flex w-full max-w-[10.5rem] flex-col items-stretch justify-end lg:w-[min(9vw,12rem)] lg:max-w-none lg:flex-none lg:origin-bottom",
              tube.height,
            )}
            style={{ animationDelay: `${delay + i * 0.12}s` }}
          >
            <span className={cn("relative z-10 mx-[-4%] block h-4 shrink-0 rounded-t-lg sm:h-6 lg:h-8", tube.cap)} aria-hidden="true" />
            <span className="relative block min-h-0 flex-1 overflow-hidden rounded-b-[999px] bg-[color:var(--landing-warm)] shadow-[0_30px_60px_-30px_rgba(15,43,44,0.5)] transition-transform duration-500 group-hover:-translate-y-3">
              <Image src={tube.photo} alt={tube.alt} fill priority className={cn("object-cover", tube.focus)} sizes="(min-width: 1024px) 14rem, 25vw" />
              {/* Liquid at the bottom of the tube, in the colour of its cap. */}
              <span aria-hidden="true" className={cn("absolute inset-x-0 bottom-0 hidden h-[24%] rounded-t-[50%_12px] opacity-60 mix-blend-multiply lg:block", tube.cap)} />
              {/* Graduation marks, like the scale on a real tube. */}
              <span
                aria-hidden="true"
                className="absolute inset-y-6 right-0 w-3 sm:w-4 lg:w-5"
                style={{ backgroundImage: "repeating-linear-gradient(to bottom, rgba(255,255,255,0.85) 0 2px, transparent 2px 18px)" }}
              />
              <span className="landing-body absolute left-1/2 top-[34%] hidden w-[84%] -translate-x-1/2 -rotate-3 rounded-md bg-white px-1.5 py-1.5 text-center text-[11px] font-semibold leading-tight text-[color:var(--landing-ink)] shadow-lg sm:block lg:py-2 lg:text-sm">
                {tube.test}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The headline sits in the middle, with a rack of tubes on each side. */
function LabHero() {
  return (
    <section className="flex flex-col justify-center px-4 pb-10 pt-28 sm:px-[42px] lg:relative lg:h-dvh lg:min-h-[44rem] lg:overflow-hidden lg:px-0 lg:pb-0 lg:pt-24">
      <style>{`
        @keyframes tube-in { from { transform: translateY(105%); } to { transform: none; } }
        .tube-in { animation: tube-in 1.1s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
        @media (prefers-reduced-motion: reduce) { .tube-in { animation: none; } }
      `}</style>

      <div className="grid grid-cols-2 items-end gap-x-3 gap-y-10 lg:block lg:h-full">
        <div className="col-span-2 flex flex-col items-center text-center lg:absolute lg:left-1/2 lg:top-[46%] lg:z-10 lg:w-[30rem] lg:-translate-x-1/2 lg:-translate-y-1/2">
          <LandingPillLabel>Laboratory</LandingPillLabel>
          <h1 className="landing-display mt-5 text-[clamp(2rem,3.8vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.04em]">
            The lab system that keeps <em className="font-medium italic !text-[color:var(--landing-teal)]">every result on the visit</em>
          </h1>
          <p className={cn(BODY, "mt-4 max-w-[30rem]")}>
            One system for lab orders, samples, panels, and reports, tied to the patient visit from the first request to the result.
          </p>
          <Link
            href={ROUTES.contacts}
            className="landing-focus landing-btn-primary group mt-6 inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
          >
            Book a demo
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <TubeRack tubes={TUBES_LEFT} delay={0.1} className="lg:absolute lg:bottom-10 lg:left-[2vw] lg:w-[calc(50vw-17.5rem)] lg:max-w-[34rem]" />
        <TubeRack tubes={TUBES_RIGHT} delay={0.3} className="lg:absolute lg:bottom-10 lg:right-[2vw] lg:w-[calc(50vw-17.5rem)] lg:max-w-[34rem]" />
      </div>
    </section>
  );
}

export function BrandLaboratoryPage() {
  return (
    <div className="bg-white">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: ROUTES.home },
          { name: "Products", path: ROUTES.ourProducts },
          { name: "Laboratory", path: ROUTES.solutionsLaboratory },
        ])}
      />
      <LabHero />

      {/* Four samples side by side, set at alternating heights like a rack being filled. */}
      <section className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <h2 className="landing-display max-w-[20ch] text-[clamp(1.74rem,3.4vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.035em]">
            One sample, <em className="font-medium italic !text-[color:var(--landing-teal)]">from order to result</em>
          </h2>
          <ol className="m-0 mt-12 grid list-none gap-x-5 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {STAGES.map((stage) => (
              <li key={stage.n} className={stage.lift}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image src={stage.photo} alt={stage.alt} fill className="object-cover transition-transform duration-700 hover:scale-[1.04]" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
                  <span className="landing-display absolute left-4 top-3 text-5xl font-semibold leading-none tracking-[-0.05em] !text-white drop-shadow">
                    {stage.n}
                  </span>
                </div>
                <h3 className="landing-body mt-4 text-lg font-semibold text-[color:var(--landing-ink)]">{stage.title}</h3>
                <p className={cn(BODY, "mt-1.5 text-[0.9375rem]")}>{stage.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What the lab keeps on the visit, beside the bench. */}
      <section className="px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="relative min-h-[22rem] overflow-hidden rounded-3xl lg:min-h-[34rem]">
            <Image src="/landing/laboratory/microscope.jpg" alt="A lab technician at a microscope in a bright laboratory" fill className="object-cover object-[60%_center]" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <div>
            <LandingPillLabel>On the visit</LandingPillLabel>
            <ul className="m-0 mt-6 flex list-none flex-col gap-8 p-0">
              {content.points.map((point) => (
                <li key={point.title}>
                  <h3 className="landing-display text-[clamp(1.35rem,2vw,1.75rem)] font-medium leading-[1.15] tracking-[-0.03em]">
                    {point.title}
                  </h3>
                  <p className={cn(BODY, "mt-2")}>{point.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Closing line over a macro shot of a rack. */}
      <section className="px-2.5 pb-24 sm:pb-32">
        <div className="relative isolate flex min-h-[26rem] items-end overflow-hidden rounded-3xl px-6 py-10 sm:px-12 sm:py-14 lg:min-h-[30rem]">
          <Image src="/landing/laboratory/rack.jpg" alt="" fill className="-z-20 object-cover" sizes="100vw" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0f2b2c]/90 via-[#0f2b2c]/50 to-[#0f2b2c]/10" />
          <div className="max-w-2xl">
            <h2 className="landing-display text-[clamp(1.74rem,3.4vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.035em] !text-white">
              {content.closingTitle}
            </h2>
            <p className="landing-body mt-4 text-base leading-[1.65] text-white/80">{content.closingBody}</p>
            <Link
              href={ROUTES.contacts}
              className="landing-focus landing-btn-light group mt-6 inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
            >
              Book a demo
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="mx-auto max-w-6xl">
          <LandingPillLabel>Connected to</LandingPillLabel>
          <ul className="m-0 mt-8 grid list-none gap-4 p-0 sm:grid-cols-3">
            {RELATED.map((item) => (
              <li key={item.name}>
                <Link href={item.href} className="landing-focus group block">
                  <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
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
