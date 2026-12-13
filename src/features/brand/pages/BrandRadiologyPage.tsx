"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { ROUTES } from "@/constants/routes";
import { LandingFinalCta } from "@/features/brand/components/landing/LandingFinalCta";
import { LandingPillLabel } from "@/features/brand/components/landing/LandingPillLabel";
import { SOLUTION_RADIOLOGY as content } from "@/features/brand/content/solution-pillars";
import { buildBreadcrumbSchema } from "@/features/brand/seo/build-brand-schema";
import { JsonLd } from "@/features/brand/seo/json-ld";
import { cn } from "@/lib/utils";

/** Photos are from Pexels, free for commercial use. */

/** One request, from the clinician's order to the report. */
const STAGES = [
  { title: "Requested", body: "The clinician asks for imaging during the visit.", photo: "/landing/radiology/radiologist.jpg", alt: "A radiologist sitting among hanging scan films", place: "lg:col-span-5", focus: "object-center" },
  { title: "Scheduled", body: "The slot is booked and the patient knows when to come.", photo: "/landing/radiology/ct-room.jpg", alt: "A radiographer beside a patient lying in a CT scanner", place: "lg:col-span-7", focus: "object-[center_35%]" },
  { title: "Imaging", body: "The study is taken and kept with the request.", photo: "/landing/radiology/mri-room.jpg", alt: "A radiographer preparing a patient for an MRI scan", place: "lg:col-span-7", focus: "object-[center_30%]" },
  { title: "Reported", body: "The report returns to the clinician who asked.", photo: "/landing/radiology/xray-hand.jpg", alt: "A hand x-ray held up to the light", place: "lg:col-span-5", focus: "object-center" },
] as const;

const RELATED = [
  { name: "Laboratory", photo: "/landing/products/laboratory-1.jpg", href: ROUTES.solutionsLaboratory },
  { name: "Inpatient", photo: "/landing/products/inpatient-1.jpg", href: ROUTES.solutionsInpatient },
  { name: "Outpatient", photo: "/landing/outpatient/consultation.jpg", href: ROUTES.solutionsOutpatient },
] as const;

const BODY = "landing-body text-base leading-[1.65] text-[color:var(--landing-ledger-ink)]";

/**
 * An x-ray lens. The photo is a normal photo of a scanner room; a circle that
 * follows the pointer shows the same photo as a negative, like looking at a film.
 * With no pointer, the lens drifts by itself.
 */
function XrayLens() {
  const frame = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let t = 0;
    let cx = 0.5;
    let cy = 0.45;

    const tick = () => {
      const box = el.getBoundingClientRect();
      const radius = Math.max(80, Math.min(150, Math.min(box.width, box.height) * 0.24));
      let tx: number;
      let ty: number;
      if (pointer.current) {
        tx = pointer.current.x / box.width;
        ty = pointer.current.y / box.height;
      } else {
        if (!still) t += 0.007;
        tx = 0.5 + 0.28 * Math.sin(t * 1.1);
        ty = 0.45 + 0.2 * Math.sin(t * 0.8 + 1);
      }
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      const x = cx * box.width;
      const y = cy * box.height;
      if (layer.current) layer.current.style.clipPath = `circle(${radius}px at ${x}px ${y}px)`;
      if (ring.current) {
        ring.current.style.width = ring.current.style.height = `${radius * 2}px`;
        ring.current.style.transform = `translate(${x - radius}px, ${y - radius}px)`;
      }
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      ref={frame}
      className="relative min-h-[24rem] flex-1 touch-pan-y overflow-hidden rounded-2xl bg-black lg:min-h-0"
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        pointer.current = { x: e.clientX - box.left, y: e.clientY - box.top };
      }}
      onPointerLeave={() => {
        pointer.current = null;
      }}
    >
      <Image
        src="/landing/radiology/ct-room.jpg"
        alt="A radiographer beside a patient lying in a CT scanner"
        fill
        priority
        className="object-cover object-[60%_center]"
        sizes="(min-width: 1024px) 55vw, 100vw"
      />
      {/* The same photo as a negative, only visible inside the lens. */}
      <div ref={layer} aria-hidden="true" className="absolute inset-0" style={{ clipPath: "circle(0px at 50% 50%)" }}>
        <Image
          src="/landing/radiology/ct-room.jpg"
          alt=""
          fill
          priority
          className="object-cover object-[60%_center] [filter:invert(1)_grayscale(1)_contrast(1.35)_brightness(1.05)]"
          sizes="(min-width: 1024px) 55vw, 100vw"
        />
        <div className="absolute inset-0 bg-[#2a8c96]/45 mix-blend-multiply" />
      </div>
      <div
        ref={ring}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 rounded-full border-2 border-white/80 shadow-[0_0_40px_rgba(255,255,255,0.35)]"
      />
      <span className="landing-body pointer-events-none absolute bottom-4 left-4 rounded-full bg-black/55 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur sm:text-sm">
        Move over the photo
      </span>
    </div>
  );
}

function RadiologyHero() {
  return (
    <section className="px-2.5 pb-4 pt-24">
      <div className="flex flex-col gap-2.5 rounded-2xl bg-[#0f1d1f] p-2.5 lg:h-[calc(100dvh-7rem)] lg:min-h-[36rem] lg:flex-row">
        <div className="flex flex-col justify-center px-4 py-10 sm:px-8 lg:w-[42%] lg:shrink-0 lg:px-12">
          <LandingPillLabel tone="dark" className="w-fit">Radiology</LandingPillLabel>
          <h1 className="landing-display mt-5 text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.04em] !text-white">
            The radiology system that brings <em className="font-medium italic text-white/60">every scan back to the visit</em>
          </h1>
          <p className="landing-body mt-5 max-w-[30rem] text-base leading-[1.65] text-white/75">
            One system for imaging requests, scheduling, studies, and reports, tied to the patient visit.
          </p>
          <Link
            href={ROUTES.contacts}
            className="landing-focus landing-btn-light group mt-7 inline-flex min-h-11 w-fit items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
          >
            Book a demo
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <XrayLens />
      </div>
    </section>
  );
}

export function BrandRadiologyPage() {
  return (
    <div className="bg-white">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: ROUTES.home },
          { name: "Products", path: ROUTES.ourProducts },
          { name: "Radiology", path: ROUTES.solutionsRadiology },
        ])}
      />
      <RadiologyHero />

      {/* Four big photos. Hover a photo and it turns into a film. */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="landing-display max-w-[18ch] text-[clamp(1.74rem,3.4vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.035em]">
            One request, <em className="font-medium italic !text-[color:var(--landing-teal)]">from order to report</em>
          </h2>
          <ol className="m-0 mt-12 grid list-none gap-4 p-0 lg:grid-cols-12">
            {STAGES.map((stage, i) => (
              <li key={stage.title} className={cn("group relative h-[22rem] overflow-hidden rounded-3xl bg-black lg:h-[28rem]", stage.place)}>
                <Image
                  src={stage.photo}
                  alt={stage.alt}
                  fill
                  className={cn(
                    "object-cover transition-[filter,transform] duration-700 group-hover:scale-[1.03] group-hover:[filter:invert(1)_grayscale(1)_contrast(1.25)]",
                    stage.focus,
                  )}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <span className="landing-body text-xs font-semibold uppercase tracking-[0.08em] text-white/70">Step 0{i + 1}</span>
                  <h3 className="landing-display mt-1 text-[clamp(1.5rem,2.2vw,2rem)] font-medium leading-[1.1] tracking-[-0.03em] !text-white">{stage.title}</h3>
                  <p className="landing-body mt-2 max-w-[24rem] text-[0.9375rem] leading-[1.6] text-white/80">{stage.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What the imaging team keeps on the visit, beside two overlapping photos. */}
      <section className="px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[28rem] lg:mx-0">
            <div className="absolute inset-y-0 left-0 w-[72%] overflow-hidden rounded-3xl">
              <Image src="/landing/radiology/mri-tech.jpg" alt="A radiographer positioning a patient for an MRI scan" fill className="object-cover object-[40%_center]" sizes="(min-width: 1024px) 24rem, 60vw" />
            </div>
            <div className="absolute bottom-0 right-0 h-[56%] w-[54%] overflow-hidden rounded-3xl border-[6px] border-white">
              <Image src="/landing/radiology/ultrasound-screen.jpg" alt="An ultrasound screen beside the machine controls" fill className="object-cover" sizes="(min-width: 1024px) 14rem, 36vw" />
            </div>
          </div>
          <div>
            <LandingPillLabel>On the visit</LandingPillLabel>
            <ul className="m-0 mt-6 flex list-none flex-col gap-8 p-0">
              {content.points.map((point) => (
                <li key={point.title}>
                  <h3 className="landing-display text-[clamp(1.35rem,2vw,1.75rem)] font-medium leading-[1.15] tracking-[-0.03em]">{point.title}</h3>
                  <p className={cn(BODY, "mt-2")}>{point.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Closing line, centred over a black-and-white scanner room. */}
      <section className="px-2.5 pb-24 sm:pb-32">
        <div className="relative isolate flex min-h-[26rem] items-center justify-center overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 lg:min-h-[30rem]">
          <Image src="/landing/radiology/mri-bw.jpg" alt="" fill className="-z-20 object-cover" sizes="100vw" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#0f1d1f]/70" />
          <div className="max-w-2xl">
            <h2 className="landing-display text-[clamp(1.74rem,3.4vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.035em] !text-white">
              {content.closingTitle}
            </h2>
            <p className="landing-body mt-4 text-base leading-[1.65] text-white/80">{content.closingBody}</p>
            <Link
              href={ROUTES.contacts}
              className="landing-focus landing-btn-light group mt-6 inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
            >
              Book a demo
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 sm:pb-32">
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
