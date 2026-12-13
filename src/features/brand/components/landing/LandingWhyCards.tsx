import { Cloud, LayoutGrid } from "lucide-react";
import Image from "next/image";

import { LANDING_WHY } from "@/features/brand/constants/landing-home-content";
import { LANDING_PHOTOS } from "@/features/brand/constants/landing-media";

const ICONS = [Cloud, LayoutGrid] as const;

/** Eyebrow and heading above a photo, a light card and a dark card. */
export function LandingWhyCards() {
  const cards = LANDING_WHY.items.slice(0, 2);

  return (
    <section className="bg-white px-2.5 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <p className="landing-body text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--landing-ink)]">
          Why Sigma
        </p>
        <h2 className="landing-display mt-6 text-[clamp(1.56rem,3.07vw,2.44rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
          Running a facility should not{" "}
          <em className="font-medium italic">need an IT department</em>
        </h2>
      </div>

      <div className="mt-16 grid gap-3 lg:grid-cols-3">
        <div className="relative min-h-[24rem] overflow-hidden rounded-xl lg:min-h-[43rem]">
          <Image
            src={LANDING_PHOTOS.teamTalking.src}
            alt={LANDING_PHOTOS.teamTalking.alt}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover object-[50%_50%]"
          />
        </div>

        {cards.map((card, index) => {
          const Icon = ICONS[index];
          const dark = index === 1;

          return (
            <article
              key={card.title}
              className={
                dark
                  ? "flex min-h-[26rem] flex-col justify-between rounded-xl bg-[color:var(--landing-teal)] p-7 text-white sm:p-10 lg:min-h-[43rem]"
                  : "flex min-h-[26rem] flex-col justify-between rounded-xl bg-[color:var(--landing-warm)] p-7 text-[color:var(--landing-ink)] sm:p-10 lg:min-h-[43rem]"
              }
            >
              <p className="landing-body text-[clamp(1.07rem,1.33vw,1.15rem)] leading-[1.25] tracking-[-0.01em]">
                {card.description}
              </p>
              <div className="flex items-end justify-between gap-4">
                <p className="landing-body text-lg">{card.title}</p>
                <span
                  className={
                    dark
                      ? "flex size-14 shrink-0 items-center justify-center rounded-md bg-white/10"
                      : "flex size-14 shrink-0 items-center justify-center rounded-md bg-[color:var(--landing-teal-tint)] text-[color:var(--landing-teal)]"
                  }
                >
                  <Icon className="size-6" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
