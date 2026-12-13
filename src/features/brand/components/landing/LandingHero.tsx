"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { ROUTES } from "@/constants/routes";
import { LANDING_HERO_VIDEO } from "@/features/brand/constants/landing-media";

const container: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

/** Inset hero with a looping background video, dark wash and serif headline. */
export function LandingHero() {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (reduceMotion) return;
    // React does not always apply `muted` before autoplay; start playback
    // explicitly. A rejected play() just leaves the poster frame showing.
    void videoRef.current?.play().catch(() => undefined);
  }, [reduceMotion]);

  return (
    <section className="p-2.5">
      <div className="relative flex min-h-[calc(100dvh-1.25rem)] items-end overflow-hidden rounded-lg bg-[color:var(--landing-ink)]">
        <video
          ref={videoRef}
          className="absolute inset-0 size-full object-cover"
          poster={LANDING_HERO_VIDEO.poster}
          autoPlay={!reduceMotion}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src={LANDING_HERO_VIDEO.src} type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(31_42_36/0.5)_0%,rgb(31_42_36/0.15)_30%,rgb(31_42_36/0.85)_100%)]"
        />

        <motion.div
          className="relative z-10 w-full px-5 pb-8 pt-32 sm:px-8 sm:pb-12"
          variants={container}
          initial={reduceMotion ? "visible" : "hidden"}
          animate="visible"
        >
          <motion.p
            variants={item}
            className="landing-body inline-flex items-center gap-3 rounded-lg bg-white/15 py-2 pl-2 pr-4 text-[15px] text-white backdrop-blur-md"
          >
            <span className="flex size-9 items-center justify-center rounded-md bg-white/25">
              <Star className="size-4 fill-current" aria-hidden="true" />
            </span>
            Trusted by 41+ facilities across 3 countries
          </motion.p>

          <motion.h1
            variants={item}
            className="landing-display mt-6 max-w-[14ch] text-[clamp(1.74rem,4.18vw,3.48rem)] font-medium leading-[1] tracking-[-0.035em] !text-white"
          >
            Run the clinic day in{" "}
            <em className="font-medium italic">one system</em>
          </motion.h1>

          <motion.div variants={item} className="mt-8">
            <Link
              href={ROUTES.contacts}
              className="landing-focus landing-btn-primary group inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 py-3 text-[15px] font-semibold"
            >
              Book a demo
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
