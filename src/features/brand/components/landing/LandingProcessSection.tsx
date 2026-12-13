"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  Check,
  Pill,
  Receipt,
  ShieldCheck,
  Stethoscope,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { LANDING_PHOTOS } from "@/features/brand/constants/landing-media";
import { cn } from "@/lib/utils";

type Module = {
  name: string;
  icon: LucideIcon;
  /** What this module adds to the visit. */
  adds: string;
  photo: { src: string; alt: string };
};

/** In the order one visit passes through them. */
const MODULES: readonly Module[] = [
  { name: "Registration and visits", icon: UserRound, adds: "Patient checked in at the front desk", photo: LANDING_PHOTOS.teamTalking },
  { name: "Clinical care", icon: Stethoscope, adds: "Notes and orders written on the visit", photo: LANDING_PHOTOS.careDocumentation },
  { name: "Pharmacy and inventory", icon: Pill, adds: "Medicine dispensed, stock updated", photo: LANDING_PHOTOS.pharmacyReview },
  { name: "Billing and payments", icon: Receipt, adds: "Invoice built from what was done", photo: LANDING_PHOTOS.billingReview },
  { name: "Insurance claims", icon: ShieldCheck, adds: "Claim sent with the details attached", photo: LANDING_PHOTOS.facilityOverview },
  { name: "Occupational health", icon: Briefcase, adds: "Fitness record kept with the patient", photo: LANDING_PHOTOS.occupationalHealth },
];

const STEP_MS = 3000;
/** How many of the latest entries sit on the photo. */
const SHOWN = 3;

/** One visit travelling through the modules: each adds its line to the same record. */
export function LandingProcessSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || !inView || reduceMotion) return;
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % MODULES.length), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [active, paused, inView, reduceMotion]);

  const entries = MODULES.slice(0, active + 1).slice(-SHOWN);

  return (
    <section aria-labelledby="landing-modules-heading" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <h2
          id="landing-modules-heading"
          className="landing-display max-w-[16ch] text-[clamp(2.2rem,5.4vw,4.5rem)] font-normal leading-[1.02] tracking-[-0.04em] text-balance"
        >
          Every module your clinic needs,{" "}
          <em className="italic text-[color:var(--landing-teal)]">working together</em>
        </h2>

        <div
          ref={ref}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16"
        >
          <ul className="landing-body m-0 list-none space-y-1 p-0">
            {MODULES.map(({ name, icon: Icon, adds }, index) => {
              const current = index === active;
              return (
                <li key={name}>
                  <button
                    type="button"
                    aria-pressed={current}
                    onClick={() => setActive(index)}
                    className="landing-focus group flex w-full cursor-pointer items-center gap-4 rounded-lg py-3 text-left"
                  >
                    <span
                      className={cn(
                        "flex size-12 shrink-0 items-center justify-center rounded-full transition-all duration-500",
                        current
                          ? "scale-110 bg-[color:var(--landing-teal)] text-white"
                          : index < active
                            ? "bg-[color:var(--landing-teal-tint)] text-[color:var(--landing-teal)]"
                            : "text-[color:var(--landing-ink)]/35",
                      )}
                    >
                      <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={cn(
                          "block text-[clamp(1.25rem,2.4vw,1.9rem)] leading-tight tracking-[-0.025em] transition-colors duration-500",
                          current
                            ? "font-semibold text-[color:var(--landing-ink)]"
                            : "text-[color:var(--landing-ink)]/40 group-hover:text-[color:var(--landing-ink)]",
                        )}
                      >
                        {name}
                      </span>
                      {/* Grid rows animate the height open without measuring it. */}
                      <span
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-500",
                          current ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <span className="overflow-hidden">
                          <span className="block pt-1 text-base text-[color:var(--landing-ledger-ink)]">{adds}</span>
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="relative min-h-[30rem] overflow-hidden rounded-2xl bg-[color:var(--landing-teal)] lg:min-h-[40rem]">
            <AnimatePresence initial={false}>
              <motion.div
                key={MODULES[active].name}
                initial={reduceMotion ? false : { opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={MODULES[active].photo.src}
                  alt={MODULES[active].photo.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

            <div aria-hidden="true" className="landing-body absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
              <p className="mb-3 text-sm font-semibold text-white">
                One visit · {active + 1} of {MODULES.length}
              </p>
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                <AnimatePresence initial={false} mode="popLayout">
                  {entries.map(({ name, adds, icon: Icon }, index) => {
                    const latest = index === entries.length - 1;
                    return (
                      <motion.li
                        key={name}
                        layout={reduceMotion ? false : "position"}
                        initial={reduceMotion ? false : { opacity: 0, y: 40, scale: 0.95 }}
                        animate={{ opacity: latest ? 1 : 0.78, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ type: "spring", stiffness: 220, damping: 24 }}
                        className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-lg"
                      >
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[color:var(--landing-teal-tint)] text-[color:var(--landing-teal)]">
                          <Icon className="size-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1 text-sm font-medium leading-snug text-[color:var(--landing-ink)]">
                          {adds}
                        </span>
                        <Check className="size-5 shrink-0 text-[color:var(--landing-teal)]" strokeWidth={2.5} />
                      </motion.li>
                    );
                  })}
                </AnimatePresence>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
