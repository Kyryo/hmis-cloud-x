import { ArrowRight, ArrowUpRight, CircleCheck, Clock3, FileText, Send } from "lucide-react";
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
  closingTitle: "A rejected claim is revenue you earned and still cannot collect.",
  closingBody: "Claims is your facility's record of what left the building, and what still needs a person.",
} as const;

/** The four places a claim can be, each drawn as a folder with a tab. */
const FOLDERS = [
  { tab: "Preparing", photo: "/landing/claims/folder-pick.jpg", alt: "A hand picking a claim file out of a box", color: "bg-[#f1c76b]", focus: "object-center" },
  { tab: "Submitted", photo: "/landing/claims/pen.jpg", alt: "A pen being handed across a signed document", color: "bg-[#e9a48a]", focus: "object-center" },
  { tab: "Waiting", photo: "/landing/claims/binders.jpg", alt: "A shelf of labelled blue binders", color: "bg-[#9cc3c0]", focus: "object-center" },
  { tab: "Paid", photo: "/landing/claims/stamp.jpg", alt: "A rubber stamp resting on an open document", color: "bg-[#b9cf8f]", focus: "object-center" },
] as const;

const POINTS = [
  {
    title: "Prepare with context",
    body: "Build the claim from the visit and the bill, not from a separate spreadsheet of guesses.",
    photo: "/landing/claims/clipboard.jpg",
    alt: "People gathered around a clipboard with an insurance form",
  },
  {
    title: "Catch missing rules",
    body: "Auth numbers, scheme codes, and diagnosis mismatches should surface before the claim leaves the facility.",
    photo: "/landing/claims/policy.jpg",
    alt: "An insurance policy form with pens on top",
  },
  {
    title: "Submit and keep the record",
    body: "What was sent stays visible, so follow-up is not a reconstruction of last Tuesday.",
    photo: "/landing/claims/archive-box.jpg",
    alt: "A hand lifting a tied file from an archive box",
  },
  {
    title: "Track every state",
    body: "Submitted, rejected, waiting, paid. The queue is a list of work, not a search.",
    photo: "/landing/claims/reach.jpg",
    alt: "A hand reaching for a file on a stack of folders",
  },
] as const;

const RELATED = [
  { name: "Billing", photo: "/landing/products/billing-1.jpg", href: ROUTES.solutionsBilling },
  { name: "Payments", photo: "/landing/products/payments-1.jpg", href: ROUTES.solutionsPayments },
  { name: "Front desk", photo: "/landing/front-desk/welcome.jpg", href: ROUTES.productsFrontDesk },
] as const;

const BODY = "landing-body text-base leading-[1.65] text-[color:var(--landing-ledger-ink)]";

/**
 * The hero is plain white: the message in the middle, a photo in each corner, and a
 * small light label over the edge of each photo, one for each stage of a claim.
 */
const CORNERS = [
  { tab: "Preparing", note: "Built from the visit", Icon: FileText, photo: "/landing/claims/folder-pick.jpg", alt: "A hand picking a claim file out of a box", place: "lg:left-[6%] lg:top-[16%] lg:h-[15.5rem] lg:w-[13rem]", chip: "lg:left-[58%] lg:top-[60%]" },
  { tab: "Submitted", note: "Sent to the scheme", Icon: Send, photo: "/landing/claims/pen.jpg", alt: "A pen being handed across a signed document", place: "lg:right-[7%] lg:top-[13%] lg:h-[14rem] lg:w-[12rem]", chip: "lg:right-[45%] lg:top-[40%]" },
  { tab: "Waiting", note: "Follow-up on the list", Icon: Clock3, photo: "/landing/claims/binders.jpg", alt: "A shelf of labelled blue binders", place: "lg:bottom-[7%] lg:left-[5%] lg:h-[13rem] lg:w-[17rem]", chip: "lg:left-[40%] lg:top-[25%]" },
  { tab: "Paid", note: "Matched to the bill", Icon: CircleCheck, photo: "/landing/claims/stamp.jpg", alt: "A rubber stamp resting on an open document", place: "lg:bottom-[5%] lg:right-[6%] lg:h-[17rem] lg:w-[15rem]", chip: "lg:right-[50%] lg:top-[56%]" },
] as const;

function ClaimsHero() {
  return (
    <section className="relative px-5 pb-12 pt-28 sm:px-10 lg:flex lg:h-[calc(100dvh-1rem)] lg:min-h-[40rem] lg:items-center lg:justify-center lg:pb-0 lg:pt-20">
      <style>{`
        @keyframes corner-in { from { opacity: 0; transform: translateY(1.25rem); } to { opacity: 1; transform: translateY(0); } }
        .corner { animation: corner-in 0.9s cubic-bezier(.2,.8,.2,1) both; }
        @media (prefers-reduced-motion: reduce) { .corner { animation: none; } }
      `}</style>
      <div className="relative z-10 mx-auto flex max-w-[58rem] flex-col items-center text-center">
        {/* A small solid mark above the headline. */}
        <span aria-hidden="true" className="mb-8 block size-[3.25rem] rounded-[40%] bg-[color:var(--landing-teal)]" />
        <h1 className="landing-display text-[clamp(2.4rem,6vw,5.4rem)] font-medium leading-[1.0] tracking-[-0.05em]">
          The claims system that gives <em className="font-medium italic !text-[color:var(--landing-teal)]">every claim a place.</em>
        </h1>
        <p className={cn(BODY, "mt-6 max-w-[36rem] text-[1.0625rem]")}>
          Sigma keeps each claim visible from preparation through payment, so follow-up is a list of work, not a search.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={ROUTES.contacts}
            className="landing-focus landing-btn-primary group inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-2.5 text-[0.9375rem] font-semibold"
          >
            Book a demo
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href={ROUTES.ourProducts}
            className="landing-focus landing-btn-secondary inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-2.5 text-[0.9375rem] font-semibold"
          >
            See all products
          </Link>
        </div>
      </div>

      <ul className="m-0 mt-14 grid list-none grid-cols-2 gap-x-3 gap-y-10 p-0 lg:mt-0 lg:block">
        {CORNERS.map((c, i) => (
          <li key={c.tab} className={cn("corner relative lg:absolute", c.place)} style={{ animationDelay: `${i * 0.15}s` }}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg lg:aspect-auto lg:size-full">
              <Image src={c.photo} alt={c.alt} fill priority className="object-cover" sizes="(min-width: 1024px) 17rem, 48vw" />
            </div>
            <div className="landing-body absolute -bottom-4 left-2 right-2 flex items-center gap-3 rounded-xl bg-[color:var(--landing-teal-tint)] px-3.5 py-3 lg:-right-20 lg:bottom-6 lg:left-auto lg:w-[13.5rem]">
              <c.Icon aria-hidden="true" className="size-5 shrink-0 text-[color:var(--landing-teal)]" strokeWidth={1.8} />
              <span>
                <span className="block text-sm font-medium leading-tight text-[color:var(--landing-ink)]">{c.tab}</span>
                <span className="block text-xs text-[color:var(--landing-ledger-ink)]">{c.note}</span>
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function BrandClaimsPage() {
  return (
    <div className="bg-white">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: ROUTES.home },
          { name: "Products", path: ROUTES.ourProducts },
          { name: "Claims", path: ROUTES.solutionsClaims },
        ])}
      />
      <ClaimsHero />

      {/* The four points as a swipeable strip of tall photo cards. */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="landing-display max-w-[20ch] text-[clamp(1.74rem,3.4vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.035em]">
            From the first form <em className="font-medium italic !text-[color:var(--landing-teal)]">to the last payment</em>
          </h2>
        </div>
        <ol className="m-0 mt-12 flex list-none snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-[max(2rem,calc((100vw-72rem)/2+2rem))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {POINTS.map((point, i) => (
            <li key={point.title} className="group relative h-[30rem] w-[82vw] max-w-[26rem] shrink-0 snap-start overflow-hidden rounded-3xl sm:h-[34rem]">
              <Image src={point.photo} alt={point.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="26rem" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <span className="landing-display text-5xl font-semibold leading-none tracking-[-0.05em] !text-white/45">0{i + 1}</span>
                <h3 className="landing-display mt-3 text-[1.6rem] font-medium leading-tight tracking-[-0.025em] !text-white">{point.title}</h3>
                <p className="landing-body mt-2 text-[0.9375rem] leading-snug text-white/85">{point.body}</p>
              </div>
            </li>
          ))}
          <li aria-hidden="true" className="w-1 shrink-0" />
        </ol>
      </section>

      {/* Closing line over a spread of folders. */}
      <section className="px-2.5 pb-24 sm:pb-32">
        <div className="relative isolate flex min-h-[26rem] items-center justify-center overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 lg:min-h-[30rem]">
          <Image src="/landing/claims/yellow.jpg" alt="" fill className="-z-20 object-cover" sizes="100vw" />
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
