"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  LayoutGrid,
  Rocket,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

import { LandingPillLabel } from "@/features/brand/components/landing/LandingPillLabel";
import { LANDING_PROCESS } from "@/features/brand/constants/landing-home-content";
import { cn } from "@/lib/utils";

const STEP_ICONS: readonly LucideIcon[] = [
  CalendarCheck,
  LayoutGrid,
  UserPlus,
  Rocket,
];

type Step = (typeof LANDING_PROCESS.steps)[number];

function StepCard({
  step,
  Icon,
  className,
}: {
  step: Step;
  Icon: LucideIcon;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border-[6px] border-[color:var(--landing-teal)]/60 bg-white p-6",
        className,
      )}
    >
      <span className="flex size-14 items-center justify-center rounded-full bg-[color:var(--landing-ink)] text-[color:var(--landing-teal-tint)]">
        <Icon className="size-6" strokeWidth={1.5} aria-hidden="true" />
      </span>
      <h3 className="landing-body mt-10 text-[1.4rem] font-normal leading-tight text-[color:var(--landing-ink)]">
        {step.title}
      </h3>
      <p className="landing-body mt-3 text-[15px] leading-[1.6] text-[color:var(--landing-ledger-ink)]">
        {step.description}
      </p>
    </div>
  );
}

function ProcessHeading() {
  return (
    <div className="mx-auto max-w-xl text-center">
      <LandingPillLabel tone="dark">{LANDING_PROCESS.eyebrow}</LandingPillLabel>
      <h2 className="landing-display mt-8 text-[clamp(1.5rem,2.65vw,2.27rem)] font-normal leading-[1.1] tracking-[-0.025em] !text-white">
        {LANDING_PROCESS.title}
      </h2>
      <p className="landing-body mx-auto mt-6 max-w-[34rem] text-[1.1rem] leading-[1.6] text-white/70">
        {LANDING_PROCESS.description}
      </p>
      <Link
        href={LANDING_PROCESS.cta.href}
        className="landing-focus landing-btn-light group mt-10 inline-flex items-center gap-4 rounded-md py-2 pl-5 pr-2 text-[15px] font-semibold"
      >
        {LANDING_PROCESS.cta.label}
        <span className="flex size-10 items-center justify-center rounded bg-[color:var(--landing-ink)] transition-transform duration-200 group-hover:translate-x-0.5">
          <ArrowRight className="size-4" aria-hidden="true" />
        </span>
      </Link>
    </div>
  );
}

/** Thin outlined shapes that echo the corner artwork in the reference. */
function CornerLines() {
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 320 340"
        className="pointer-events-none absolute left-6 top-0 h-80 w-72 text-white/25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path d="M2 0 V330 H88 C140 250 210 120 330 0" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 320 340"
        className="pointer-events-none absolute bottom-0 right-6 h-80 w-72 rotate-180 text-white/25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path d="M2 0 V330 H88 C140 250 210 120 330 0" />
      </svg>
    </>
  );
}

function ScrollStepCard({
  step,
  Icon,
  index,
  total,
  progress,
}: {
  step: Step;
  Icon: LucideIcon;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const span = 0.42;
  const start = (index / total) * (1 - span) * (total / (total - 1));
  const y = useTransform(
    progress,
    [start, Math.min(start + span, 1)],
    ["105vh", "-65vh"],
  );
  const fromLeft = index % 2 === 0;

  return (
    <motion.li
      style={{ y }}
      className={cn(
        "absolute top-0 w-[18rem] list-none",
        fromLeft ? "left-[4%]" : "right-[4%]",
      )}
    >
      <StepCard step={step} Icon={Icon} />
    </motion.li>
  );
}

/**
 * Pinned heading on a flat dark ground. On wide screens the steps rise
 * through the viewport from alternating sides as the page scrolls; on narrow
 * screens, or with reduced motion, they stack normally.
 */
export function LandingProcessScroll() {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const steps = LANDING_PROCESS.steps;

  return (
    <section
      aria-labelledby="landing-process-heading"
      className="relative bg-[color:var(--landing-teal)]"
    >
      <h2 id="landing-process-heading" className="sr-only">
        {LANDING_PROCESS.title}
      </h2>

      <div
        className={cn(
          "px-5 py-24",
          reduceMotion ? "block" : "xl:hidden",
        )}
      >
        <ProcessHeading />
        <ol className="m-0 mx-auto mt-16 grid max-w-md list-none gap-4 p-0">
          {steps.map((step, index) => (
            <li key={step.title}>
              <StepCard step={step} Icon={STEP_ICONS[index]} />
            </li>
          ))}
        </ol>
      </div>

      {reduceMotion ? null : (
        <div ref={trackRef} className="hidden h-[480vh] xl:block">
          <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
            <CornerLines />
            <div className="relative z-10">
              <ProcessHeading />
            </div>
            <ol className="absolute inset-0 z-20 m-0 p-0">
              {steps.map((step, index) => (
                <ScrollStepCard
                  key={step.title}
                  step={step}
                  Icon={STEP_ICONS[index]}
                  index={index}
                  total={steps.length}
                  progress={scrollYProgress}
                />
              ))}
            </ol>
          </div>
        </div>
      )}
    </section>
  );
}
