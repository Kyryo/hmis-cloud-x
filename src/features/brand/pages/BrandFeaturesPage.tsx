import { Check } from "lucide-react";
import Image from "next/image";

import { LandingFinalCta } from "@/features/brand/components/landing/LandingFinalCta";
import { LandingPillLabel } from "@/features/brand/components/landing/LandingPillLabel";
import { cn } from "@/lib/utils";

/** The front desk and visits page. Photos are from Pexels, free for commercial use. */
const src = (photo: string) => `/landing/front-desk/${photo}.jpg`;

/** The strip of photos under the headline. Staggered so it reads as a collage. */
const HERO_PHOTOS = [
  { photo: "team-at-desk", alt: "Two staff members at a clinic front desk", shape: "h-48 sm:h-72 lg:mt-12" },
  { photo: "welcome", alt: "A receptionist with a tablet welcoming a patient", shape: "h-60 sm:h-96" },
  { photo: "phone-booking", alt: "A receptionist taking a call while a patient waits", shape: "hidden sm:block sm:h-72 lg:mt-20" },
] as const;

const DESK_JOBS = [
  {
    title: "Register each client once",
    body: "Identify a returning client or add a new one, with membership or insurer details where they are configured.",
    photo: "registration",
    alt: "A patient filling in details at a reception counter",
  },
  {
    title: "Book the appointment",
    body: "Put the client in the diary so the clinic knows who is coming and the desk is not working from memory.",
    photo: "appointment-book",
    alt: "A receptionist and a patient checking an appointment book",
  },
  {
    title: "Open the visit",
    body: "When the client arrives, open the visit. Notes, orders, and charges all attach to it from here.",
    photo: "open-visit",
    alt: "A receptionist checking a patient in at the desk",
  },
  {
    title: "Keep the referral with it",
    body: "Referrals stay on the same record, so the next department is not starting from scratch.",
    photo: "referral",
    alt: "A doctor going through a referral folder with a patient",
  },
] as const;

const HANDOFFS = [
  {
    team: "Triage and clinicians",
    gets: "See who has arrived, why they came, and any referral they brought.",
  },
  {
    team: "Lab and pharmacy",
    gets: "Work from the same visit, so orders are not matched to a name on paper.",
  },
  {
    team: "Billing",
    gets: "Starts with the client and insurer details the desk already captured.",
  },
] as const;

const HEADING =
  "landing-display text-[clamp(1.75rem,3.6vw,3rem)] font-normal leading-[1.08] tracking-[-0.03em] text-balance";

export function BrandFeaturesPage() {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-4 pt-32 text-center sm:px-8 sm:pt-40">
        <h1 className="landing-display mx-auto max-w-[16ch] text-[clamp(2.25rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.05em]">
          Every good visit starts{" "}
          <em className="!text-[color:var(--landing-teal)]">at the front desk.</em>
        </h1>
        <p className="landing-body mx-auto mt-6 max-w-[34rem] text-base leading-[1.7] text-[color:var(--landing-ledger-ink)] sm:text-lg">
          Register clients, book appointments, open visits, and keep referrals on one record.
        </p>
        <div className="mt-12 grid grid-cols-2 items-start gap-3 sm:grid-cols-[1fr_1.4fr_1fr] sm:gap-5">
          {HERO_PHOTOS.map((item, index) => (
            <div key={item.photo} className={cn("relative overflow-hidden rounded-[1.5rem] sm:rounded-[2rem]", item.shape)}>
              <Image
                src={src(item.photo)}
                alt={item.alt}
                fill
                priority={index < 2}
                className="object-cover"
                sizes="(min-width: 640px) 40vw, 50vw"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <LandingPillLabel>At the desk</LandingPillLabel>
          <h2 className={cn(HEADING, "mt-6 max-w-[20ch]")}>Four jobs, done while the client is still standing there</h2>
          <ul className="m-0 mt-12 grid list-none gap-x-5 gap-y-12 p-0 md:grid-cols-2">
            {DESK_JOBS.map((job) => (
              <li key={job.title}>
                <div className="relative aspect-[3/2] overflow-hidden rounded-xl">
                  <Image
                    src={src(job.photo)}
                    alt={job.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>
                <h3 className="landing-display mt-5 text-[1.6rem] font-normal leading-[1.2] tracking-[-0.02em]">
                  {job.title}
                </h3>
                <p className="landing-body mt-3 max-w-[48ch] text-[0.9375rem] leading-[1.65] text-[color:var(--landing-ledger-ink)]">
                  {job.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white p-2.5">
        <div className="rounded-lg bg-[color:var(--landing-teal)] px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <LandingPillLabel tone="dark">The handoff</LandingPillLabel>
            <h2 className={cn(HEADING, "mt-6 max-w-[20ch] !text-white")}>The next person already knows</h2>
            <ul className="m-0 mt-12 grid list-none gap-2.5 p-0 md:grid-cols-3">
              {HANDOFFS.map((item) => (
                <li key={item.team} className="rounded-lg bg-white p-7">
                  <span className="flex size-9 items-center justify-center rounded-full bg-[color:var(--landing-teal-tint)] text-[color:var(--landing-teal)]">
                    <Check aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="landing-display mt-8 text-[1.4rem] font-normal tracking-[-0.02em]">{item.team}</h3>
                  <p className="landing-body mt-3 text-[0.9375rem] leading-[1.65] text-[color:var(--landing-ledger-ink)]">
                    {item.gets}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <LandingFinalCta />
    </div>
  );
}
