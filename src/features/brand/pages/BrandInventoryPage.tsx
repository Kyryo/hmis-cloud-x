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
  description: "Track stock from purchase through transfers, counts, batches, and dispensing, so empty shelves and mystery gaps are harder to hide.",
  closingTitle: "An empty shelf should not be a surprise.",
  closingBody: "Stock that is connected to dispensing and transfers tells you what is running out before the patient does.",
} as const;

/**
 * The hero is two giant lines of text filled with storeroom photos, with three
 * staggered photos and the message underneath.
 */
const WORD_PHOTOS = {
  first: "/landing/inventory/storeroom.jpg",
  second: "/landing/inventory/shelf-boxes.jpg",
} as const;

const HERO_PHOTOS = [
  { photo: "/landing/inventory/courier.jpg", alt: "A courier holding a box in front of a loaded van", label: "Transfer sent", focus: "object-[60%_center]", lift: "" },
  { photo: "/landing/inventory/scanner.jpg", alt: "A worker scanning stock with a handheld scanner", label: "Stock count", focus: "object-[40%_center]", lift: "mt-10" },
  { photo: "/landing/pharmacy/shelf-box.jpg", alt: "A pharmacist taking a box from a shelf", label: "On the branch shelf", focus: "object-[center_40%]", lift: "mt-4" },
] as const;

/** One batch of stock, from the purchase to the count. Each step is a box. */
const BOXES = [
  { title: "Purchase received", body: "Batch recorded.", photo: "/landing/inventory/receiving.jpg", alt: "A worker checking a delivery against a clipboard", focus: "object-[center_30%]" },
  { title: "Transfer sent", body: "Main store to branch.", photo: "/landing/inventory/van.jpg", alt: "A worker checking boxes inside a delivery van", focus: "object-center" },
  { title: "Transfer received", body: "Branch stock updated.", photo: "/landing/inventory/shelf-boxes.jpg", alt: "Boxes stacked on a metal shelf", focus: "object-center" },
  { title: "Dispensed", body: "Linked to the visit.", photo: "/landing/pharmacy/handing.jpg", alt: "Tablets being handed over a counter", focus: "object-center" },
  { title: "Stock count", body: "Differences shown.", photo: "/landing/inventory/scanner.jpg", alt: "A worker scanning stock with a handheld scanner", focus: "object-[40%_center]" },
] as const;

/** The three points, as cards that stack as you scroll. */
const CARDS = [
  {
    title: "Purchases and batches",
    body: "Receive stock with its batch, so you know what arrived and what is still there.",
    photo: "/landing/inventory/clipboard.jpg",
    alt: "A worker with a clipboard beside a shelf of boxes",
    focus: "object-center",
    tone: "bg-[color:var(--landing-teal-tint)]",
    text: "",
  },
  {
    title: "Transfers between branches",
    body: "See what was sent, what was received, and where it is now.",
    photo: "/landing/inventory/reach.jpg",
    alt: "A worker reaching for a box on a high storeroom shelf",
    focus: "object-[center_40%]",
    tone: "bg-[color:var(--landing-warm)]",
    text: "",
  },
  {
    title: "Counts you can act on",
    body: "Compare the shelf with the record and find the gap while it can still be explained.",
    photo: "/landing/inventory/aisle.jpg",
    alt: "A worker holding a tablet in a dim storeroom aisle",
    focus: "object-center",
    tone: "bg-[#17494a]",
    text: "dark",
  },
] as const;

const RELATED = [
  { name: "Pharmacy", photo: "/landing/products/pharmacy-1.jpg", href: ROUTES.productsPharmacy },
  { name: "Billing", photo: "/landing/products/billing-1.jpg", href: ROUTES.solutionsBilling },
  { name: "Laboratory", photo: "/landing/products/laboratory-1.jpg", href: ROUTES.solutionsLaboratory },
] as const;

const BODY = "landing-body text-base leading-[1.65] text-[color:var(--landing-ledger-ink)]";

function InventoryHero() {
  return (
    <section className="px-4 pb-10 pt-28 sm:px-[42px]">
      <LandingPillLabel>Inventory</LandingPillLabel>
      <h1 className="landing-display mt-4 flex flex-col font-semibold leading-[0.88] tracking-[-0.06em] text-[clamp(3.6rem,13.5vw,13rem)]">
        <span className="sr-only">Inventory that shows what is on the shelf, in every branch</span>
        {/* The letters are windows onto the photos. */}
        <span
          aria-hidden="true"
          className="w-fit bg-cover bg-center bg-clip-text pb-[0.06em] !text-transparent"
          style={{ backgroundImage: `url(${WORD_PHOTOS.first})`, WebkitTextFillColor: "transparent" }}
        >
          Every shelf,
        </span>
        <span
          aria-hidden="true"
          className="w-fit bg-cover bg-center bg-clip-text pb-[0.1em] italic !text-transparent"
          style={{ backgroundImage: `url(${WORD_PHOTOS.second})`, WebkitTextFillColor: "transparent" }}
        >
          every branch.
        </span>
      </h1>

      <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
        <div className="lg:col-span-5">
          <p className="landing-display text-[clamp(1.25rem,1.8vw,1.6rem)] font-medium leading-[1.25] tracking-[-0.02em]">
            The inventory system that shows <em className="font-medium italic !text-[color:var(--landing-teal)]">what is on the shelf, in every branch</em>.
          </p>
          <p className={cn(BODY, "mt-3 max-w-[30rem] text-[0.9375rem]")}>
            One system for purchases, transfers, counts, and batches, tied to what gets dispensed.
          </p>
          <Link
            href={ROUTES.contacts}
            className="landing-focus landing-btn-primary group mt-6 inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
          >
            Book a demo
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <ul className="m-0 grid list-none grid-cols-3 items-start gap-2.5 p-0 sm:gap-4 lg:col-span-7">
          {HERO_PHOTOS.map((item) => (
            <li key={item.label} className={cn("group", item.lift)}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:rounded-3xl">
                <Image
                  src={item.photo}
                  alt={item.alt}
                  fill
                  priority
                  className={cn("object-cover transition-transform duration-700 group-hover:scale-105", item.focus)}
                  sizes="(min-width: 1024px) 20vw, 33vw"
                />
              </div>
              <span className="landing-body mt-2.5 block text-xs font-semibold text-[color:var(--landing-ink)] sm:text-sm">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function BrandInventoryPage() {
  return (
    <div className="bg-white">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: ROUTES.home },
          { name: "Products", path: ROUTES.ourProducts },
          { name: "Inventory", path: ROUTES.productsInventory },
        ])}
      />
      <InventoryHero />

      {/* One batch, step by step, as big photo rows. */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="landing-display max-w-[18ch] text-[clamp(1.74rem,3.4vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.035em]">
            Follow one batch, <em className="font-medium italic !text-[color:var(--landing-teal)]">step by step</em>
          </h2>
          <ol className="m-0 mt-14 flex list-none flex-col gap-14 p-0 sm:gap-20">
            {BOXES.map((box, i) => (
              <li key={box.title} className="grid items-center gap-6 lg:grid-cols-12 lg:gap-14">
                <div className={cn("relative h-72 overflow-hidden rounded-3xl sm:h-80 lg:col-span-7 lg:h-[22rem]", i % 2 === 1 && "lg:order-2")}>
                  <Image src={box.photo} alt={box.alt} fill className={cn("object-cover transition-transform duration-700 hover:scale-[1.03]", box.focus)} sizes="(min-width: 1024px) 58vw, 100vw" />
                </div>
                <div className={cn("lg:col-span-5", i % 2 === 1 && "lg:order-1")}>
                  <span className="landing-display text-7xl font-semibold leading-none tracking-[-0.06em] !text-[color:var(--landing-teal)]/25 sm:text-8xl">
                    0{i + 1}
                  </span>
                  <h3 className="landing-display mt-2 text-[clamp(1.5rem,2.4vw,2.2rem)] font-medium leading-[1.1] tracking-[-0.03em]">{box.title}</h3>
                  <p className={cn(BODY, "mt-3 max-w-[24rem]")}>{box.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Three points as cards that pile up as you scroll. */}
      <section className="px-2.5 pb-24 sm:pb-32">
        <div className="mx-auto max-w-6xl px-3 sm:px-5">
          <LandingPillLabel>On every shelf</LandingPillLabel>
        </div>
        <div className="mx-auto mt-8 flex max-w-6xl flex-col gap-5">
          {CARDS.map((card, i) => (
            <article
              key={card.title}
              className={cn("grid overflow-hidden rounded-3xl lg:sticky lg:h-[26rem] lg:grid-cols-2", card.tone)}
              style={{ top: `${6 + i * 1.25}rem` }}
            >
              <div className={cn("flex flex-col justify-center px-7 py-10 sm:px-12", i % 2 === 1 && "lg:order-2")}>
                <span className={cn("landing-display text-5xl font-semibold tracking-[-0.05em]", card.text === "dark" ? "!text-white/40" : "!text-[color:var(--landing-teal)]/40")}>
                  0{i + 1}
                </span>
                <h3 className={cn("landing-display mt-3 text-[clamp(1.5rem,2.4vw,2.2rem)] font-medium leading-[1.1] tracking-[-0.03em]", card.text === "dark" && "!text-white")}>
                  {card.title}
                </h3>
                <p className={cn("landing-body mt-3 max-w-[26rem] text-base leading-[1.65]", card.text === "dark" ? "text-white/80" : "text-[color:var(--landing-ledger-ink)]")}>
                  {card.body}
                </p>
              </div>
              <div className="relative min-h-[16rem] lg:min-h-0">
                <Image src={card.photo} alt={card.alt} fill className={cn("object-cover", card.focus)} sizes="(min-width: 1024px) 50vw, 100vw" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Closing line over a dim, empty storeroom. */}
      <section className="px-2.5 pb-24 sm:pb-32">
        <div className="relative isolate flex min-h-[26rem] items-center justify-center overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 lg:min-h-[30rem]">
          <Image src="/landing/inventory/empty-shelves.jpg" alt="" fill className="-z-20 object-cover" sizes="100vw" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/55" />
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
