import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import { LandingFinalCta } from "@/features/brand/components/landing/LandingFinalCta";
import { LandingPillLabel } from "@/features/brand/components/landing/LandingPillLabel";
import { SOLUTION_OCCUPATIONAL_HEALTH as content } from "@/features/brand/content/solution-pillars";
import { buildBreadcrumbSchema } from "@/features/brand/seo/build-brand-schema";
import { JsonLd } from "@/features/brand/seo/json-ld";
import { cn } from "@/lib/utils";

/** Photos are from Pexels, free for commercial use. */

/** Photo tiles around the message: the workplaces, and the medical that clears someone for them. */
const TILES = [
  { photo: "/landing/occupational-health/factory-floor.jpg", alt: "A factory floor with a worker at a machine", label: "The workplace", span: "col-span-2 lg:col-span-6", focus: "object-center" },
  { photo: "/landing/occupational-health/welder.jpg", alt: "A welder sitting in a workshop", label: "The worker", span: "lg:col-span-3", focus: "object-[center_25%]" },
  { photo: "/landing/occupational-health/nurse-bp.jpg", alt: "A nurse taking a patient's blood pressure", label: "The medical", span: "lg:col-span-3", focus: "object-center" },
  { photo: "/landing/occupational-health/site-worker.jpg", alt: "A smiling construction worker holding a tool", label: "Fit for work", span: "lg:col-span-3", focus: "object-center" },
  { photo: "/landing/occupational-health/bp-hands.jpg", alt: "Hands of a clinician measuring blood pressure", label: "Recorded", span: "lg:col-span-5", focus: "object-center" },
  { photo: "/landing/occupational-health/factory-worker.jpg", alt: "A factory worker in a white hard hat", label: "Back on site", span: "col-span-2 lg:col-span-4", focus: "object-[center_25%]" },
] as const;

const STEPS = [
  { title: "Appointment booked", body: "By the employer" },
  { title: "Medical examination", body: "From your template" },
  { title: "Drug and alcohol test", body: "On the worker record" },
  { title: "Certificate issued", body: "With validity and restrictions" },
  { title: "Employer notified", body: "Fitness status only" },
] as const;

/** One photo for each of the points in the content, in order. */
const POINT_PHOTOS = [
  { photo: "/landing/occupational-health/nurse-bp.jpg", alt: "A nurse taking a patient's blood pressure" },
  { photo: "/landing/occupational-health/clipboard-bp.jpg", alt: "A clinician recording a blood pressure reading on a clipboard" },
  { photo: "/landing/occupational-health/field-clinic.jpg", alt: "A health worker examining people at an outdoor clinic" },
  { photo: "/landing/occupational-health/factory-floor.jpg", alt: "A factory floor with a worker at a machine" },
] as const;

const RELATED = [
  { name: "Outpatient", photo: "/landing/outpatient/consultation.jpg", href: ROUTES.solutionsOutpatient },
  { name: "Laboratory", photo: "/landing/laboratory/tech.jpg", href: ROUTES.solutionsLaboratory },
  { name: "Billing", photo: "/landing/billing/card-reader.jpg", href: ROUTES.solutionsBilling },
] as const;

const BODY = "landing-body text-base leading-[1.65] text-[color:var(--landing-ledger-ink)]";
const HEADING = "landing-display text-[clamp(1.74rem,3.4vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.035em]";

function Tile({ tile, delay, className }: { tile: (typeof TILES)[number]; delay: number; className?: string }) {
  return (
    <div className={cn("tile group relative overflow-hidden rounded-3xl", tile.span, className)} style={{ animationDelay: `${delay}s` }}>
      <Image src={tile.photo} alt={tile.alt} fill priority className={cn("object-cover transition-transform duration-700 group-hover:scale-105", tile.focus)} sizes="(min-width: 1024px) 40vw, 100vw" />
      <span className="landing-body absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[color:var(--landing-teal)]">{tile.label}</span>
    </div>
  );
}

function OccupationalHealthHero() {
  return (
    <section className="px-2.5 pb-4 pt-24">
      <style>{`
        @keyframes tile-in { from { opacity: 0; transform: scale(.94); } to { opacity: 1; transform: none; } }
        .tile { animation: tile-in .9s cubic-bezier(.2,.8,.2,1) both; }
        @media (prefers-reduced-motion: reduce) { .tile { animation: none; } }
      `}</style>
      <div className="grid auto-rows-[12rem] grid-cols-2 gap-2.5 lg:auto-rows-[minmax(14rem,calc((100dvh-8rem)/3))] lg:grid-cols-12">
        <div className="col-span-2 row-span-3 flex flex-col justify-center px-3 py-6 sm:row-span-2 sm:px-8 lg:col-span-6 lg:row-span-2 lg:px-12">
          <LandingPillLabel className="w-fit">Occupational Health</LandingPillLabel>
          <h1 className="landing-display mt-5 text-[clamp(2rem,3.6vw,3.5rem)] font-medium leading-[1.03] tracking-[-0.045em]">
            The occupational health system that gives employers <em className="font-medium italic !text-[color:var(--landing-teal)]">fitness decisions they can trust</em>
          </h1>
          <p className={cn(BODY, "mt-4 max-w-[34rem] text-[0.9375rem]")}>{content.description}</p>
          <Link href={ROUTES.contacts} className="landing-focus landing-btn-primary group mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold">
            Book a demo
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        {TILES.map((t, i) => (
          <Tile key={t.photo} tile={t} delay={i * 0.1} />
        ))}
      </div>
    </section>
  );
}

export function BrandOccupationalHealthPage() {
  return (
    <div className="bg-white">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: ROUTES.home },
          { name: "Products", path: ROUTES.ourProducts },
          { name: "Occupational Health", path: ROUTES.solutionsOccupationalHealth },
        ])}
      />
      <OccupationalHealthHero />

      <section className="px-5 pt-24 sm:px-8 sm:pt-32">
        <div className="mx-auto max-w-6xl">
          <h2 className={cn(HEADING, "max-w-[20ch]")}>
            One worker's medical, <em className="font-medium italic !text-[color:var(--landing-teal)]">from booking to certificate</em>
          </h2>
          <ol className="m-0 mt-12 grid list-none gap-x-5 gap-y-8 p-0 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((step, i) => (
              <li key={step.title}>
                <span className="landing-display flex size-12 items-center justify-center rounded-full bg-[color:var(--landing-teal-tint)] text-lg font-semibold !text-[color:var(--landing-teal)]">{i + 1}</span>
                <h3 className="landing-display mt-4 text-xl font-medium leading-tight tracking-[-0.025em]">{step.title}</h3>
                <p className={cn(BODY, "mt-1 text-[0.9375rem]")}>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 sm:py-32">
        <ul className="m-0 mx-auto grid max-w-6xl list-none gap-x-6 gap-y-14 p-0 md:grid-cols-2">
          {content.points.map((p, i) => (
            <li key={p.title} className="group">
              <div className="relative aspect-[3/2] overflow-hidden rounded-3xl">
                <Image src={POINT_PHOTOS[i].photo} alt={POINT_PHOTOS[i].alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(min-width: 768px) 48vw, 100vw" />
              </div>
              <h3 className="landing-display mt-5 text-[1.55rem] font-medium tracking-[-0.025em]">{p.title}</h3>
              <p className={cn(BODY, "mt-1.5 max-w-[32rem] text-[0.9375rem]")}>{p.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-2.5 pb-24 sm:pb-32">
        <div className="relative isolate flex min-h-[26rem] items-center justify-center overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 lg:min-h-[30rem]">
          <Image src="/landing/occupational-health/bp-hands.jpg" alt="" fill className="-z-20 object-cover" sizes="100vw" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#17494a]/80" />
          <div className="max-w-2xl">
            <h2 className={cn(HEADING, "!text-white")}>{content.closingTitle}</h2>
            <p className="landing-body mt-4 text-base leading-[1.65] text-white/80">{content.closingBody}</p>
            <Link href={ROUTES.contacts} className="landing-focus landing-btn-light group mt-6 inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold">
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
