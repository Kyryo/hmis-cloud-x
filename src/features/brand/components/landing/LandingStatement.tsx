"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
  ReferralSlip,
  ReturnedClaim,
  StickyNote,
  StockCard,
} from "@/features/brand/components/landing/LandingProblemArtifacts";
import { LANDING_PROBLEM } from "@/features/brand/constants/landing-home-content";
import { cn } from "@/lib/utils";

/** One entry per item in LANDING_PROBLEM.items, in the same order. */
const SCENES = [
  { Artifact: ReferralSlip, tilt: -5, span: "lg:col-span-7", ground: "bg-[color:var(--color-brand-paper)]" },
  { Artifact: StockCard, tilt: 4, span: "lg:col-span-5", ground: "bg-[color:var(--landing-teal-tint)]" },
  { Artifact: ReturnedClaim, tilt: 3, span: "lg:col-span-5", ground: "bg-[color:var(--landing-teal-tint)]" },
  { Artifact: StickyNote, tilt: -4, span: "lg:col-span-7", ground: "bg-[color:var(--color-brand-paper)]" },
] as const;

/** The problem: a statement, then the stray paper behind each of four causes. */
export function LandingStatement() {
  const reduceMotion = useReducedMotion();
  const [lead, rest] = LANDING_PROBLEM.title.split("\n");

  return (
    <section
      aria-labelledby="landing-statement-heading"
      className="bg-white px-2.5 py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
        <h2
          id="landing-statement-heading"
          className="landing-display text-[clamp(2.1rem,5vw,4.25rem)] font-normal leading-[1.02] tracking-[-0.04em] text-[color:var(--landing-ink)] text-balance"
        >
          {lead}{" "}
          <em className="italic text-[color:var(--landing-teal)]">{rest}</em>
        </h2>
        <p className="landing-body max-w-[44ch] text-base leading-[1.7] text-[color:var(--landing-ledger-ink)]">
          {LANDING_PROBLEM.description}
        </p>
      </div>

      <ul className="m-0 mx-auto mt-14 grid max-w-6xl list-none gap-2.5 p-0 lg:grid-cols-12">
        {LANDING_PROBLEM.items.map((item, index) => {
          const { Artifact, tilt, span, ground } = SCENES[index];

          return (
            <li key={item.title} className={cn("flex flex-col overflow-hidden rounded-lg", ground, span)}>
              <div aria-hidden="true" className="flex min-h-[19rem] flex-1 items-center justify-center px-4 pt-10">
                {/* The sheet drops onto the desk, and straightens when pointed at. */}
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: -32, rotate: 0 }}
                  whileInView={{ opacity: 1, y: 0, rotate: tilt }}
                  whileHover={reduceMotion ? undefined : { rotate: 0, scale: 1.03 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ type: "spring", stiffness: 140, damping: 16 }}
                  style={reduceMotion ? { rotate: tilt } : undefined}
                >
                  <Artifact />
                </motion.div>
              </div>
              <div className="px-6 pb-7 pt-8 sm:px-8">
                <h3 className="landing-display text-[1.6rem] font-normal leading-[1.15] tracking-[-0.02em] text-[color:var(--landing-ink)]">
                  {item.title}
                </h3>
                <p className="landing-body mt-3 max-w-[46ch] text-[0.9375rem] leading-[1.65] text-[color:var(--landing-ledger-ink)]">
                  {item.description}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="landing-display mx-auto mt-20 max-w-[30ch] px-5 text-center text-[clamp(1.4rem,2.4vw,2rem)] font-normal leading-[1.25] tracking-[-0.025em] text-[color:var(--landing-ink)] text-balance">
        {LANDING_PROBLEM.closing}
      </p>
    </section>
  );
}
