"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, CircleAlert } from "lucide-react";

import { cn } from "@/lib/utils";

type Step = { time: string; label: string; note: string; recorded: boolean };

const STEPS: readonly Step[] = [
  { time: "08:10", label: "Patient registered", note: "On the record", recorded: true },
  { time: "08:25", label: "Seen by clinician", note: "On the record", recorded: true },
  { time: "08:40", label: "Medicine dispensed", note: "Not in the stock ledger", recorded: false },
  { time: "09:05", label: "Lab result returned", note: "Not linked to the visit", recorded: false },
  { time: "09:30", label: "Invoice raised", note: "On the record", recorded: true },
  { time: "09:45", label: "Claim submitted", note: "Bounced, rule missing", recorded: false },
];

const MISSING = STEPS.filter((step) => !step.recorded).length;

/** One clinic morning, with the steps that never made it onto the record. */
export function LandingRecordMock() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="rounded-lg border border-[color:var(--landing-border)] bg-white p-3 shadow-[0_30px_70px_-40px_rgba(31,42,36,0.45)] sm:p-4">
      <div className="flex items-center justify-between px-3 pb-3 pt-2">
        <p className="landing-body text-sm font-semibold text-[color:var(--landing-ink)]">
          A normal clinic morning
        </p>
        <p className="landing-body text-xs text-[color:var(--landing-ledger-ink)]">Illustrative</p>
      </div>

      <ol className="m-0 list-none space-y-2 p-0">
        {STEPS.map((step, index) => (
          <motion.li
            key={step.label}
            initial={reduceMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "flex items-center gap-4 rounded-md px-4 py-3.5",
              step.recorded
                ? "bg-[color:var(--landing-warm)]"
                : "border border-dashed border-[color:var(--landing-amber)]/50 bg-[color:var(--landing-amber-tint)]",
            )}
          >
            <span className="landing-body w-11 shrink-0 text-xs tabular-nums text-[color:var(--landing-ledger-ink)]">
              {step.time}
            </span>
            <span className="landing-body min-w-0 flex-1">
              <span className="block text-[0.9375rem] font-medium text-[color:var(--landing-ink)]">
                {step.label}
              </span>
              <span
                className={cn(
                  "block text-xs",
                  step.recorded ? "text-[color:var(--landing-ledger-ink)]" : "text-[color:var(--landing-amber)]",
                )}
              >
                {step.note}
              </span>
            </span>
            <span
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-full",
                step.recorded
                  ? "bg-[color:var(--landing-teal)] text-white"
                  : "bg-[color:var(--landing-amber)] text-white",
              )}
            >
              {step.recorded ? (
                <Check className="size-4" aria-label="Recorded" />
              ) : (
                <CircleAlert className="size-4" aria-label="Missing from the record" />
              )}
            </span>
          </motion.li>
        ))}
      </ol>

      <p className="landing-body px-3 pb-2 pt-4 text-sm text-[color:var(--landing-ledger-ink)]">
        <span className="font-semibold text-[color:var(--landing-amber)]">{MISSING} of {STEPS.length}</span>{" "}
        steps never reached one shared record.
      </p>
    </div>
  );
}
