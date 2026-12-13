import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import { LandingFinalCta } from "@/features/brand/components/landing/LandingFinalCta";
import { LandingPillLabel } from "@/features/brand/components/landing/LandingPillLabel";
import { PRODUCT_INDEX } from "@/features/brand/content/products";
import { cn } from "@/lib/utils";

const anchor = (group: string) => group.toLowerCase().replace(/\s+/g, "-");

/** One line for each group, shown beside its products. */
const GROUP_NOTES: Record<string, string> = {
  "Patient care": "From the front desk to the ward, every visit stays on one record.",
  "Diagnostics and pharmacy": "Orders, results, dispensing, and stock, tied to the visit that asked for them.",
  Finance: "Bills, claims, and payments that stay attached to the work that created them.",
  "Workforce and virtual care": "Teams, remote consultations, and an assistant for the waiting work.",
};

/** A strip of photos at the top, from across the products. */
const STRIP = [
  { photo: "/landing/front-desk/welcome.jpg", alt: "A receptionist welcoming a patient", ratio: "aspect-[4/5]", lift: "mt-10" },
  { photo: "/landing/laboratory/tech.jpg", alt: "A laboratory technician at work", ratio: "aspect-[3/4]", lift: "mt-0" },
  { photo: "/landing/pharmacy/hands-pills.jpg", alt: "A pharmacist holding out tablets", ratio: "aspect-[4/5]", lift: "mt-14" },
  { photo: "/landing/billing/card-reader.jpg", alt: "A patient paying by card at a clinic counter", ratio: "aspect-[3/4]", lift: "mt-4" },
  { photo: "/landing/workforce/two-nurses.jpg", alt: "Two nurses smiling with their arms crossed", ratio: "aspect-[4/5]", lift: "mt-12" },
] as const;

const BODY = "landing-body text-base leading-[1.65] text-[color:var(--landing-ledger-ink)]";

/** The overview of every product, grouped the same way as the Products menu. */
export function BrandProductsPage() {
  return (
    <div className="bg-white">
      <section className="px-5 pb-6 pt-28 sm:px-8 sm:pt-32">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <LandingPillLabel>Products</LandingPillLabel>
          <h1 className="landing-display mt-5 text-[clamp(2.4rem,6vw,5.2rem)] font-medium leading-[1.0] tracking-[-0.05em]">
            One system. <em className="font-medium italic !text-[color:var(--landing-teal)]">Every part of your clinic.</em>
          </h1>
          <p className={cn(BODY, "mt-5 max-w-[34rem] text-[1.0625rem]")}>
            Sigma HMIS is modular. Start with what your facility needs and add the rest when you are ready.
          </p>
          <nav aria-label="Product groups" className="mt-7 flex flex-wrap justify-center gap-2">
            {PRODUCT_INDEX.map((group) => (
              <a key={group.group} href={`#${anchor(group.group)}`} className="landing-focus landing-btn-secondary rounded-full px-5 py-2.5 text-sm font-semibold">
                {group.group}
              </a>
            ))}
          </nav>
        </div>

        <ul className="m-0 mx-auto mt-12 grid max-w-6xl list-none grid-cols-3 items-start gap-2.5 p-0 sm:gap-4 md:grid-cols-5">
          {STRIP.map((item, i) => (
            <li key={item.photo} className={cn(item.lift, i > 2 && "hidden md:block")}>
              <div className={cn("relative overflow-hidden rounded-2xl sm:rounded-3xl", item.ratio)}>
                <Image src={item.photo} alt={item.alt} fill priority className="object-cover" sizes="(min-width: 768px) 19vw, 33vw" />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        {PRODUCT_INDEX.map((group, g) => (
          <section key={group.group} id={anchor(group.group)} className="grid scroll-mt-28 gap-8 pb-20 last:pb-0 lg:grid-cols-12 lg:gap-14 lg:pb-28">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <span className="landing-display text-6xl font-semibold leading-none tracking-[-0.06em] !text-[color:var(--landing-teal)]/25 sm:text-7xl">
                  0{g + 1}
                </span>
                <h2 className="landing-display mt-3 text-[clamp(1.6rem,2.8vw,2.4rem)] font-medium leading-[1.05] tracking-[-0.035em]">{group.group}</h2>
                <p className={cn(BODY, "mt-3 max-w-[20rem] text-[0.9375rem]")}>{GROUP_NOTES[group.group]}</p>
              </div>
            </div>

            <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:col-span-8">
              {group.items.map((item, i) => (
                <li key={item.slug} className={cn(i % 2 === 1 && "sm:mt-12")}>
                  <Link href={item.href} className="landing-focus group relative block h-[22rem] overflow-hidden rounded-3xl bg-[#17494a] sm:h-[24rem]">
                    <Image
                      src={item.photo}
                      alt=""
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                    <span className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-white text-[color:var(--landing-teal)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <ArrowUpRight aria-hidden="true" className="size-5" />
                    </span>
                    <span className="absolute inset-x-0 bottom-0 p-6">
                      <span className="landing-display block text-[1.45rem] font-medium leading-tight tracking-[-0.025em] !text-white">{item.name}</span>
                      <span className="landing-body mt-1.5 block text-sm leading-snug text-white/85">{item.blurb}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <div className="mt-6 flex justify-center">
          <Link href={ROUTES.contacts} className="landing-focus landing-btn-primary group inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold">
            Book a demo
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      <LandingFinalCta />
    </div>
  );
}
