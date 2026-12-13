import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import { LandingFinalCta } from "@/features/brand/components/landing/LandingFinalCta";
import { LandingPillLabel } from "@/features/brand/components/landing/LandingPillLabel";
import { buildBreadcrumbSchema } from "@/features/brand/seo/build-brand-schema";
import { JsonLd } from "@/features/brand/seo/json-ld";
import { cn } from "@/lib/utils";

/** Photos are from Pexels, free for commercial use. */

const content = {
  closingTitle: "A roster on the wall cannot tell you who arrived.",
  closingBody: "When the roster and attendance sit together, managers can cover a gap while there is still time.",
} as const;

/**
 * The hero follows a day across three shifts. Each shift is a full-height photo, tinted by
 * the light of that time of day, with who is on shown along the bottom.
 */
const SHIFTS = [
  {
    name: "Morning",
    time: "07:00",
    photo: "/landing/workforce/corridor-coats.jpg",
    alt: "Doctors in white coats walking down a bright hospital corridor",
    tint: "bg-amber-200/25",
    focus: "object-center",
    on: ["Doctors", "Outpatient", "Laboratory"],
  },
  {
    name: "Afternoon",
    time: "14:00",
    photo: "/landing/workforce/team-ward.jpg",
    alt: "A ward team in coloured scrubs standing together",
    tint: "bg-orange-400/20",
    focus: "object-center",
    on: ["Nurses", "Inpatient", "Theatre"],
  },
  {
    name: "Night",
    time: "20:00",
    photo: "/landing/workforce/corridor-scrubs.jpg",
    alt: "Two nurses in scrubs standing at the end of a dim hospital corridor",
    tint: "bg-[#0b2a3a]/45",
    focus: "object-center",
    on: ["On call", "Ward A", "Emergency"],
  },
] as const;

const VIEWS = [
  {
    title: "Duty board",
    body: "See who is covering which area today.",
    photo: "/landing/workforce/corridor-coats.jpg",
    alt: "Doctors in white coats walking down a hospital corridor",
    focus: "object-center",
  },
  {
    title: "Shift roster",
    body: "Plan shifts ahead so gaps show up before the day starts.",
    photo: "/landing/workforce/board.jpg",
    alt: "A whiteboard with sticky notes for the week",
    focus: "object-center",
  },
  {
    title: "Attendance",
    body: "Keep a record of who actually came in.",
    photo: "/landing/workforce/watch.jpg",
    alt: "A doctor checking their watch while holding a clipboard",
    focus: "object-[center_35%]",
  },
] as const;

const RELATED = [
  { name: "Inpatient", photo: "/landing/products/inpatient-1.jpg", href: ROUTES.solutionsInpatient },
  { name: "Theatre", photo: "/landing/products/theatre-1.jpg", href: ROUTES.solutionsTheatre },
  { name: "Front desk", photo: "/landing/front-desk/welcome.jpg", href: ROUTES.productsFrontDesk },
] as const;

const BODY = "landing-body text-base leading-[1.65] text-[color:var(--landing-ledger-ink)]";

function WorkforceHero() {
  return (
    <section className="px-2.5 pb-4 pt-24">
      <style>{`
        @keyframes shift-in { from { opacity: 0; transform: translateY(1.5rem); } to { opacity: 1; transform: translateY(0); } }
        .shift { animation: shift-in 0.9s cubic-bezier(.2,.8,.2,1) both; }
        @media (prefers-reduced-motion: reduce) { .shift { animation: none; } }
      `}</style>
      <div className="relative overflow-hidden rounded-3xl lg:h-[calc(100dvh-7rem)] lg:min-h-[36rem]">
        {/* The message: above the shifts on phones, across the top of all three on large screens. */}
        <div className="relative z-10 flex flex-col items-center px-6 pb-8 pt-6 text-center sm:pt-8 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-0 lg:pb-0 lg:pt-12">
          <div className="flex flex-col items-center lg:pointer-events-auto">
            <LandingPillLabel>Clinical workforce</LandingPillLabel>
            <h1 className="landing-display mt-4 max-w-[46rem] text-[clamp(1.8rem,3.6vw,3.3rem)] font-medium leading-[1.04] tracking-[-0.04em] lg:!text-white">
              The workforce system that shows <em className="font-medium italic !text-[color:var(--landing-teal)] lg:!text-[#b9e0d6]">who is on, and who is next</em>
            </h1>
            <p className="landing-body mt-3 max-w-[34rem] text-[0.9375rem] leading-[1.6] text-[color:var(--landing-ledger-ink)] lg:text-white/90">
              A duty board, shift roster, and attendance for clinical teams, alongside the work they are covering.
            </p>
            <Link
              href={ROUTES.contacts}
              className="landing-focus landing-btn-primary group mt-5 inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
            >
              Book a demo
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
        <ul className="m-0 grid list-none p-0 lg:h-full lg:grid-cols-3">
          {SHIFTS.map((shift, i) => (
            <li key={shift.name} className="shift relative h-[22rem] overflow-hidden lg:h-full" style={{ animationDelay: `${i * 0.15}s` }}>
              <Image src={shift.photo} alt={shift.alt} fill priority className={cn("object-cover", shift.focus)} sizes="(min-width: 1024px) 34vw, 100vw" />
              <div aria-hidden="true" className={cn("absolute inset-0", shift.tint)} />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-black/55" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <span className="landing-body text-xs font-semibold uppercase tracking-[0.1em] text-white/75">{shift.time}</span>
                <h2 className="landing-display text-[clamp(1.8rem,3vw,2.8rem)] font-medium leading-none tracking-[-0.04em] !text-white">{shift.name}</h2>
                <ul className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0">
                  {shift.on.map((tag) => (
                    <li key={tag} className="landing-body rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[color:var(--landing-ink)]">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}

export function BrandWorkforcePage() {
  return (
    <div className="bg-white">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: ROUTES.home },
          { name: "Products", path: ROUTES.ourProducts },
          { name: "Clinical workforce", path: ROUTES.productsWorkforce },
        ])}
      />
      <WorkforceHero />

      {/* Three views as big round photos. */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="landing-display mx-auto max-w-[22ch] text-center text-[clamp(1.74rem,3.4vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.035em]">
            One team, <em className="font-medium italic !text-[color:var(--landing-teal)]">three ways to see it</em>
          </h2>
          <ul className="m-0 mt-14 grid list-none gap-12 p-0 md:grid-cols-3">
            {VIEWS.map((view, i) => (
              <li key={view.title} className={cn("group flex flex-col items-center text-center", i === 1 && "md:mt-16")}>
                <div className="relative aspect-square w-full max-w-[20rem] overflow-hidden rounded-full">
                  <Image src={view.photo} alt={view.alt} fill className={cn("object-cover transition-transform duration-700 group-hover:scale-105", view.focus)} sizes="(min-width: 768px) 28vw, 80vw" />
                </div>
                <h3 className="landing-display mt-6 text-[clamp(1.4rem,2vw,1.8rem)] font-medium tracking-[-0.025em]">{view.title}</h3>
                <p className={cn(BODY, "mt-2 max-w-[18rem] text-[0.9375rem]")}>{view.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing line over a corridor of staff walking in. */}
      <section className="px-2.5 pb-24 sm:pb-32">
        <div className="relative isolate flex min-h-[26rem] items-center justify-center overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 lg:min-h-[30rem]">
          <Image src="/landing/workforce/corridor-walk.jpg" alt="" fill className="-z-20 object-cover" sizes="100vw" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#17494a]/80" />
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
