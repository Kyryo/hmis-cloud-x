"use client";

import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";

import { LandingAboutStats } from "@/features/brand/components/landing/LandingAboutStats";
import { LandingFinalCta } from "@/features/brand/components/landing/LandingFinalCta";
import { LandingProcessScroll } from "@/features/brand/components/landing/LandingProcessScroll";
import { LandingSection } from "@/features/brand/components/landing/LandingSection";
import { LandingSectionHeader } from "@/features/brand/components/landing/LandingSectionHeader";
import { LandingSolutionsPreview } from "@/features/brand/components/landing/LandingSolutionsPreview";
import { LandingWhyCards } from "@/features/brand/components/landing/LandingWhyCards";
import { LANDING_FAQ } from "@/features/brand/constants/landing-home-content";
import { useLandingReveal } from "@/features/brand/hooks/useLandingReveal";
import { cn } from "@/lib/utils";

function LandingReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { ref, isVisible } = useLandingReveal();

  return (
    <div
      ref={ref}
      className={cn("landing-reveal", isVisible && "is-visible", className)}
    >
      {children}
    </div>
  );
}

function LandingFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[color:var(--landing-border)]">
      {LANDING_FAQ.items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `landing-faq-panel-${index}`;

        return (
          <div key={item.question}>
            <h3 className="m-0">
              <button
                type="button"
                id={`landing-faq-trigger-${index}`}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="landing-focus flex min-h-14 w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[color:var(--landing-teal)]"
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span className="landing-text-ink text-base font-semibold sm:text-lg">
                  {item.question}
                </span>
                <ChevronDown
                  className={cn(
                    "size-5 shrink-0 text-[color:var(--landing-ledger-ink)]/50 transition-transform duration-300",
                    isOpen && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={`landing-faq-trigger-${index}`}
              hidden={!isOpen}
            >
              <div className="max-w-[65ch] pb-6">
                {item.answerTitle ? (
                  <p className="landing-body text-base font-semibold leading-[1.7] text-[color:var(--landing-ink)]">
                    {item.answerTitle}
                  </p>
                ) : null}

                {item.answer ? (
                  <p className="landing-body text-base leading-[1.7] text-[color:var(--landing-ledger-ink)]">
                    {item.answer}
                  </p>
                ) : null}

                {item.answerParagraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="landing-body mt-4 text-base leading-[1.7] text-[color:var(--landing-ledger-ink)]"
                  >
                    {paragraph}
                  </p>
                ))}

                {item.answerBullets?.length ? (
                  <ul className="mt-4 space-y-2 pl-5 text-base leading-[1.7] text-[color:var(--landing-ledger-ink)] marker:text-[color:var(--landing-teal)]">
                    {item.answerBullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function LandingHomeSections() {
  return (
    <>
      <LandingReveal>
        <LandingWhyCards />
      </LandingReveal>

      <LandingReveal>
        <LandingAboutStats />
      </LandingReveal>

      <LandingProcessScroll />

      <LandingReveal>
        <LandingSolutionsPreview />
      </LandingReveal>

      <LandingSection variant="muted">
        <LandingReveal>
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <LandingSectionHeader title={LANDING_FAQ.title} />
            <LandingFaqAccordion />
          </div>
        </LandingReveal>
      </LandingSection>

      <LandingFinalCta />
    </>
  );
}
