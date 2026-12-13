"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";

import { ROUTES } from "@/constants/routes";
import { LandingFinalCta } from "@/features/brand/components/landing/LandingFinalCta";
import { LandingPillLabel } from "@/features/brand/components/landing/LandingPillLabel";
import { SOLUTION_THEATRE as content } from "@/features/brand/content/solution-pillars";
import { buildBreadcrumbSchema } from "@/features/brand/seo/build-brand-schema";
import { JsonLd } from "@/features/brand/seo/json-ld";
import { cn } from "@/lib/utils";

/** Photos are from Pexels, free for commercial use. */
const PATHWAY = [
  { name: "Waiting list", body: "Everyone can see who is waiting and what is scheduled.", photo: "/landing/outpatient/referral.jpg", alt: "A doctor talking with a patient about surgery", focus: "object-center" },
  { name: "Pre-op", body: "Preparation steps stay on the patient's pathway.", photo: "/landing/theatre/pre-op.jpg", alt: "Two surgeons adjusting the theatre light before an operation", focus: "object-[center_25%]" },
  { name: "In theatre", body: "The team can see what is in progress right now.", photo: "/landing/theatre/operating.jpg", alt: "Two surgeons operating under a single light", focus: "object-[center_60%]" },
  { name: "Back on the ward", body: "The operation stays connected to the stay and the bill.", photo: "/landing/products/inpatient-2.jpg", alt: "A nurse looking after a patient on the ward", focus: "object-center" },
] as const;

const RELATED = [
  { name: "Inpatient", photo: "/landing/products/inpatient-1.jpg", href: ROUTES.solutionsInpatient },
  { name: "Laboratory", photo: "/landing/products/laboratory-1.jpg", href: ROUTES.solutionsLaboratory },
  { name: "Billing", photo: "/landing/products/billing-1.jpg", href: ROUTES.solutionsBilling },
] as const;

const HEADING =
  "landing-display text-[clamp(1.6rem,3vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.03em] text-balance";
const BODY = "landing-body text-base leading-[1.65] text-[color:var(--landing-ledger-ink)]";

/** A dark theatre with one pool of light that follows the pointer. */
function SpotlightHero() {
  const move = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
  };

  return (
    <section
      onPointerMove={move}
      className="theatre-hero relative flex h-dvh min-h-[40rem] items-end overflow-hidden bg-[#050d0f]"
    >
      <style>{`
        .theatre-hero { --x: 68%; --y: 48%; --r: clamp(11rem, 24vw, 22rem); }
        @media (max-width: 767px) { .theatre-hero { --x: 55%; --y: 32%; } }
        .theatre-shade { background: radial-gradient(circle at var(--x) var(--y),
          rgb(5 13 15 / 0) 0, rgb(5 13 15 / 0.12) calc(var(--r) * 0.55), rgb(5 13 15 / 0.88) var(--r)); }
      `}</style>
      <Image src="/landing/products/theatre-1.jpg" alt="A surgical team operating" fill priority className="object-cover" sizes="100vw" />
      <div aria-hidden="true" className="theatre-shade absolute inset-0" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(5_13_15/0.6)_0%,transparent_25%,transparent_50%,rgb(5_13_15/0.85)_100%)]" />

      <div className="relative w-full px-5 pb-10 sm:px-[42px] sm:pb-14">
        <p className="landing-body text-[13px] font-semibold uppercase tracking-[0.08em] text-white/70">Theatre</p>
        <h1 className="landing-display mt-4 max-w-[15ch] text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.04em] !text-white">
          Lights on. <em className="font-medium italic text-white/70">Everyone knows the plan.</em>
        </h1>
        <p className="landing-body mt-5 max-w-[34rem] text-base leading-[1.65] text-white/80">{content.description}</p>
        <Link
          href={ROUTES.contacts}
          className="landing-focus landing-btn-light group mt-8 inline-flex min-h-12 items-center gap-2 rounded-md px-6 py-3 text-[15px] font-semibold"
        >
          Book a demo
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}

/**
 * The surgical pathway. On wide screens the section pins and scrolling down
 * slides the photos sideways; elsewhere it is an ordinary swipeable row.
 */
function Pathway() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const measure = () => {
      const pinned = window.matchMedia("(min-width: 1024px) and (min-height: 600px)").matches && !reduceMotion;
      const row = track.current;
      setDistance(pinned && row ? Math.max(0, row.scrollWidth - document.documentElement.clientWidth) : 0);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [reduceMotion]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (progress) => -progress * distance);
  const pinned = distance > 0;

  return (
    <section ref={section} className="bg-[#0a1c1f]" style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}>
      <div className={cn("flex flex-col justify-center py-20", pinned && "sticky top-0 h-screen overflow-hidden pb-6 pt-24")}>
        <h2 className={cn(HEADING, "px-5 !text-white sm:px-[42px]")}>
          One patient, <em className="font-medium italic text-white/60">four stops</em>
        </h2>
        <div className={cn("mt-8", !pinned && "snap-x snap-mandatory overflow-x-auto")}>
          <motion.ol
            ref={track}
            style={{ x: pinned ? x : 0 }}
            className="m-0 flex w-max list-none gap-4 px-5 sm:px-[42px]"
          >
            {PATHWAY.map((stop, i) => (
              <li key={stop.name} className="w-[80vw] shrink-0 snap-center sm:w-[32rem] lg:w-[44rem]">
                <div className="relative h-[22rem] overflow-hidden rounded-xl lg:h-[min(30rem,56vh)]">
                  <Image src={stop.photo} alt={stop.alt} fill className={cn("object-cover", stop.focus)} sizes="(min-width: 1024px) 704px, 80vw" />
                </div>
                <div className="mt-5 flex gap-5">
                  <span className="landing-display text-4xl font-medium leading-none !text-white/35">{i + 1}</span>
                  <div>
                    <h3 className="landing-display text-xl font-medium tracking-[-0.02em] !text-white">{stop.name}</h3>
                    <p className="landing-body mt-1 text-[0.9375rem] leading-[1.6] text-white/70">{stop.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}

export function BrandTheatrePage() {
  return (
    <div className="bg-white">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: ROUTES.home },
          { name: "Products", path: ROUTES.ourProducts },
          { name: "Theatre", path: ROUTES.solutionsTheatre },
        ])}
      />
      <SpotlightHero />
      <Pathway />

      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
            <Image src="/landing/theatre/instruments.jpg" alt="Surgical instruments ready while the team works" fill className="object-cover object-[65%_center]" sizes="(min-width: 1024px) 560px, 100vw" />
          </div>
          <div>
            <LandingPillLabel>The surgical day</LandingPillLabel>
            <ul className="m-0 mt-10 list-none space-y-10 p-0">
              {content.points.map((point) => (
                <li key={point.title}>
                  <h2 className={HEADING}>{point.title}</h2>
                  <p className={cn(BODY, "mt-3 max-w-[44ch]")}>{point.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-2.5">
        <div className="relative flex min-h-[32rem] items-center justify-center overflow-hidden rounded-xl px-5 py-16 text-center">
          <Image src="/landing/theatre/doorway.jpg" alt="A view through the doors into an operating theatre" fill className="object-cover" sizes="100vw" />
          <div aria-hidden="true" className="absolute inset-0 bg-[rgb(10_28_31/0.68)]" />
          <div className="relative">
            <h2 className={cn(HEADING, "mx-auto max-w-[20ch] !text-white")}>{content.closingTitle}</h2>
            <p className="landing-body mx-auto mt-5 max-w-[46ch] text-base leading-[1.65] text-white/85">{content.closingBody}</p>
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
                  <div className="relative aspect-[3/2] overflow-hidden rounded-xl">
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
