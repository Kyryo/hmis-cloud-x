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
  closingTitle: "If billing waits until the evening, the visit is already gone.",
  closingBody: "Sigma keeps the bill beside the encounter so charges, schemes, and patient balances stay attached to the work that created them.",
} as const;

/** The receipt-edge shape: a zigzag along the bottom of each photo strip. */
const RECEIPT_EDGE =
  "polygon(0 0, 100% 0, 100% calc(100% - 14px), 95% 100%, 90% calc(100% - 14px), 85% 100%, 80% calc(100% - 14px), 75% 100%, 70% calc(100% - 14px), 65% 100%, 60% calc(100% - 14px), 55% 100%, 50% calc(100% - 14px), 45% 100%, 40% calc(100% - 14px), 35% 100%, 30% calc(100% - 14px), 25% 100%, 20% calc(100% - 14px), 15% 100%, 10% calc(100% - 14px), 5% 100%, 0 calc(100% - 14px))";

/** Receipts hanging from the top of the hero, each one a photo from the visit. */
const STRIPS = [
  { photo: "/landing/billing/card-reader.jpg", alt: "A patient paying by card at a clinic counter", label: "Consultation", height: "h-[62%]", focus: "object-[45%_center]", delay: "0s" },
  { photo: "/landing/billing/calculator.jpg", alt: "Hands adding up receipts on a pink calculator", label: "Insurer covers", height: "h-[84%]", focus: "object-center", delay: "0.15s" },
  { photo: "/landing/billing/tap-phone.jpg", alt: "A phone tapped on a card terminal", label: "Patient pays", height: "h-[70%]", focus: "object-center", delay: "0.3s" },
] as const;

/** The bill, built line by line as care is delivered. */
const LINES = [
  { title: "Consultation", body: "The charge is created when the visit starts.", photo: "/landing/outpatient/consultation.jpg", alt: "A doctor talking with a patient" },
  { title: "Lab test", body: "Added the moment the test is ordered.", photo: "/landing/laboratory/vials.jpg", alt: "Sample vials in a laboratory" },
  { title: "Medicine", body: "Appears as it is dispensed.", photo: "/landing/pharmacy/handing.jpg", alt: "Tablets being handed over a counter" },
  { title: "Insurer covers", body: "The scheme share is worked out for you.", photo: "/landing/billing/receipts.jpg", alt: "Receipts and a calculator on a desk" },
  { title: "Patient pays", body: "What is left is what the patient owes.", photo: "/landing/billing/tap-card.jpg", alt: "A card tapped on a payment terminal" },
] as const;

const POINTS = [
  {
    title: "Visit-linked invoices",
    body: "Every charge stays attached to the patient visit that created it, while the work is still in front of you.",
    photo: "/landing/billing/terminal-hands.jpg",
    alt: "A card terminal passed across a counter",
  },
  {
    title: "Patient and insurer balances",
    body: "See what the patient owes and what the scheme should cover, without rebuilding the bill from notes.",
    photo: "/landing/billing/receipt-hands.jpg",
    alt: "Hands sorting receipts beside a laptop",
  },
  {
    title: "A readable history",
    body: "Keep what has been billed, adjusted, and collected in one trail the front desk and finance can both trust.",
    photo: "/landing/billing/invoice.jpg",
    alt: "Hands holding an invoice",
  },
] as const;

const RELATED = [
  { name: "Claims", photo: "/landing/products/claims-1.jpg", href: ROUTES.solutionsClaims },
  { name: "Payments", photo: "/landing/products/payments-1.jpg", href: ROUTES.solutionsPayments },
  { name: "Front desk", photo: "/landing/front-desk/welcome.jpg", href: ROUTES.productsFrontDesk },
] as const;

const BODY = "landing-body text-base leading-[1.65] text-[color:var(--landing-ledger-ink)]";

function BillingHero() {
  return (
    <section className="px-2.5 pb-4 pt-24">
      <style>{`
        @keyframes receipt-drop { from { transform: translateY(-105%); } to { transform: translateY(0); } }
        .receipt-strip { animation: receipt-drop 0.9s cubic-bezier(.2,.8,.2,1) both; }
        @media (prefers-reduced-motion: reduce) { .receipt-strip { animation: none; } }
      `}</style>
      <div className="grid overflow-hidden rounded-3xl bg-[#f3e2d2] lg:h-[calc(100dvh-7rem)] lg:min-h-[34rem] lg:grid-cols-12">
        <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:col-span-6 lg:pl-[clamp(3rem,6vw,6rem)]">
          <LandingPillLabel className="w-fit">Billing</LandingPillLabel>
          <h1 className="landing-display mt-5 text-[clamp(1.9rem,3.4vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.04em]">
            The billing system that builds the bill <em className="font-medium italic !text-[color:var(--landing-teal)]">while the visit happens</em>
          </h1>
          <p className={cn(BODY, "mt-4 max-w-[30rem] text-[0.9375rem]")}>
            Sigma creates a financial record as care is delivered, so invoices are not rebuilt from memory at the end of the day.
          </p>
          <Link
            href={ROUTES.contacts}
            className="landing-focus landing-btn-primary group mt-7 inline-flex min-h-11 w-fit items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
          >
            Book a demo
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Three receipts hang from the top edge. */}
        <ul className="m-0 flex h-[26rem] list-none p-0 items-start gap-3 overflow-hidden px-6 sm:px-12 lg:col-span-6 lg:h-auto lg:px-10">
          {STRIPS.map((strip) => (
            <li key={strip.label} className={cn("receipt-strip relative min-w-0 flex-1", strip.height)} style={{ animationDelay: strip.delay }}>
              <div className="absolute inset-0 bg-white" style={{ clipPath: RECEIPT_EDGE }} />
              <div className="absolute inset-x-1.5 top-0 bottom-9 overflow-hidden" style={{ clipPath: "inset(0 0 0 0)" }}>
                <Image src={strip.photo} alt={strip.alt} fill priority className={cn("object-cover", strip.focus)} sizes="(min-width: 1024px) 14vw, 30vw" />
              </div>
              <span className="landing-body absolute inset-x-0 bottom-4 text-center text-[11px] font-semibold uppercase tracking-[0.06em] text-[color:var(--landing-ink)] sm:text-xs">
                {strip.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function BrandBillingPage() {
  return (
    <div className="bg-white">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: ROUTES.home },
          { name: "Products", path: ROUTES.ourProducts },
          { name: "Billing", path: ROUTES.solutionsBilling },
        ])}
      />
      <BillingHero />

      {/* The bill builds itself: five photo lines with an amount-less "dotted leader". */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="landing-display max-w-[20ch] text-[clamp(1.74rem,3.4vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.035em]">
            The bill builds itself, <em className="font-medium italic !text-[color:var(--landing-teal)]">line by line</em>
          </h2>
          <ol className="m-0 mt-12 grid list-none gap-3 p-0 md:grid-cols-5">
            {LINES.map((line, i) => (
              <li key={line.title} className="group relative h-[22rem] overflow-hidden rounded-3xl md:h-[30rem] md:transition-all md:duration-500 md:hover:-translate-y-2">
                <Image src={line.photo} alt={line.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(min-width: 768px) 20vw, 100vw" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="landing-body text-xs font-semibold uppercase tracking-[0.08em] text-white/70">Line {i + 1}</span>
                  <h3 className="landing-display mt-1 text-xl font-medium leading-tight tracking-[-0.02em] !text-white">{line.title}</h3>
                  <p className="landing-body mt-1.5 text-sm leading-snug text-white/85">{line.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Three points, each a photo on a receipt-edged sheet. */}
      <section className="px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="mx-auto max-w-6xl">
          <LandingPillLabel>At the desk</LandingPillLabel>
          <ul className="m-0 mt-10 grid list-none gap-8 p-0 md:grid-cols-3">
            {POINTS.map((point, i) => (
              <li key={point.title} className={cn(i === 1 && "md:mt-16")}>
                <div className="relative h-[24rem] overflow-hidden" style={{ clipPath: RECEIPT_EDGE }}>
                  <Image src={point.photo} alt={point.alt} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
                <h3 className="landing-display mt-5 text-[clamp(1.3rem,1.8vw,1.6rem)] font-medium leading-tight tracking-[-0.02em]">{point.title}</h3>
                <p className={cn(BODY, "mt-2 text-[0.9375rem]")}>{point.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing line over a card payment. */}
      <section className="px-2.5 pb-24 sm:pb-32">
        <div className="relative isolate flex min-h-[26rem] items-center justify-center overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 lg:min-h-[30rem]">
          <Image src="/landing/billing/pink-terminal.jpg" alt="" fill className="-z-20 object-cover" sizes="100vw" />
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
