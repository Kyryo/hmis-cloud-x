"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { ROUTES } from "@/constants/routes";
import { LandingPillLabel } from "@/features/brand/components/landing/LandingPillLabel";
import { LANDING_PHOTOS } from "@/features/brand/constants/landing-media";
import {
  LANDING_REVENUE,
  LANDING_SOLUTION,
} from "@/features/brand/constants/landing-home-content";
import { cn } from "@/lib/utils";

const PANELS = [
  { ...LANDING_SOLUTION.items[0], href: ROUTES.solutionsOutpatient, photo: LANDING_PHOTOS.careDocumentation },
  { ...LANDING_SOLUTION.items[1], href: ROUTES.solutionsOperations, photo: LANDING_PHOTOS.pharmacyReview },
  { ...LANDING_SOLUTION.items[2], href: ROUTES.solutionsBilling, photo: LANDING_PHOTOS.billingReview },
  {
    title: "See the whole facility",
    description: LANDING_REVENUE.description,
    href: ROUTES.solutions,
    photo: LANDING_PHOTOS.facilityOverview,
  },
] as const;

/** Time each panel stays open before the next one takes over. */
const AUTO_ADVANCE_MS = 5000;

/** Teal band with a heading and four panels; the open panel grows wide. */
export function LandingSystemAccordion() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);
  const inView = useInView(listRef, { amount: 0.4 });
  const reduceMotion = useReducedMotion();

  // Cycle through the panels while the section is on screen, and stop as soon
  // as someone points at or focuses a panel so it never moves under them.
  useEffect(() => {
    if (paused || !inView || reduceMotion) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % PANELS.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [paused, inView, reduceMotion, active]);

  return (
    <section className="bg-white p-2.5">
      <div className="rounded-lg bg-[color:var(--landing-teal)] px-5 pb-5 pt-12 sm:px-8 sm:pt-16">
        <div className="flex flex-col justify-between gap-8 px-1 sm:px-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <LandingPillLabel tone="dark">Sigma HMIS</LandingPillLabel>
            <h2 className="landing-display mt-7 text-[clamp(1.75rem,3.6vw,3rem)] font-normal leading-[1.08] tracking-[-0.03em] !text-white text-balance">
              One system from the front desk to the finish.
            </h2>
            <p className="landing-body mt-6 max-w-[48ch] text-base leading-[1.65] text-white/75">
              {LANDING_SOLUTION.description}
            </p>
          </div>
          <Link
            href={ROUTES.contacts}
            className="landing-focus landing-btn-light group inline-flex items-center gap-3 self-start rounded-md px-6 py-3.5 text-[15px] font-semibold lg:self-auto"
          >
            Book a demo
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        <ol
          ref={listRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="m-0 mt-12 flex list-none flex-col gap-2.5 p-0 lg:h-[34rem] lg:flex-row">
          {PANELS.map((panel, index) => {
            const isActive = index === active;
            return (
              <li
                key={panel.title}
                onMouseEnter={() => setActive(index)}
                className={cn(
                  "relative isolate flex min-h-[26rem] min-w-0 flex-col overflow-hidden rounded-md bg-[color:var(--landing-teal-hover)] transition-[flex-grow,background-color] duration-500 ease-out lg:flex-shrink lg:basis-0",
                  isActive ? "lg:grow-[6]" : "lg:grow-[1]",
                )}
              >
                <Image
                  src={panel.photo.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className={cn(
                    "-z-20 object-cover transition-opacity duration-500",
                    isActive ? "opacity-100" : "opacity-40",
                  )}
                />
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 -z-10 transition-opacity duration-500",
                    "bg-[linear-gradient(180deg,rgb(11_110_110/0.55)_0%,rgb(11_110_110/0.15)_38%,rgb(9_86_86/0.92)_100%)]",
                    isActive ? "opacity-100" : "opacity-0",
                  )}
                />
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 -z-10 bg-[color:var(--landing-teal-hover)]/70 transition-opacity duration-500",
                    isActive ? "opacity-0" : "opacity-100",
                  )}
                />

                <button
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className="landing-focus landing-body absolute inset-0 z-10 hidden cursor-pointer lg:block"
                >
                  <span className="sr-only">{panel.title}</span>
                </button>

                <span
                  className={cn(
                    "landing-display block px-6 pt-8 font-normal tracking-[-0.03em] text-white transition-all duration-500 lg:px-8 lg:pt-10",
                    isActive ? "text-[clamp(2.25rem,3.6vw,3.25rem)]" : "text-[1.6rem] lg:text-center",
                  )}
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div
                  className={cn(
                    "mt-auto px-6 pb-7 pt-10 transition-opacity duration-500 lg:px-8 lg:pb-9",
                    isActive ? "opacity-100" : "lg:pointer-events-none lg:opacity-0",
                  )}
                >
                  <div className="lg:w-[30rem]">
                    <div className="border-t border-white/20 pt-8">
                      <h3 className="landing-display text-[1.6rem] font-normal leading-[1.15] tracking-[-0.02em] text-white">
                        {panel.title}
                      </h3>
                      <p className="landing-body mt-4 max-w-[40ch] text-[0.9375rem] leading-[1.65] text-white/75">
                        {panel.description}
                      </p>
                      <Link
                        href={panel.href}
                        tabIndex={isActive ? 0 : -1}
                        className="landing-focus landing-body relative z-20 mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white underline underline-offset-4"
                      >
                        Learn more
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
