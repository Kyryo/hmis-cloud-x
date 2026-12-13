import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import { LandingFinalCta } from "@/features/brand/components/landing/LandingFinalCta";
import { LandingPillLabel } from "@/features/brand/components/landing/LandingPillLabel";
import { SOLUTION_THERAPY as content } from "@/features/brand/content/solution-pillars";
import { buildBreadcrumbSchema } from "@/features/brand/seo/build-brand-schema";
import { JsonLd } from "@/features/brand/seo/json-ld";
import { cn } from "@/lib/utils";

/** Photos are from Pexels, free for commercial use. */
const HERO_PHOTOS = [
  {
    photo: "/landing/therapy/dumbbell.jpg",
    alt: "A therapist supporting a patient lifting a small weight",
    label: "",
    place: "hidden lg:col-span-3 lg:row-span-2 lg:block",
    focus: "object-center",
  },
  {
    photo: "/landing/therapy/floor.jpg",
    alt: "A physiotherapist guiding a patient through a leg exercise on a mat",
    label: "Physiotherapy",
    place: "col-span-2 lg:col-span-6 lg:row-span-2",
    focus: "object-[60%_center]",
  },
  {
    photo: "/landing/therapy/speech.jpg",
    alt: "A child smiling during a session with a speech therapist",
    label: "Speech therapy",
    place: "lg:col-span-3",
    focus: "object-[center_72%]",
  },
  {
    photo: "/landing/therapy/play.jpg",
    alt: "A therapist and a child working with coloured clay",
    label: "Occupational therapy",
    place: "lg:col-span-3",
    focus: "object-center",
  },
];

const STEPS = [
  { photo: "/landing/therapy/queue.jpg", alt: "A physiotherapist assessing a patient's back", lift: "lg:mt-48" },
  { photo: "/landing/therapy/session.jpg", alt: "A therapist working on a patient's lower back", lift: "lg:mt-24" },
  { photo: "/landing/products/therapy-2.jpg", alt: "A therapist working on a patient's shoulder", lift: "" },
] as const;

const RELATED = [
  { name: "Outpatient", photo: "/landing/outpatient/consultation.jpg", href: ROUTES.solutionsOutpatient },
  { name: "Inpatient", photo: "/landing/products/inpatient-1.jpg", href: ROUTES.solutionsInpatient },
  { name: "Billing", photo: "/landing/products/billing-1.jpg", href: ROUTES.solutionsBilling },
] as const;

const HEADING =
  "landing-display text-[clamp(1.6rem,3vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.03em] text-balance";
const BODY = "landing-body text-base leading-[1.65] text-[color:var(--landing-ledger-ink)]";

/** A short headline, then a wall of photos that fills the rest of the screen. */
function TherapyHero() {
  return (
    <section className="px-2.5 pt-24">
      <style>{`
        @keyframes photo-rise { from { opacity: 0; transform: translateY(2rem); } to { opacity: 1; transform: none; } }
        .photo-rise { animation: photo-rise 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
        @media (prefers-reduced-motion: reduce) { .photo-rise { animation: none; } }
      `}</style>
      <div className="flex flex-col overflow-hidden rounded-2xl bg-[#17494a] p-2.5 lg:h-[calc(100dvh-6.625rem)] lg:min-h-[40rem]">
        <div className="flex flex-col items-start gap-5 px-3 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:py-9">
          <h1 className="landing-display max-w-[22ch] text-[clamp(1.9rem,3.4vw,3rem)] font-medium leading-[1.08] tracking-[-0.035em] !text-white">
            Therapy software that keeps <em className="font-medium italic text-white/65">every session connected</em>
          </h1>
          <Link
            href={ROUTES.contacts}
            className="landing-focus landing-btn-light group inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
          >
            Book a demo
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <ul className="m-0 grid min-h-0 flex-1 list-none auto-rows-[11rem] grid-cols-2 gap-2.5 p-0 lg:auto-rows-fr lg:grid-cols-12 lg:grid-rows-2">
          {HERO_PHOTOS.map((item, i) => (
            <li
              key={item.photo}
              className={cn("photo-rise group relative overflow-hidden rounded-xl", item.place)}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <Image
                src={item.photo}
                alt={item.alt}
                fill
                priority
                className={cn("object-cover transition-transform duration-700 group-hover:scale-105", item.focus)}
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              {item.label ? (
                <span className="landing-body absolute bottom-2 left-2 whitespace-nowrap rounded-full bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[color:var(--landing-ink)] sm:bottom-3 sm:left-3 sm:px-3.5 sm:text-sm">
                  {item.label}
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function BrandTherapyPage() {
  return (
    <div className="bg-white">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: ROUTES.home },
          { name: "Products", path: ROUTES.ourProducts },
          { name: "Therapy", path: ROUTES.solutionsTherapy },
        ])}
      />
      <TherapyHero />

      {/* Three photos that step upwards, like progress from one session to the next. */}
      <section className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <h2 className={cn(HEADING, "max-w-[18ch]")}>
            Each session picks up <em className="font-medium italic !text-[color:var(--landing-teal)]">where the last one ended</em>
          </h2>
          <ol className="m-0 mt-12 grid list-none items-start gap-12 p-0 lg:-mt-6 lg:grid-cols-3 lg:gap-6">
            {content.points.map((point, i) => (
              <li key={point.title} className={STEPS[i].lift}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                  <Image src={STEPS[i].photo} alt={STEPS[i].alt} fill className="object-cover" sizes="(min-width: 1024px) 370px, 100vw" />
                </div>
                <h3 className="landing-display mt-5 text-[1.35rem] font-medium leading-[1.2] tracking-[-0.02em]">{point.title}</h3>
                <p className={cn(BODY, "mt-2 text-[0.9375rem]")}>{point.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-2.5">
        <div className="grid overflow-hidden rounded-2xl bg-[#17494a] lg:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-14 sm:px-14">
            <h2 className={cn(HEADING, "!text-white")}>{content.closingTitle}</h2>
            <p className="landing-body mt-5 max-w-[44ch] text-base leading-[1.65] text-white/80">{content.closingBody}</p>
          </div>
          <div className="relative min-h-[22rem] lg:min-h-[30rem]">
            <Image src="/landing/therapy/notes.jpg" alt="A therapist writing notes with a child during a session" fill className="object-cover object-[center_40%]" sizes="(min-width: 1024px) 50vw, 100vw" />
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
