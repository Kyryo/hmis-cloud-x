import Image from "next/image";

import { LandingPillLabel } from "@/features/brand/components/landing/LandingPillLabel";
import { LANDING_PROMISE } from "@/features/brand/constants/landing-home-content";
import { LANDING_PHOTOS } from "@/features/brand/constants/landing-media";

/** Two overlapping circles, drawn as thin lines with a hatched overlap. */
function VennMark() {
  return (
    <svg viewBox="0 0 172 112" className="h-24 w-auto sm:h-28" fill="none" aria-hidden="true">
      <defs>
        <clipPath id="promise-venn-clip">
          <circle cx="56" cy="56" r="54" />
        </clipPath>
      </defs>
      <circle cx="56" cy="56" r="54" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="116" cy="56" r="54" stroke="currentColor" strokeWidth="1.5" />
      <g clipPath="url(#promise-venn-clip)">
        {Array.from({ length: 12 }, (_, index) => (
          <line
            key={index}
            x1="62"
            x2="110"
            y1={14 + index * 7}
            y2={14 + index * 7}
            stroke="currentColor"
            strokeWidth="1.5"
          />
        ))}
      </g>
    </svg>
  );
}

/** Centred statement with a photo card and a line-art card side by side. */
export function LandingPromise() {
  const [first, second] = LANDING_PROMISE.cards;
  const photo = LANDING_PHOTOS.teamTalking;

  return (
    <section className="bg-white px-[30px] py-20 sm:px-[42px] sm:py-28">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <LandingPillLabel>{LANDING_PROMISE.eyebrow}</LandingPillLabel>
        <h2 className="landing-display mt-6 text-[clamp(1.5rem,2.89vw,2.46rem)] font-normal leading-[1.12] tracking-[-0.03em] text-[color:var(--landing-ink)] text-balance">
          {LANDING_PROMISE.title}
        </h2>
      </div>

      <div className="mx-auto mt-14 grid max-w-4xl gap-2.5 md:grid-cols-2">
        <article className="flex flex-col overflow-hidden rounded-lg bg-[color:var(--landing-teal)] p-2.5">
          <div className="relative aspect-[3/2] overflow-hidden rounded-md md:aspect-[4/3]">
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 420px, 90vw" className="object-cover" />
          </div>
          <div className="px-5 pb-6 pt-14 sm:px-7">
            <h3 className="landing-display max-w-[14ch] text-[1.6rem] font-normal leading-[1.15] tracking-[-0.02em] !text-white">
              {first.title}
            </h3>
            <p className="landing-body mt-3 max-w-[30ch] text-[0.9375rem] leading-relaxed text-white/65">
              {first.description}
            </p>
          </div>
        </article>

        <article className="flex flex-col justify-between rounded-lg bg-[color:var(--landing-warm)] p-6 text-[color:var(--landing-ink)] sm:p-8">
          <VennMark />
          <div className="pt-24">
            <h3 className="landing-display max-w-[14ch] text-[1.6rem] font-normal leading-[1.15] tracking-[-0.02em]">
              {second.title}
            </h3>
            <p className="landing-body mt-3 max-w-[30ch] text-[0.9375rem] leading-relaxed text-[color:var(--landing-ledger-ink)]">
              {second.description}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
