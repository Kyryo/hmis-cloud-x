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
  closingTitle: "A deposit is not a payment until it has a source.",
  closingBody: "Money that arrives still has to find its visit. Sigma keeps that path in one place.",
} as const;

/**
 * The hero has three columns of photos drifting past, fading in and out at the top and
 * bottom. Money photos are labelled in teal and the visits they settle in white.
 */
type Shot = { photo: string; alt: string; label: string; money?: boolean; ratio: string };

const COLUMNS: readonly (readonly Shot[])[] = [
  [
    { photo: "/landing/payments/cash-hands.jpg", alt: "Cash being handed across a counter", label: "Deposit", money: true, ratio: "aspect-[4/5]" },
    { photo: "/landing/outpatient/consultation.jpg", alt: "A doctor talking with a patient", label: "Consultation", ratio: "aspect-square" },
    { photo: "/landing/payments/cheque.jpg", alt: "Hands holding a cheque beside a laptop", label: "Remittance", money: true, ratio: "aspect-[3/4]" },
    { photo: "/landing/pharmacy/handing.jpg", alt: "Tablets being handed over a counter", label: "Dispensing", ratio: "aspect-[4/5]" },
  ],
  [
    { photo: "/landing/front-desk/welcome.jpg", alt: "A receptionist welcoming a patient", label: "Front desk", ratio: "aspect-[3/4]" },
    { photo: "/landing/payments/card-phone.jpg", alt: "A man holding a card and a phone", label: "Patient payment", money: true, ratio: "aspect-[4/3]" },
    { photo: "/landing/laboratory/vials.jpg", alt: "Sample vials in a laboratory", label: "Lab test", ratio: "aspect-[4/5]" },
    { photo: "/landing/payments/counting.jpg", alt: "A person counting banknotes", label: "Settlement", money: true, ratio: "aspect-[4/5]" },
  ],
  [
    { photo: "/landing/payments/highlight.jpg", alt: "Hands marking up financial documents", label: "Matched", money: true, ratio: "aspect-square" },
    { photo: "/landing/inpatient/admission.jpg", alt: "A patient being admitted to a ward", label: "Admission", ratio: "aspect-[3/4]" },
    { photo: "/landing/billing/tap-card.jpg", alt: "A card tapped on a payment terminal", label: "Card payment", money: true, ratio: "aspect-[4/5]" },
    { photo: "/landing/claims/pen.jpg", alt: "A pen being handed across a signed document", label: "Claim", ratio: "aspect-[4/3]" },
  ],
];

/** The money's path to its source, one row per step. */
const STEPS = [
  { title: "Remittance received", note: "From the insurer", photo: "/landing/payments/counter.jpg", alt: "A cash counting machine" },
  { title: "Claim matched", note: "To the claim it settles", photo: "/landing/payments/receipts-desk.jpg", alt: "Receipts and documents on a desk" },
  { title: "Visit matched", note: "To the visit behind the claim", photo: "/landing/payments/highlight.jpg", alt: "Hands marking up financial documents" },
  { title: "Short paid, flagged", note: "So the gap gets followed up", photo: "/landing/payments/magnifier.jpg", alt: "A magnifying glass beside a phone and banknotes" },
  { title: "Patient balance", note: "Still visible", photo: "/landing/payments/card-hand.jpg", alt: "A hand holding out a bank card" },
] as const;

const POINTS = [
  {
    title: "Remittance matching",
    body: "Connect bank deposits and insurer files to the claims they settle, instead of matching by memory.",
    photo: "/landing/payments/counting.jpg",
    alt: "A person counting banknotes beside a cash counter",
    size: "lg:col-span-7 lg:row-span-2 min-h-[24rem]",
  },
  {
    title: "Outstanding balances",
    body: "See what is still owed by patient and by scheme without rebuilding aging reports by hand.",
    photo: "/landing/payments/cash-phone.jpg",
    alt: "A phone calculator held beside a hand with cash",
    size: "lg:col-span-5 min-h-[20rem]",
  },
  {
    title: "One trail to cash",
    body: "Finance and front desk share the same path from visit to payment.",
    photo: "/landing/payments/notes.jpg",
    alt: "Two colleagues highlighting notes at a desk",
    size: "lg:col-span-5 min-h-[20rem]",
  },
] as const;

const RELATED = [
  { name: "Claims", photo: "/landing/products/claims-1.jpg", href: ROUTES.solutionsClaims },
  { name: "Billing", photo: "/landing/products/billing-1.jpg", href: ROUTES.solutionsBilling },
  { name: "Front desk", photo: "/landing/front-desk/welcome.jpg", href: ROUTES.productsFrontDesk },
] as const;

const BODY = "landing-body text-base leading-[1.65] text-[color:var(--landing-ledger-ink)]";

function PaymentsHero() {
  return (
    <section className="pb-4 pt-24 lg:pl-2.5">
      <style>{`
        @keyframes col-up { from { transform: translateY(0); } to { transform: translateY(-50%); } }
        @keyframes col-down { from { transform: translateY(-50%); } to { transform: translateY(0); } }
        .pay-col { animation: col-up 60s linear infinite; }
        .pay-col.down { animation-name: col-down; }
        .pay-fade { -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 14%, #000 86%, transparent 100%); mask-image: linear-gradient(to bottom, transparent 0, #000 14%, #000 86%, transparent 100%); }
        @media (prefers-reduced-motion: reduce) { .pay-col { animation: none; } }
      `}</style>
      <div className="grid lg:h-[calc(100dvh-7rem)] lg:min-h-[36rem] lg:grid-cols-12">
        <div className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:col-span-5 lg:pl-[clamp(2.5rem,5vw,5rem)] lg:pr-8">
          <LandingPillLabel className="w-fit">Payments</LandingPillLabel>
          <h1 className="landing-display mt-5 text-[clamp(2.1rem,4vw,3.8rem)] font-medium leading-[1.03] tracking-[-0.045em]">
            The payments system that <em className="font-medium italic !text-[color:var(--landing-teal)]">traces every deposit to its visit</em>
          </h1>
          <p className={cn(BODY, "mt-5 max-w-[30rem]")}>
            Sigma matches insurer remittances and patient payments back to the claims and visits they belong to.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={ROUTES.contacts}
              className="landing-focus landing-btn-primary group inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
            >
              Book a demo
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href={ROUTES.ourProducts} className="landing-focus landing-btn-secondary inline-flex min-h-11 items-center rounded-full px-6 py-2.5 text-sm font-semibold">
              See all products
            </Link>
          </div>
        </div>

        {/* Money and visits drift past in three columns, the middle one the other way. */}
        <div className="pay-fade grid h-[32rem] grid-cols-3 gap-3 overflow-hidden px-3 sm:px-8 lg:col-span-7 lg:h-auto lg:gap-4 lg:px-0 lg:pl-4">
          {COLUMNS.map((col, c) => (
            <div key={c} className={cn("relative overflow-hidden", c === 1 && "lg:-mt-10", c === 2 && "lg:mt-8")}>
              <div className={cn("pay-col flex flex-col gap-3 lg:gap-4", c === 1 && "down")} style={{ animationDuration: `${52 + c * 9}s` }}>
                {[...col, ...col].map((item, i) => (
                  <div key={i} className={cn("relative w-full shrink-0 overflow-hidden rounded-2xl", item.ratio)}>
                    <Image src={item.photo} alt={i < col.length ? item.alt : ""} fill priority={i < 2} className="object-cover" sizes="(min-width: 1024px) 19vw, 30vw" />
                    <span
                      className={cn(
                        "landing-body absolute bottom-2.5 left-2.5 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold sm:text-xs",
                        item.money ? "bg-[color:var(--landing-teal)] text-white" : "bg-white text-[color:var(--landing-ink)]",
                      )}
                    >
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BrandPaymentsPage() {
  return (
    <div className="bg-white">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: ROUTES.home },
          { name: "Products", path: ROUTES.ourProducts },
          { name: "Payments", path: ROUTES.solutionsPayments },
        ])}
      />
      <PaymentsHero />

      {/* Money finds its source: a list with a round photo on every step. */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <h2 className="landing-display max-w-[20ch] text-[clamp(1.74rem,3.4vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.035em]">
            Money finds its source, <em className="font-medium italic !text-[color:var(--landing-teal)]">step by step</em>
          </h2>
          <ol className="m-0 mt-12 flex list-none flex-col gap-7 p-0">
            {STEPS.map((step, i) => (
              <li key={step.title} className="group flex items-center gap-5 sm:gap-8" style={{ paddingLeft: `${(i % 3) * 1.5}rem` }}>
                <div className="relative size-20 shrink-0 overflow-hidden rounded-full sm:size-28">
                  <Image src={step.photo} alt={step.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="7rem" />
                </div>
                <div>
                  <span className="landing-body text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--landing-teal)]">Step {i + 1}</span>
                  <h3 className="landing-display text-[clamp(1.4rem,3vw,2.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">{step.title}</h3>
                  <p className="landing-body mt-1 text-sm text-[color:var(--landing-ledger-ink)] sm:text-base">{step.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Three points in a bento of big photos. */}
      <section className="px-2.5 pb-24 sm:pb-32">
        <ul className="m-0 mx-auto grid max-w-6xl list-none gap-3 p-0 lg:grid-cols-12">
          {POINTS.map((point) => (
            <li key={point.title} className={cn("group relative overflow-hidden rounded-3xl", point.size)}>
              <Image src={point.photo} alt={point.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 58vw, 100vw" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <h3 className="landing-display text-[clamp(1.4rem,2vw,1.9rem)] font-medium leading-tight tracking-[-0.025em] !text-white">{point.title}</h3>
                <p className="landing-body mt-2 max-w-[28rem] text-[0.9375rem] leading-snug text-white/85">{point.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Closing line over a highlighted page of notes. */}
      <section className="px-2.5 pb-24 sm:pb-32">
        <div className="relative isolate flex min-h-[26rem] items-center justify-center overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 lg:min-h-[30rem]">
          <Image src="/landing/payments/receipts-desk.jpg" alt="" fill className="-z-20 object-cover" sizes="100vw" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#17494a]/85" />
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
