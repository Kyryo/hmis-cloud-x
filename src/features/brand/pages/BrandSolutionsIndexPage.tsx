import Image from "next/image";
import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import { BrandParallaxPhoto } from "@/features/brand/components/landing/BrandParallaxPhoto";

const SOLUTIONS = [
  {
    number: "01",
    name: "Outpatient",
    href: ROUTES.solutionsOutpatient,
    title: "Keep the outpatient day on one record.",
    body: "Registration, OPD documentation, referrals, and specialty clinics stay connected from the first visit.",
    image: "/landing/hero-clinic-care.png",
    position: "object-[center_20%]",
    alt: "Clinicians working through an outpatient visit",
  },
  {
    number: "02",
    name: "Inpatient",
    href: ROUTES.solutionsInpatient,
    title: "See the ward, the stay, and the next step.",
    body: "Admissions, ward visibility, inpatient documentation, and connections to theatre when surgery is in scope.",
    image: "/landing/hero-clinic-corridor.png",
    position: "object-[center_30%]",
    alt: "A clinician walking through a hospital corridor near inpatient wards",
  },
  {
    number: "03",
    name: "Dental",
    href: ROUTES.solutionsDental,
    title: "Run the dental clinic on the same visit trail.",
    body: "Dental charting and procedures stay attached to the patient visit and the wider facility record.",
    image: "/landing/hero-clinic-consult.png",
    position: "object-center",
    alt: "A clinician reviewing dental visit notes",
  },
  {
    number: "04",
    name: "Theatre",
    href: ROUTES.solutionsTheatre,
    title: "Keep the theatre board and surgical pathway visible.",
    body: "Theatre board, waiting list, pre-op work, and related surgical workflows on one shared view.",
    image: "/landing/hero-clinic-corridor.png",
    position: "object-[center_28%]",
    alt: "Clinical staff moving through a hospital corridor near theatre",
  },
  {
    number: "05",
    name: "Therapy",
    href: ROUTES.solutionsTherapy,
    title: "Run rehab queues without losing the thread.",
    body: "Physiotherapy, occupational therapy, and speech documentation on clear visit-linked queues.",
    image: "/landing/hero-clinic-consult.png",
    position: "object-center",
    alt: "A clinician reviewing therapy notes with a patient",
  },
  {
    number: "06",
    name: "Laboratory",
    href: ROUTES.solutionsLaboratory,
    title: "Keep lab orders and results on the visit.",
    body: "Orders, panels, and results stay attached to the patient journey instead of a separate book.",
    image: "/landing/hero-clinic-care.png",
    position: "object-[center_22%]",
    alt: "Clinical staff reviewing laboratory work connected to a patient visit",
  },
  {
    number: "07",
    name: "Radiology",
    href: ROUTES.solutionsRadiology,
    title: "Schedule, report, and follow imaging in one place.",
    body: "Imaging worklist, schedule, studies, follow-ups, and reports connected to care.",
    image: "/landing/hero-clinic-corridor.png",
    position: "object-[center_30%]",
    alt: "Healthcare staff coordinating diagnostic imaging work",
  },
  {
    number: "08",
    name: "Operations",
    href: ROUTES.solutionsOperations,
    title: "Keep stock, diagnostics, and billing connected.",
    body: "Pharmacy, inventory, diagnostics, billing, claims, payments, and reporting on one trail.",
    image: "/landing/comparison-stop-chasing.jpg",
    position: "object-center",
    alt: "A healthcare team reviewing facility operations together",
  },
  {
    number: "09",
    name: "Occupational Health Services",
    href: ROUTES.solutionsOccupationalHealth,
    title: "Clear fitness decisions employers can trust.",
    body: "Medical examinations, fitness certificates, programmes, and employer portal visibility for workplace medicals.",
    image: "/landing/hero-clinic.jpg",
    position: "object-[center_24%]",
    alt: "Clinic staff managing occupational health visits",
  },
] as const;

export function BrandSolutionsIndexPage() {
  return (
    <>
      <section className="pt-28 pb-10 sm:pt-36 sm:pb-14">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
          <p className="landing-body text-sm font-semibold text-[color:var(--landing-teal)]">
            Solutions
          </p>
          <h1 className="landing-display mt-4 max-w-[18ch] text-[clamp(1.61rem,3.48vw,2.96rem)] font-semibold leading-[1.06] tracking-[-0.045em] text-[color:var(--landing-ink)]">
            Solutions for how your facility actually works.
          </h1>
          <p className="landing-body mt-6 max-w-[36rem] text-base leading-[1.7] text-[color:var(--landing-ledger-ink)] sm:text-lg">
            Explore clinical care, diagnostics, operations, and Occupational
            Health Services. Billing, claims, and payments sit inside operations
            when you need the full visit-to-payment path.
          </p>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
          <ul className="space-y-20 sm:space-y-28">
            {SOLUTIONS.map((solution, index) => (
              <li
                key={solution.href}
                className="grid items-stretch gap-8 md:grid-cols-2 md:gap-14 lg:gap-20"
              >
                <BrandParallaxPhoto
                  src={solution.image}
                  alt={solution.alt}
                  className={`h-[42vh] w-full min-h-[18rem] md:h-auto md:min-h-[28rem] ${
                    index % 2 === 1 ? "md:order-2" : ""
                  }`}
                  imageClassName={solution.position}
                  sizes="(min-width: 768px) 46vw, 100vw"
                />
                <div
                  className={`flex flex-col justify-center ${
                    index % 2 === 1 ? "md:order-1" : ""
                  }`}
                >
                  <p className="landing-display text-sm font-semibold tabular-nums text-[color:var(--landing-teal)]">
                    {solution.number}
                  </p>
                  <p className="landing-body mt-2 text-sm font-semibold text-[color:var(--landing-teal)]">
                    {solution.name}
                  </p>
                  <h2 className="landing-display mt-3 max-w-[16ch] text-[clamp(1.43rem,2.09vw,1.81rem)] font-semibold tracking-[-0.04em] text-[color:var(--landing-ink)]">
                    {solution.title}
                  </h2>
                  <p className="landing-body mt-4 max-w-[34rem] text-base leading-[1.7] text-[color:var(--landing-ledger-ink)]">
                    {solution.body}
                  </p>
                  <Link
                    href={solution.href}
                    className="landing-focus mt-6 inline-flex text-sm font-semibold text-[color:var(--landing-teal)] transition-colors hover:text-[color:var(--landing-teal-hover)]"
                  >
                    Explore {solution.name}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-[color:var(--landing-border)] bg-[color:var(--landing-warm)] py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 sm:px-10 md:grid-cols-2 lg:px-12">
          <div>
            <h2 className="landing-display max-w-[14ch] text-[clamp(1.48rem,2.23vw,1.91rem)] font-semibold tracking-[-0.04em] text-[color:var(--landing-ink)]">
              Need the revenue path in detail?
            </h2>
            <p className="landing-body mt-4 max-w-[34rem] text-base leading-[1.7] text-[color:var(--landing-ledger-ink)]">
              Billing, claims, and payments remain dedicated solution pages under
              Operations for teams that want to walk the visit-to-payment trail.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={ROUTES.solutionsBilling}
                className="landing-focus inline-flex min-h-11 items-center justify-center rounded-full border border-[color:var(--landing-border)] bg-white px-5 py-2.5 text-sm font-semibold text-[color:var(--landing-ink)]"
              >
                Billing
              </Link>
              <Link
                href={ROUTES.solutionsClaims}
                className="landing-focus inline-flex min-h-11 items-center justify-center rounded-full border border-[color:var(--landing-border)] bg-white px-5 py-2.5 text-sm font-semibold text-[color:var(--landing-ink)]"
              >
                Claims
              </Link>
              <Link
                href={ROUTES.solutionsPayments}
                className="landing-focus inline-flex min-h-11 items-center justify-center rounded-full border border-[color:var(--landing-border)] bg-white px-5 py-2.5 text-sm font-semibold text-[color:var(--landing-ink)]"
              >
                Payments
              </Link>
            </div>
          </div>
          <Image
            src="/landing/hero-clinic-billing.jpg"
            alt="A clinic finance officer reviewing visit-linked billing"
            width={1400}
            height={1000}
            className="aspect-[5/4] w-full object-cover object-[center_20%]"
            sizes="(min-width: 768px) 42vw, 100vw"
          />
        </div>
      </section>
    </>
  );
}
