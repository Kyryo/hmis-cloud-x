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

/** The steps of one prescription, shown as small labels on the hero photo. */
const FLOW = ["Prescription received", "Stock checked", "Medicine dispensed", "Stock reduced", "Charge added"] as const;

/** One prescription, start to finish, as the pockets of a blister pack. */
const POCKETS = [
  { title: "Prescription received", body: "Straight from the visit.", photo: "/landing/pharmacy/clipboard.jpg", alt: "A clipboard with a prescription and a pill bottle", focus: "object-[30%_center]" },
  { title: "Stock checked", body: "This branch's shelf.", photo: "/landing/pharmacy/counter.jpg", alt: "A pharmacist checking stock at a computer", focus: "object-[40%_center]" },
  { title: "Medicine dispensed", body: "Recorded on the visit.", photo: "/landing/pharmacy/handing.jpg", alt: "Tablets being handed over a counter", focus: "object-center" },
  { title: "Stock reduced", body: "No separate count book.", photo: "/landing/pharmacy/shelf-box.jpg", alt: "A box taken off a shelf", focus: "object-[center_40%]" },
  { title: "Charge added", body: "Ready for billing.", photo: "/landing/pharmacy/blister-yellow.jpg", alt: "A hand holding a yellow blister pack", focus: "object-center" },
] as const;

/** Each point stands on a capsule. */
const CAPSULES = [
  { photo: "/landing/pharmacy/writing.jpg", alt: "A pharmacist writing at the counter", focus: "object-[center_30%]" },
  { photo: "/landing/pharmacy/file.jpg", alt: "A pharmacist holding a folder in front of shelves", focus: "object-[center_30%]" },
  { photo: "/landing/pharmacy/packs.jpg", alt: "A pharmacist holding packs of medicine", focus: "object-[center_30%]" },
] as const;

const RELATED = [
  { name: "Inventory", photo: "/landing/products/inventory-1.jpg", href: ROUTES.productsInventory },
  { name: "Outpatient", photo: "/landing/outpatient/consultation.jpg", href: ROUTES.solutionsOutpatient },
  { name: "Billing", photo: "/landing/products/billing-1.jpg", href: ROUTES.solutionsBilling },
] as const;

const content = {
  description: "Dispensing, walk-in sales, and controlled drugs, connected to the visit and to the stock on the shelf.",
  points: [
    { title: "Dispensing on the visit", body: "The prescription and what was handed over stay on the same patient record." },
    { title: "Walk-in sales", body: "Sell over the counter without losing track of what left the shelf." },
    { title: "Controlled drugs", body: "Handle controlled medicines with their own record of what moved." },
  ],
  closingTitle: "What leaves the shelf should never be a mystery.",
  closingBody: "When dispensing is tied to the visit, clinicians, pharmacists, and finance are looking at the same thing.",
} as const;

const BODY = "landing-body text-base leading-[1.65] text-[color:var(--landing-ledger-ink)]";

/**
 * One giant capsule, split in two. The left half carries the message, the right
 * half a photo. The halves slide apart a little when you hover over it.
 */
function PharmacyHero() {
  return (
    <section className="px-2.5 pb-4 pt-24">
      <div className="group flex flex-col gap-1.5 transition-[gap] duration-500 ease-out hover:gap-4 lg:h-[calc(100dvh-7rem)] lg:min-h-[36rem] lg:flex-row">
        <div className="flex flex-col justify-center rounded-t-[10rem] rounded-b-2xl bg-[#17494a] px-7 pb-12 pt-24 sm:px-14 lg:w-[52%] lg:shrink-0 lg:rounded-b-2xl lg:rounded-l-[14rem] lg:rounded-r-2xl lg:py-10 lg:pl-[clamp(4rem,7vw,7rem)] lg:pr-12">
          <LandingPillLabel tone="dark" className="w-fit">Pharmacy</LandingPillLabel>
          <h1 className="landing-display mt-5 max-w-[16ch] text-[clamp(2rem,3.6vw,3.4rem)] font-medium leading-[1.05] tracking-[-0.04em] !text-white">
            The pharmacy system that dispenses <em className="font-medium italic text-white/60">against the visit</em>
          </h1>
          <p className="landing-body mt-5 max-w-[30rem] text-base leading-[1.65] text-white/75">
            One system for dispensing, walk-in sales, and controlled drugs, tied to the visit and to the stock on the shelf.
          </p>
          <Link
            href={ROUTES.contacts}
            className="landing-focus landing-btn-light group/cta mt-7 inline-flex min-h-11 w-fit items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
          >
            Book a demo
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/cta:translate-x-0.5" />
          </Link>
        </div>

        <div className="relative min-h-[26rem] flex-1 overflow-hidden rounded-t-2xl rounded-b-[10rem] lg:min-h-0 lg:rounded-b-2xl lg:rounded-l-2xl lg:rounded-r-[14rem]">
          <Image
            src="/landing/pharmacy/hands-pills.jpg"
            alt="A pharmacist holding out pink and green tablets"
            fill
            priority
            className="object-cover object-[center_60%]"
            sizes="(min-width: 1024px) 48vw, 100vw"
          />
          <ol className="landing-body absolute inset-x-0 bottom-0 m-0 flex list-none flex-wrap justify-center gap-1.5 p-0 px-6 pb-10 sm:px-12 lg:justify-start lg:pb-8 lg:pl-8 lg:pr-16">
            {FLOW.map((step, i) => (
              <li key={step} className="rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-[color:var(--landing-ink)] sm:text-xs">
                {i + 1}  {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function BrandPharmacyPage() {
  return (
    <div className="bg-white">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: ROUTES.home },
          { name: "Products", path: ROUTES.ourProducts },
          { name: "Pharmacy", path: ROUTES.productsPharmacy },
        ])}
      />
      <PharmacyHero />

      {/* One prescription as a blister pack: a pocket for each step. */}
      <section className="px-2.5 py-20 sm:py-28">
        <div className="mx-auto max-w-[88rem]">
          <div className="px-3 sm:px-8">
            <h2 className="landing-display max-w-[20ch] text-[clamp(1.74rem,3.4vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.035em]">
              One prescription, <em className="font-medium italic !text-[color:var(--landing-teal)]">start to finish</em>
            </h2>
          </div>
          <ol className="m-0 mt-10 grid list-none grid-cols-2 gap-x-3 gap-y-10 rounded-[2.5rem] bg-gradient-to-br from-[#eef1f2] to-[#d9e0e2] p-5 sm:p-10 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-6">
            {POCKETS.map((pocket, i) => (
              <li key={pocket.title} className={cn("flex flex-col items-center text-center", i === 4 && "col-span-2 md:col-span-1")}>
                <div className="relative aspect-square w-full max-w-[16rem] overflow-hidden rounded-full ring-[10px] ring-white/70">
                  <Image src={pocket.photo} alt={pocket.alt} fill className={cn("object-cover", pocket.focus)} sizes="(min-width: 1024px) 16rem, 40vw" />
                  {/* The pocket's inner shadow, so it looks pressed into the foil. */}
                  <span aria-hidden="true" className="absolute inset-0 rounded-full shadow-[inset_0_10px_22px_rgba(0,0,0,0.3)]" />
                </div>
                <span className="landing-body mt-5 text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--landing-teal)]">Step {i + 1}</span>
                <h3 className="landing-body mt-1 text-base font-semibold text-[color:var(--landing-ink)] sm:text-lg">{pocket.title}</h3>
                <p className={cn(BODY, "mt-1 text-sm sm:text-[0.9375rem]")}>{pocket.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The three points, each on a tall capsule. */}
      <section className="px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="mx-auto max-w-6xl">
          <LandingPillLabel>Every sale and every dose</LandingPillLabel>
          <ul className="m-0 mt-10 grid list-none gap-14 p-0 md:grid-cols-3 md:gap-8">
            {content.points.map((point, i) => (
              <li key={point.title} className="flex flex-col items-center text-center">
                <div className="relative h-[22rem] w-[11rem] overflow-hidden rounded-full sm:h-[26rem] sm:w-[13rem]">
                  <Image src={CAPSULES[i].photo} alt={CAPSULES[i].alt} fill className={cn("object-cover", CAPSULES[i].focus)} sizes="13rem" />
                </div>
                <h3 className="landing-display mt-6 text-[clamp(1.35rem,2vw,1.75rem)] font-medium leading-[1.15] tracking-[-0.03em]">{point.title}</h3>
                <p className={cn(BODY, "mt-2 max-w-[22rem]")}>{point.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing line beside an old-fashioned counter. */}
      <section className="px-2.5 pb-24 sm:pb-32">
        <div className="grid overflow-hidden rounded-3xl bg-[#17494a] lg:grid-cols-[1fr_1.1fr]">
          <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-16">
            <h2 className="landing-display text-[clamp(1.74rem,3.4vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.035em] !text-white">
              {content.closingTitle}
            </h2>
            <p className="landing-body mt-4 max-w-[28rem] text-base leading-[1.65] text-white/80">{content.closingBody}</p>
            <Link
              href={ROUTES.contacts}
              className="landing-focus landing-btn-light group mt-7 inline-flex min-h-11 w-fit items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
            >
              Book a demo
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="relative min-h-[20rem] lg:min-h-[28rem]">
            <Image src="/landing/pharmacy/old-counter.jpg" alt="Two pharmacists talking across a wooden counter" fill className="object-cover object-[40%_center]" sizes="(min-width: 1024px) 55vw, 100vw" />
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
