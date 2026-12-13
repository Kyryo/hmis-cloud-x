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
  closingTitle: "Distance should not leave a hole in the record.",
  closingBody: "A patient seen on video today should look no different to the clinician who sees them in person next month.",
} as const;

const STEPS = [
  { title: "Appointment booked", body: "On the patient record" },
  { title: "Patient joins", body: "From where they are" },
  { title: "Consultation", body: "Face to face on video" },
  { title: "Notes written", body: "Same record as in-person" },
  { title: "Follow-up arranged", body: "Referral or next visit" },
] as const;

const POINTS = [
  { title: "Linked to the patient", body: "The call belongs to a patient and a visit, not to someone's personal phone.", photo: "/landing/telemedicine/doctor-screen.jpg", alt: "A doctor on a video call with a patient on the laptop screen", focus: "object-center" },
  { title: "Documented like any visit", body: "Notes from a video consultation sit with the rest of the history.", photo: "/landing/telemedicine/older-doctor.jpg", alt: "A doctor writing notes beside a laptop", focus: "object-center" },
  { title: "Ready for what comes next", body: "Referrals and follow-ups carry on from the same record.", photo: "/landing/telemedicine/sofa-doctor.jpg", alt: "A doctor explaining something to a patient on a laptop", focus: "object-[40%_center]" },
] as const;

const RELATED = [
  { name: "Outpatient", photo: "/landing/outpatient/consultation.jpg", href: ROUTES.solutionsOutpatient },
  { name: "Front desk", photo: "/landing/front-desk/welcome.jpg", href: ROUTES.productsFrontDesk },
  { name: "Billing", photo: "/landing/billing/card-reader.jpg", href: ROUTES.solutionsBilling },
] as const;

const BODY = "landing-body text-base leading-[1.65] text-[color:var(--landing-ledger-ink)]";

/** A band of visits happening in different places, drifting sideways. */
const BAND = [
  { photo: "/landing/telemedicine/phone-call.jpg", alt: "A patient on a video call on their phone", w: "w-44 sm:w-56", label: "On a phone" },
  { photo: "/landing/telemedicine/doctor-screen.jpg", alt: "A doctor on a video call in the clinic", w: "w-72 sm:w-96", label: "In the clinic" },
  { photo: "/landing/telemedicine/bed-tablet.jpg", alt: "A patient resting in bed with a tablet", w: "w-56 sm:w-72", label: "From bed" },
  { photo: "/landing/telemedicine/patient-tablet.jpg", alt: "A patient at home smiling at a tablet", w: "w-52 sm:w-64", label: "At home" },
  { photo: "/landing/telemedicine/tablet-doctor.jpg", alt: "A doctor on a tablet screen", w: "w-72 sm:w-96", label: "On a tablet" },
  { photo: "/landing/telemedicine/headset.jpg", alt: "A clinician wearing a headset on a call", w: "w-56 sm:w-72", label: "On a headset" },
  { photo: "/landing/telemedicine/doctor-tripod.jpg", alt: "A smiling doctor ready for a video call", w: "w-48 sm:w-60", label: "Ready to call" },
] as const;

function TelemedicineHero() {
  return (
    <section className="overflow-hidden pb-6 pt-28 lg:pt-32">
      <style>{`
        @keyframes band-drift { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .band { animation: band-drift 70s linear infinite; }
        .band:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .band { animation: none; } }
      `}</style>
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <LandingPillLabel className="w-fit">Telemedicine</LandingPillLabel>
          <h1 className="landing-display mt-5 text-[clamp(2.2rem,4.8vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.05em]">
            The telemedicine system that puts <em className="font-medium italic !text-[color:var(--landing-teal)]">every video visit on the record</em>
          </h1>
        </div>
        <div className="lg:col-span-4">
          <p className={cn(BODY, "text-[0.9375rem]")}>Video consultations linked to the patient record, so a remote visit is documented like any other.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={ROUTES.contacts} className="landing-focus landing-btn-primary group inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold">
              Book a demo
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href={ROUTES.ourProducts} className="landing-focus landing-btn-secondary inline-flex min-h-11 items-center rounded-full px-6 py-2.5 text-sm font-semibold">
              See all products
            </Link>
          </div>
        </div>
      </div>

      {/* Every visit, wherever it happens. */}
      <div className="mt-12 w-full">
        <div className="band flex w-max items-end gap-3 sm:gap-4">
          {[...BAND, ...BAND].map((item, i) => (
            <div key={i} aria-hidden={i >= BAND.length || undefined} className={cn("relative shrink-0 overflow-hidden rounded-[1.75rem]", item.w, i % 2 === 0 ? "h-60 sm:h-80" : "h-48 sm:h-64")}>
              <Image src={item.photo} alt={i >= BAND.length ? "" : item.alt} fill priority={i < 4} className="object-cover" sizes="400px" />
              <span className="landing-body absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[color:var(--landing-teal)] sm:text-xs">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BrandTelemedicinePage() {
  return (
    <div className="bg-white">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: ROUTES.home },
          { name: "Products", path: ROUTES.ourProducts },
          { name: "Telemedicine", path: ROUTES.productsTelemedicine },
        ])}
      />
      <TelemedicineHero />

      {/* A remote visit, step by step, beside a photo that stays in view. */}
      <section className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                <Image src="/landing/telemedicine/headset.jpg" alt="A clinician wearing a headset on a video call" fill className="object-cover" sizes="(min-width: 1024px) 40vw, 100vw" />
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className="landing-display text-[clamp(1.74rem,3.4vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.035em]">
              A remote visit, <em className="font-medium italic !text-[color:var(--landing-teal)]">start to finish</em>
            </h2>
            <ol className="m-0 mt-10 list-none p-0">
              {STEPS.map((step, i) => (
                <li key={step.title} className="flex items-baseline gap-5 py-5 sm:gap-8 sm:py-7">
                  <span className="landing-display w-12 shrink-0 text-4xl font-medium tracking-[-0.05em] !text-[color:var(--landing-teal)]/40 sm:w-16 sm:text-5xl">0{i + 1}</span>
                  <div>
                    <h3 className="landing-display text-[clamp(1.35rem,2.2vw,1.9rem)] font-medium leading-tight tracking-[-0.03em]">{step.title}</h3>
                    <p className={cn(BODY, "mt-1 text-[0.9375rem]")}>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="mx-auto max-w-6xl">
          <ul className="m-0 grid list-none gap-5 p-0 md:grid-cols-3">
            {POINTS.map((p, i) => (
              <li key={p.title} className={cn("group", i === 1 && "md:mt-14")}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                  <Image src={p.photo} alt={p.alt} fill className={cn("object-cover transition-transform duration-700 group-hover:scale-105", p.focus)} sizes="(min-width: 768px) 32vw, 100vw" />
                </div>
                <h3 className="landing-display mt-5 text-[1.45rem] font-medium tracking-[-0.025em]">{p.title}</h3>
                <p className={cn(BODY, "mt-1.5 text-[0.9375rem]")}>{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-2.5 pb-24 sm:pb-32">
        <div className="relative isolate flex min-h-[26rem] items-center justify-center overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 lg:min-h-[30rem]">
          <Image src="/landing/telemedicine/checkup.jpg" alt="" fill className="-z-20 object-cover" sizes="100vw" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#17494a]/75" />
          <div className="max-w-2xl">
            <h2 className="landing-display text-[clamp(1.74rem,3.4vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.035em] !text-white">{content.closingTitle}</h2>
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
