"use client";

import { LayoutGroup, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { ROUTES } from "@/constants/routes";
import { LandingFinalCta } from "@/features/brand/components/landing/LandingFinalCta";
import { LandingQura } from "@/features/brand/components/landing/LandingQura";
import { PRODUCT_INDEX, PRODUCTS, type Product, type ProductDemo } from "@/features/brand/content/products";
import { buildBreadcrumbSchema } from "@/features/brand/seo/build-brand-schema";
import { JsonLd } from "@/features/brand/seo/json-ld";
import { cn } from "@/lib/utils";

const BEAT_MS = 1500;
const H2 = "landing-display text-[clamp(1.75rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-balance";
const BODY = "landing-body text-base leading-[1.7] text-[color:var(--landing-ledger-ink)]";
const TEAL = "!text-[color:var(--landing-teal)]";

/** A counter that ticks while the element is on screen. */
function useBeat() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const timer = window.setInterval(() => setBeat((b) => b + 1), BEAT_MS);
    return () => window.clearInterval(timer);
  }, [inView, reduced]);

  return { ref, beat, reduced };
}

function Board({ demo }: { demo: Extract<ProductDemo, { kind: "board" }> }) {
  const { ref, beat } = useBeat();
  const columns = demo.columns.length;
  // One ticket moves on each beat. Starting positions are spread across the columns.
  const stages = demo.tickets.map((_, i) => {
    const moves = Math.floor((beat + demo.tickets.length - 1 - i) / demo.tickets.length);
    return (i + moves) % columns;
  });

  return (
    <div ref={ref} className="rounded-[2rem] bg-[color:var(--landing-teal-tint)] p-3 sm:p-5">
      <p className="landing-body px-2 pb-4 pt-1 text-sm text-[color:var(--landing-ledger-ink)]">
        {demo.label} (example)
      </p>
      <LayoutGroup>
        <div
          className={cn(
            "grid grid-cols-2 gap-2 sm:gap-3",
            columns === 4 ? "md:grid-cols-4" : "md:grid-cols-3",
          )}
        >
          {demo.columns.map((name, column) => (
            <div key={name} className="min-h-[12rem] rounded-2xl bg-white/60 p-2 sm:min-h-[19rem] sm:p-3">
              <p className="landing-body px-1 text-sm font-semibold text-[color:var(--landing-ink)]">{name}</p>
              <ul className="m-0 mt-3 list-none space-y-2 p-0">
                {demo.tickets.map(([id, note], i) =>
                  stages[i] === column ? (
                    <motion.li
                      key={`${id}-${note}`}
                      layoutId={`${id}-${note}`}
                      transition={{ type: "spring", stiffness: 220, damping: 28 }}
                      className={cn(
                        "landing-body rounded-xl px-3 py-2.5 shadow-sm",
                        column === columns - 1
                          ? "bg-[color:var(--landing-teal)] text-white"
                          : "bg-white text-[color:var(--landing-ink)]",
                      )}
                    >
                      <span className="block text-sm font-semibold">{id}</span>
                      <span className="block truncate text-xs opacity-70">{note}</span>
                    </motion.li>
                  ) : null,
                )}
              </ul>
            </div>
          ))}
        </div>
      </LayoutGroup>
    </div>
  );
}

function Feed({ demo }: { demo: Extract<ProductDemo, { kind: "feed" }> }) {
  const { ref, beat, reduced } = useBeat();
  // Tick through the rows, rest on the full list for two beats, then start again.
  const done = reduced ? demo.rows.length : Math.min((beat % (demo.rows.length + 2)) + 1, demo.rows.length);

  return (
    <div ref={ref} className="mx-auto max-w-2xl rounded-[2rem] bg-[color:var(--landing-teal-tint)] p-3 sm:p-5">
      <p className="landing-body px-2 pb-4 pt-1 text-sm text-[color:var(--landing-ledger-ink)]">
        {demo.label} (example)
      </p>
      <ol className="m-0 list-none space-y-2 p-0">
        {demo.rows.map(([what, detail], i) => {
          const shown = i < done;
          return (
            <li
              key={what}
              className={cn(
                "landing-body flex items-center gap-4 rounded-2xl bg-white px-4 py-3.5 transition-all duration-500",
                shown ? "opacity-100" : "translate-y-1 opacity-35",
                i === done - 1 && "scale-[1.03] shadow-lg",
              )}
            >
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full transition-colors duration-500",
                  shown ? "bg-[color:var(--landing-teal)] text-white" : "bg-[color:var(--landing-teal-tint)] text-transparent",
                )}
              >
                <Check aria-hidden="true" className="size-4" />
              </span>
              <span className="min-w-0 flex-1 text-[0.9375rem] font-semibold text-[color:var(--landing-ink)]">{what}</span>
              <span className="text-right text-sm tabular-nums text-[color:var(--landing-ledger-ink)]">{detail}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Hero({ product }: { product: Product }) {
  const photo = `/landing/products/${product.slug}-1.jpg`;
  const wide = product.hero === "wide";

  const text = (
    <div className={cn(wide && "mx-auto flex max-w-3xl flex-col items-center text-center")}>
      <p className="landing-body text-sm font-semibold text-[color:var(--landing-teal)]">{product.name}</p>
      <h1 className="landing-display mt-4 text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-balance">
        {product.title[0]} <em className={TEAL}>{product.title[1]}</em>
      </h1>
      <p className={cn(BODY, "mt-6 max-w-[34rem] sm:text-lg")}>{product.description}</p>
      <Link
        href={ROUTES.contacts}
        className="landing-focus landing-btn-primary mt-8 inline-flex min-h-12 items-center gap-3 self-start rounded-full px-7 py-3 text-[15px] font-semibold data-[wide=true]:self-center"
        data-wide={wide}
      >
        Book a demo
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </div>
  );

  const image = (
    <div
      className={cn(
        "relative overflow-hidden",
        wide && "mt-12 aspect-[4/3] rounded-[2rem] sm:aspect-[21/9]",
        product.hero === "split" && "aspect-[4/5] rounded-[2rem] rounded-tl-[8rem]",
        product.hero === "flip" && "aspect-[4/5] rounded-t-full rounded-b-[2rem] lg:order-first",
      )}
    >
      <Image src={photo} alt={product.alts[0]} fill priority className="object-cover" sizes={wide ? "100vw" : "(min-width: 1024px) 50vw, 100vw"} />
    </div>
  );

  return (
    <section className="mx-auto max-w-6xl px-5 pt-32 sm:px-8 sm:pt-40">
      {wide ? (
        <>
          {text}
          {image}
        </>
      ) : (
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col">{text}</div>
          {image}
        </div>
      )}
    </section>
  );
}

function Points({ product }: { product: Product }) {
  const four = product.points.length === 4;
  // Wide heroes get tinted cards; the others get large numbered statements.
  if (product.hero === "wide") {
    return (
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <ul className={cn("mx-auto grid max-w-6xl list-none gap-3 p-0", four ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3")}>
          {product.points.map((point, i) => (
            <li key={point.title} className="flex flex-col rounded-[1.5rem] bg-[color:var(--landing-warm)] p-7">
              <span className="landing-display text-5xl font-semibold tracking-[-0.05em] !text-[color:var(--landing-teal)]">{i + 1}</span>
              <h3 className="landing-display mt-10 text-[1.35rem] font-semibold leading-[1.2] tracking-[-0.02em]">{point.title}</h3>
              <p className={cn(BODY, "mt-3 text-[0.9375rem]")}>{point.body}</p>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <ul className="mx-auto max-w-5xl list-none space-y-14 p-0 sm:space-y-20">
        {product.points.map((point, i) => (
          <li key={point.title} className={cn("grid gap-4 md:grid-cols-2 md:items-center md:gap-12", i % 2 === 1 && "md:[&>h3]:order-last")}>
            <h3 className="landing-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.04em] !text-[color:var(--landing-teal)] text-balance">
              {point.title}
            </h3>
            <p className={cn(BODY, "sm:text-lg")}>{point.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function BrandProductPage({ slug }: { slug: string }) {
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return null;

  const all = PRODUCT_INDEX.flatMap((group) => [...group.items]);
  const related = product.related.flatMap((s) => all.filter((item) => item.slug === s));
  const { demo } = product;

  return (
    <div className="bg-white">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: ROUTES.home },
          { name: "Products", path: ROUTES.ourProducts },
          { name: product.name, path: `${ROUTES.ourProducts}/${product.slug}` },
        ])}
      />
      <Hero product={product} />

      {demo.kind === "qura" ? (
        <LandingQura />
      ) : (
        <section className="px-5 pt-20 sm:px-8 sm:pt-28">
          <div className="mx-auto max-w-6xl">
            <h2 className={cn(H2, "mb-10 text-center")}>{product.demoTitle}</h2>
            {demo.kind === "board" ? <Board demo={demo} /> : <Feed demo={demo} />}
          </div>
        </section>
      )}

      <Points product={product} />

      <section className="px-2.5">
        <div className="grid overflow-hidden rounded-[2rem] bg-[color:var(--landing-teal)] lg:grid-cols-2">
          <div className="relative min-h-[20rem] lg:min-h-[32rem]">
            <Image
              src={`/landing/products/${product.slug}-2.jpg`}
              alt={product.alts[1]}
              fill
              className="object-cover object-[center_30%]"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-14 sm:px-14">
            <h2 className={cn(H2, "!text-white")}>{product.closingTitle}</h2>
            <p className="landing-body mt-5 max-w-[44ch] text-base leading-[1.7] text-white/80">{product.closingBody}</p>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="landing-display text-2xl font-semibold tracking-[-0.03em]">Works with</h2>
          <ul className="m-0 mt-8 grid list-none gap-5 p-0 sm:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={item.href} className="landing-focus group block">
                  <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                    <Image src={item.photo} alt="" fill className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" sizes="(min-width: 640px) 33vw, 100vw" />
                  </div>
                  <span className="landing-body mt-4 flex items-center justify-between text-lg font-semibold text-[color:var(--landing-ink)]">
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
