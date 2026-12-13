"use client";

import { useInView } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { ROUTES } from "@/constants/routes";
import { LandingFinalCta } from "@/features/brand/components/landing/LandingFinalCta";
import { LandingPillLabel } from "@/features/brand/components/landing/LandingPillLabel";
import { SOLUTION_DENTAL as content } from "@/features/brand/content/solution-pillars";
import { buildBreadcrumbSchema } from "@/features/brand/seo/build-brand-schema";
import { JsonLd } from "@/features/brand/seo/json-ld";
import { cn } from "@/lib/utils";

/** Photos are from Pexels, free for commercial use. */
const SMILE = [
  { photo: "/landing/dental/shades.jpg", alt: "A patient laughing in the dental chair", tilt: "-rotate-[10deg] -translate-y-[38%] hidden sm:block", focus: "object-[68%_center]" },
  { photo: "/landing/dental/child.jpg", alt: "A child smiling during a check-up", tilt: "-rotate-[5deg] -translate-y-[11%]", focus: "object-[65%_center]" },
  { photo: "/landing/dental/mirror.jpg", alt: "A patient smiling at a hand mirror", tilt: "", focus: "object-[40%_center]" },
  { photo: "/landing/dental/model.jpg", alt: "A dentist showing a patient a model of teeth", tilt: "rotate-[5deg] -translate-y-[11%]", focus: "object-[38%_center]" },
  { photo: "/landing/dental/checkup.jpg", alt: "A dentist checking an older patient's teeth", tilt: "rotate-[10deg] -translate-y-[38%] hidden sm:block", focus: "object-center" },
] as const;

const STORY = [
  { when: "In the chair", photo: "/landing/dental/exam.jpg", alt: "A dentist examining a patient's teeth" },
  { when: "Talking it through", photo: "/landing/dental/explain.jpg", alt: "A dentist talking with a patient after an examination" },
  { when: "On the way out", photo: "/landing/dental/done.jpg", alt: "A patient smiling at the end of a dental visit" },
] as const;

const RELATED = [
  { name: "Outpatient", photo: "/landing/outpatient/consultation.jpg", href: ROUTES.solutionsOutpatient },
  { name: "Billing", photo: "/landing/products/billing-1.jpg", href: ROUTES.solutionsBilling },
  { name: "Claims", photo: "/landing/products/claims-1.jpg", href: ROUTES.solutionsClaims },
] as const;

const HEADING =
  "landing-display text-[clamp(1.6rem,3vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.03em] text-balance";
const BODY = "landing-body text-base leading-[1.65] text-[color:var(--landing-ledger-ink)]";

/** Headline above five photos set along the curve of a smile. */
function SmileHero() {
  return (
    <section className="px-2.5 pt-24">
      <div className="overflow-hidden rounded-2xl bg-[color:var(--landing-teal-tint)] px-4 pb-10 pt-12 text-center sm:pb-14 sm:pt-16">
        <LandingPillLabel className="!bg-white">Dental</LandingPillLabel>
        <h1 className="landing-display mx-auto mt-6 max-w-[16ch] text-[clamp(2.25rem,4.6vw,4rem)] font-medium leading-[1.04] tracking-[-0.04em]">
          Every smile, <em className="font-medium italic !text-[color:var(--landing-teal)]">on one record</em>
        </h1>
        <p className={cn(BODY, "mx-auto mt-5 max-w-[36rem]")}>{content.description}</p>
        <Link
          href={ROUTES.contacts}
          className="landing-focus landing-btn-primary group mt-7 inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 text-[15px] font-semibold"
        >
          Book a demo
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>

        <ul className="mx-auto mb-0 mt-[16vw] flex max-w-6xl list-none items-end justify-center gap-[2vw] p-0 sm:mt-[11vw] xl:mt-32">
          {SMILE.map((item) => (
            <li key={item.photo} className={cn("relative aspect-[3/4] flex-1 overflow-hidden rounded-full shadow-lg", item.tilt)}>
              <Image src={item.photo} alt={item.alt} fill priority className={cn("object-cover", item.focus)} sizes="(min-width: 640px) 20vw, 33vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function StoryStep({ index, onSeen }: { index: number; onSeen: (index: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  const point = content.points[index];
  const stage = STORY[index];

  useEffect(() => {
    if (inView) onSeen(index);
  }, [inView, index, onSeen]);

  return (
    <li ref={ref} className="flex flex-col justify-center lg:min-h-[75vh]">
      <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-2xl lg:hidden">
        <Image src={stage.photo} alt={stage.alt} fill className="object-cover" sizes="100vw" />
      </div>
      <p className="landing-body text-sm font-semibold text-[color:var(--landing-teal)]">{stage.when}</p>
      <h2 className={cn(HEADING, "mt-3 max-w-[18ch]")}>{point.title}</h2>
      <p className={cn(BODY, "mt-4 max-w-[40ch]")}>{point.body}</p>
    </li>
  );
}

/** The photo stays put while the text scrolls past, changing with each step. */
function VisitStory() {
  const [active, setActive] = useState(0);

  return (
    <section className="px-5 py-20 sm:px-8 lg:py-10">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1.15fr_1fr]">
        <div className="hidden lg:block">
          <div className="sticky top-[calc(50vh-16rem)] h-[34rem] overflow-hidden rounded-t-full rounded-b-2xl">
            {STORY.map((stage, i) => (
              <div
                key={stage.when}
                aria-hidden={i !== active}
                className={cn("absolute inset-0 transition-opacity duration-700", i === active ? "opacity-100" : "opacity-0")}
              >
                <Image src={stage.photo} alt={stage.alt} fill className="object-cover" sizes="620px" />
              </div>
            ))}
          </div>
        </div>
        <ol className="m-0 list-none space-y-16 p-0 lg:space-y-0">
          {STORY.map((stage, i) => (
            <StoryStep key={stage.when} index={i} onSeen={setActive} />
          ))}
        </ol>
      </div>
    </section>
  );
}

export function BrandDentalPage() {
  return (
    <div className="bg-white">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: ROUTES.home },
          { name: "Products", path: ROUTES.ourProducts },
          { name: "Dental", path: ROUTES.solutionsDental },
        ])}
      />
      <SmileHero />
      <VisitStory />

      <section className="px-2.5">
        <div className="grid items-center gap-10 rounded-2xl bg-[color:var(--landing-teal)] px-6 py-14 sm:px-14 sm:py-20 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className={cn(HEADING, "max-w-[20ch] !text-white")}>{content.closingTitle}</h2>
            <p className="landing-body mt-5 max-w-[46ch] text-base leading-[1.65] text-white/80">{content.closingBody}</p>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[20rem] overflow-hidden rounded-full">
            <Image src="/landing/products/dental-2.jpg" alt="A dentist explaining treatment with a model of teeth" fill className="object-cover object-right" sizes="320px" />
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
