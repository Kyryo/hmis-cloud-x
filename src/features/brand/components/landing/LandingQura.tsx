"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * Qura, the clinic work assistant, told as a story that plays on a loop. What is
 * claimed here follows the backend (hmis-cloud-api, eportal/assistant): rules
 * build and rank the work list, the AI gets reference codes in place of patient
 * names, and anything that changes a record waits for the person to type "yes".
 * All patients shown are made up.
 */

const CHAPTERS = [
  {
    question: "What needs me right now?",
    answer: "Everything waiting for you, ranked by your clinic's rules.",
    length: 7000,
  },
  {
    question: "What does the AI get to see?",
    answer: "Codes. Only you see the names.",
    length: 6500,
  },
  {
    question: "haemoglobin is 6.2",
    answer: "Nothing is saved until you say yes.",
    length: 7000,
  },
] as const;

const STARTS = CHAPTERS.map((_, index) => CHAPTERS.slice(0, index).reduce((sum, chapter) => sum + chapter.length, 0));
const TOTAL = CHAPTERS.reduce((sum, chapter) => sum + chapter.length, 0);
const TICK = 50;
const EASE = [0.16, 1, 0.3, 1] as const;

type Level = "Critical" | "High" | "Routine";

/** Listed in urgency order. */
const WORK: readonly { code: string; name: string; level: Level; what: string }[] = [
  { code: "T1 · Person A", name: "Chikondi Banda", level: "Critical", what: "Potassium result, nobody told yet" },
  { code: "T2 · Person B", name: "Thandiwe Phiri", level: "High", what: "Chest X-ray waiting for a report" },
  { code: "T3 · Person C", name: "Mphatso Gondwe", level: "High", what: "Waiting a long time to be seen" },
  { code: "T4 · Person D", name: "Yamikani Mwale", level: "Routine", what: "Blood sample to collect" },
  { code: "T5 · Person E", name: "Limbani Chirwa", level: "Routine", what: "Scan to book" },
];

/** How the same work arrives, before anything has ranked it. */
const JUMBLED = [3, 4, 1, 0, 2].map((index) => WORK[index]);
const SCATTER = [
  { x: -90, rotate: -5 },
  { x: 70, rotate: 4 },
  { x: -30, rotate: 2 },
  { x: 100, rotate: -3 },
  { x: -70, rotate: 5 },
];

const DOT: Record<Level, string> = {
  Critical: "bg-[#c2341d]",
  High: "bg-[color:var(--landing-amber)]",
  Routine: "bg-[color:var(--landing-teal)]",
};

const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&";

/** `from` turning into `to`, letter by letter, as `progress` goes from 0 to 1. */
function scramble(from: string, to: string, progress: number) {
  if (progress <= 0) return from;
  if (progress >= 1) return to;
  const length = Math.round(from.length + (to.length - from.length) * progress);
  const settled = Math.floor(to.length * progress);
  const noise = Array.from(
    { length: Math.max(0, length - settled) },
    (_, index) => GLYPHS[(index * 7 + Math.floor(progress * 60)) % GLYPHS.length],
  );
  return to.slice(0, settled) + noise.join("");
}

/** The part of `text` typed so far, for typing that starts at `from` ms. */
function typed(text: string, time: number, from = 200) {
  return text.slice(0, Math.max(0, Math.floor((time - from) / 50)));
}

function WorkRows({ chapter, time, animate }: { chapter: number; time: number; animate: boolean }) {
  const sorted = chapter !== 0 || time > 2100;
  const spotlight = chapter === 0 && time > 3200;

  return (
    <ol className="m-0 flex list-none flex-col items-center gap-1 p-0">
      {(sorted ? WORK : JUMBLED).map((row, index) => {
        // In the privacy chapter the names turn to codes one row after another.
        const progress = chapter === 1 ? (time - 2200 - index * 300) / 700 : 0;
        const coded = progress > 0;
        const first = spotlight && index === 0;

        return (
          <motion.li
            key={row.name}
            layout={animate ? "position" : false}
            initial={false}
            animate={{
              x: sorted ? 0 : SCATTER[index].x / 3,
              rotate: sorted ? 0 : SCATTER[index].rotate,
              opacity: !sorted ? 0.4 : spotlight && !first ? 0.3 : 1,
              scale: first ? 1.06 : 1,
            }}
            transition={animate ? { type: "spring", stiffness: 130, damping: 18 } : { duration: 0 }}
            className={cn("flex w-full max-w-[20rem] items-center gap-4 py-2.5", first && "mb-3")}
          >
            <span className="relative flex size-3 shrink-0">
              {first && animate ? (
                <span className={cn("absolute inset-0 animate-ping rounded-full", DOT[row.level])} />
              ) : null}
              <span className={cn("relative size-3 rounded-full", DOT[row.level])} />
            </span>
            <span className="min-w-0">
              <span
                className={cn(
                  "block whitespace-nowrap text-[1.35rem] font-semibold leading-tight tracking-[-0.02em]",
                  coded ? "font-mono text-[color:var(--landing-teal)]" : "text-[color:var(--landing-ink)]",
                )}
              >
                {scramble(row.name, row.code, progress)}
              </span>
              <span
                className={cn(
                  "mt-0.5 block text-sm",
                  first ? "font-semibold text-[#c2341d]" : "text-[color:var(--landing-ledger-ink)]",
                )}
              >
                {row.level} · {row.what}
              </span>
            </span>
          </motion.li>
        );
      })}
    </ol>
  );
}

function Confirm({ time, animate }: { time: number; animate: boolean }) {
  const offered = time > 1500;
  const saved = time > 4200;

  if (!offered) return null;

  return (
    <motion.div
      initial={animate ? { opacity: 0, scale: 0.8 } : false}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="flex flex-col items-center text-center"
    >
      <p className="text-lg text-[color:var(--landing-ledger-ink)]">Haemoglobin</p>
      <p
        className={cn(
          "landing-display text-[clamp(8rem,24vw,15rem)] font-medium leading-none tracking-[-0.07em] tabular-nums transition-colors duration-500",
          saved ? "!text-[color:var(--landing-teal)]" : "!text-[#c9cdcb]",
        )}
      >
        6.2
      </p>
      <p className="mt-4 flex min-h-12 items-center gap-3 text-xl font-semibold text-[color:var(--landing-ink)]">
        {saved ? (
          <>
            <motion.span
              initial={animate ? { scale: 0, rotate: -90 } : false}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 15 }}
              className="flex size-12 items-center justify-center rounded-full bg-[color:var(--landing-teal)] text-white"
            >
              <Check className="size-6" strokeWidth={3} />
            </motion.span>
            Saved to the result sheet
          </>
        ) : time > 2600 ? (
          <span className="italic">
            {typed("yes", time, 3200) || "Waiting for you"}
            <span className="ml-1 inline-block h-[1em] w-[3px] translate-y-[0.15em] animate-pulse bg-[color:var(--landing-teal)]" />
          </span>
        ) : null}
      </p>
    </motion.div>
  );
}

export function LandingQura() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduceMotion = useReducedMotion();
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const animate = !reduceMotion;

  // With reduced motion nothing plays by itself; each chapter shows how it ends.
  useEffect(() => {
    if (reduceMotion) setElapsed(CHAPTERS[0].length - TICK);
  }, [reduceMotion]);

  useEffect(() => {
    if (paused || !inView || reduceMotion) return;
    const timer = window.setInterval(() => setElapsed((value) => (value + TICK) % TOTAL), TICK);
    return () => window.clearInterval(timer);
  }, [paused, inView, reduceMotion]);

  const chapter = STARTS.reduce((found, start, index) => (elapsed >= start ? index : found), 0);
  const time = elapsed - STARTS[chapter];
  const { question, answer } = CHAPTERS[chapter];

  // There are no visible controls: a click pauses, or steps on when nothing plays.
  function onStageClick() {
    if (reduceMotion) {
      const next = (chapter + 1) % CHAPTERS.length;
      setElapsed(STARTS[next] + CHAPTERS[next].length - TICK);
      return;
    }
    setPaused((value) => !value);
  }

  return (
    <section aria-labelledby="landing-qura-heading" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <p className="landing-body text-sm font-semibold text-[color:var(--landing-teal)]">Qura AI</p>
        <h2
          id="landing-qura-heading"
          className="landing-display mx-auto mt-4 max-w-[15ch] text-[clamp(2.4rem,6.5vw,5.5rem)] font-normal leading-[0.98] tracking-[-0.045em] text-[color:var(--landing-ink)] text-balance"
        >
          Meet Qura. <em className="italic text-[color:var(--landing-teal)]">Your shift, already sorted.</em>
        </h2>
        <ul className="sr-only">
          {CHAPTERS.map((item) => (
            <li key={item.answer}>{item.answer}</li>
          ))}
        </ul>
      </div>

      <div ref={ref} className="landing-body relative mx-auto mt-16 max-w-3xl">
        {/* Keyboard users get the same pause that a click gives; it shows only when focused. */}
        <button
          type="button"
          onClick={onStageClick}
          className="landing-focus sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:-top-8 focus-visible:left-1/2 focus-visible:-translate-x-1/2"
        >
          {reduceMotion ? "Next example" : paused ? "Play animation" : "Pause animation"}
        </button>

        <div aria-hidden="true" onClick={onStageClick} className="cursor-pointer select-none">
          <p className="landing-display flex min-h-[2.6em] items-center justify-center text-center text-[clamp(1.5rem,3.6vw,2.5rem)] italic leading-[1.2] tracking-[-0.025em]">
            <span>
              {typed(question, time)}
              {chapter !== 2 ? (
                <span className="ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.12em] animate-pulse bg-[color:var(--landing-teal)]" />
              ) : null}
            </span>
          </p>

          <div className="-mx-4 mt-8 flex min-h-[25rem] items-center justify-center overflow-x-clip px-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={chapter === 2 ? "confirm" : "list"}
                initial={animate ? { opacity: 0, y: 20 } : false}
                animate={{ opacity: 1, y: 0 }}
                exit={animate ? { opacity: 0, y: -20 } : undefined}
                transition={{ duration: 0.35, ease: EASE }}
                className="w-full"
              >
                {chapter === 2 ? (
                  <Confirm time={time} animate={animate} />
                ) : (
                  <WorkRows chapter={chapter} time={time} animate={animate} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex min-h-8 items-center justify-center text-center">
            <AnimatePresence mode="wait">
              {time > 2400 || reduceMotion ? (
                <motion.p
                  key={answer}
                  initial={animate ? { opacity: 0, y: 12 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  exit={animate ? { opacity: 0 } : undefined}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="text-lg text-[color:var(--landing-ledger-ink)]"
                >
                  {answer}
                </motion.p>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
