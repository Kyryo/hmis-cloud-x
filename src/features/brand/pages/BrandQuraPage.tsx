import { ArrowRight, ArrowUpRight, Check, Plus, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { ROUTES } from "@/constants/routes";
import { LandingFinalCta } from "@/features/brand/components/landing/LandingFinalCta";
import { buildBreadcrumbSchema } from "@/features/brand/seo/build-brand-schema";
import { JsonLd } from "@/features/brand/seo/json-ld";
import { cn } from "@/lib/utils";

/**
 * Qura's page. What it says follows the Qura features guide in the clinical app
 * (his-cloud-web/docs/product/qura-features-and-demo-guide.md).
 * Photos are from Pexels, free for commercial use. Patients named here are fictional.
 */

const EASE = [0.16, 1, 0.3, 1] as const;
const MUTED = "text-[color:var(--landing-ledger-ink)]";
const MONO = "font-mono text-[11px] font-semibold uppercase tracking-[0.14em]";
const TITLE = "landing-display m-0 font-medium tracking-[-0.045em]";
const PANEL = "rounded-[2rem] bg-[#f2f5f4]";

function Rise({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** A small monospaced label, the way the section is named. */
function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("m-0 inline-flex items-center gap-2 rounded-md bg-[color:var(--landing-teal-tint)] px-2.5 py-1 text-[color:var(--landing-teal)]", MONO, className)}>
      <span aria-hidden="true" className="grid grid-cols-2 gap-[2px]">
        {[0, 1, 2, 3].map((dot) => (
          <span key={dot} className="size-[3px] rounded-[1px] bg-current" />
        ))}
      </span>
      {children}
    </p>
  );
}

/** A field of dots that fades out at the edges. */
function Dots({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute", className)}
      style={{
        backgroundImage: "radial-gradient(var(--landing-teal) 1.2px, transparent 1.3px)",
        backgroundSize: "14px 14px",
        maskImage: "radial-gradient(ellipse 50% 60% at 50% 40%, black 10%, transparent 70%)",
        WebkitMaskImage: "radial-gradient(ellipse 50% 60% at 50% 40%, black 10%, transparent 70%)",
        opacity: 0.35,
      }}
    />
  );
}

/* ------------------------------------------------------------------ hero */

function Hero() {
  return (
    <section className="relative px-5 pt-32 sm:px-8 sm:pt-40">
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
          <Tag>Meet Qura · Inside Sigma</Tag>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          className={cn(TITLE, "mt-6 text-[clamp(2.4rem,5.6vw,4.8rem)] leading-[1.02]")}
        >
          See What Needs You.{" "}
          <span aria-hidden="true" className="mx-1 inline-flex size-[0.9em] translate-y-[0.08em] -rotate-6 items-center justify-center rounded-[0.24em] bg-[color:var(--landing-teal)] align-baseline shadow-[0_10px_24px_-10px_rgba(23,73,74,.8)]">
            <Sparkles className="size-[0.5em] text-white" />
          </span>{" "}
          Then Do It In <span className="!text-[color:var(--landing-teal)]">Plain Words.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
          className={cn("landing-body mx-auto mt-6 max-w-[36rem] text-lg leading-[1.6]", MUTED)}
        >
          Qura briefs OPD doctors, lab scientists and radiographers on the work waiting for them, then sets up each step from what they type.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35, ease: EASE }} className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={ROUTES.contacts} className="landing-focus landing-btn-primary group inline-flex min-h-12 items-center gap-2 rounded-full px-7 text-sm font-semibold">
            Book a demo
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a href="#features" className="landing-focus landing-btn-secondary inline-flex min-h-12 items-center rounded-full px-7 text-sm font-semibold">
            Explore Qura
          </a>
        </motion.div>
        <p className={cn("landing-body m-0 mt-6 text-sm", MUTED)}>Built for OPD, Laboratory and Radiology teams</p>
      </div>

      {/* Two photos either side of what Qura says when it opens. */}
      <div className="relative mx-auto mt-14 max-w-6xl">
        <Dots className="-top-24 left-1/2 h-72 w-[46rem] -translate-x-1/2" />
        <div className="relative grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1fr)]">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.45, ease: EASE }} className="relative hidden h-[24rem] overflow-hidden rounded-[1.75rem] md:block">
            <Image src="/landing/qura/doctor-tablet.jpg" alt="An OPD doctor working on a tablet" fill priority className="object-cover object-[45%_30%]" sizes="30vw" />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.55, ease: EASE }} className={cn(PANEL, "flex flex-col p-6 sm:p-7")}>
            <div className="flex items-center justify-between">
              <p className="landing-display m-0 text-lg font-medium tracking-[-0.02em]">Do this first</p>
              <span className="landing-body inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-[color:var(--landing-teal)]">
                <span className="size-1.5 animate-pulse rounded-full bg-[color:var(--landing-teal)]" />
                Briefing
              </span>
            </div>
            <p className={cn("m-0 mt-5", MONO, MUTED)}>Critical · OPD</p>
            <p className="landing-display m-0 mt-1 text-[2.2rem] font-medium leading-none tracking-[-0.04em]">Chikondi Nkhoma</p>
            <p className={cn("landing-body m-0 mt-2 text-sm", MUTED)}>Emergency triage, chest pain. Waiting 12 min.</p>
            <ul className="m-0 mt-6 list-none space-y-2 p-0">
              {[
                ["High", "Yamikani Zulu", "Urgent triage, results back"],
                ["High", "FBC, Alinafe Mbewe", "Past expected turnaround"],
              ].map(([level, who, why]) => (
                <li key={who} className="landing-body flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-sm">
                  <span className="rounded-full bg-[color:var(--landing-teal)] px-2 py-0.5 text-[11px] font-semibold text-white">{level}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-[color:var(--landing-ink)]">{who}</span>
                    <span className={cn("block text-xs", MUTED)}>{why}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className={cn("landing-body m-0 mt-auto pt-5 text-[11px]", MUTED)}>Example briefing · fictional patients</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.65, ease: EASE }} className="relative h-64 overflow-hidden rounded-[1.75rem] md:h-[24rem]">
            <Image src="/landing/qura/lab-microscope.jpg" alt="A lab scientist at a microscope" fill priority className="object-cover" sizes="(min-width: 768px) 30vw, 100vw" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- ticker */

const SAID = [
  "what needs me now?",
  "release the FBC",
  "haemoglobin 9.2, WBC 11.4",
  "patient arrived, start the scan",
  "what is overdue?",
  "reject the specimen, haemolysed",
  "safety screen: not pregnant, no pacemaker",
  "show only lab",
  "release the report",
  "work on Grace Banda",
] as const;

function Ticker() {
  const reduceMotion = useReducedMotion();
  return (
    <section aria-label="Things clinicians type to Qura" className="py-16 sm:py-20">
      <p className={cn("landing-body m-0 text-center text-sm", MUTED)}>What clinicians type, every day</p>
      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <motion.ul
          className="m-0 flex w-max list-none gap-3 p-0"
          animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          {[...SAID, ...SAID].map((line, i) => (
            <li key={`${line}-${i}`} aria-hidden={i >= SAID.length} className="shrink-0 rounded-full bg-[#f2f5f4] px-5 py-2.5 font-mono text-sm font-semibold text-[color:var(--landing-ink)]">
              <span className="text-[color:var(--landing-teal)]">“</span>
              {line}
              <span className="text-[color:var(--landing-teal)]">”</span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- teams */

const TEAMS = [
  { name: "Outpatient", line: "Waiting patients by urgency, and new results for yours.", photo: "/landing/qura/opd-consult.jpg", href: ROUTES.solutionsOutpatient },
  { name: "Laboratory", line: "Collect, enter, verify, release, and who was told.", photo: "/landing/qura/lab-scientist.jpg", href: ROUTES.solutionsLaboratory },
  { name: "Radiology", line: "Studies to do, reports past target, dictated drafts.", photo: "/landing/qura/xray-film.jpg", href: ROUTES.solutionsRadiology },
  { name: "Your clinic's rules", line: "The rules set every level. Qura only explains them.", photo: "/landing/qura/two-doctors.jpg", href: ROUTES.contacts },
] as const;

function Teams() {
  return (
    <section id="features" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 sm:px-8 sm:pb-28">
      <Rise className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Tag>One assistant. Three teams.</Tag>
          <h2 className={cn(TITLE, "mt-5 max-w-[16ch] text-[clamp(2rem,4vw,3.3rem)] leading-[1.05]")}>Everything Waiting, In The Right Order.</h2>
          <p className={cn("landing-body m-0 mt-4 max-w-[32rem] text-base leading-[1.6]", MUTED)}>
            Qura works inside the screens your teams already use, with the same permissions, and nothing more.
          </p>
        </div>
        <Link href={ROUTES.contacts} className="landing-focus landing-btn-primary inline-flex min-h-11 w-fit shrink-0 items-center rounded-full px-6 text-sm font-semibold">
          Book a demo
        </Link>
      </Rise>
      <ul className="m-0 mt-10 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {TEAMS.map((team, i) => (
          <li key={team.name}>
            <Rise delay={i * 0.08}>
              <Link href={team.href} className="landing-focus group relative block h-[22rem] overflow-hidden rounded-[1.5rem]">
                <Image src={team.photo} alt="" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 25vw, 50vw" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <span className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-white/90 text-[color:var(--landing-teal)] backdrop-blur transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-5">
                  <span className="landing-display block text-xl font-medium tracking-[-0.03em] !text-white">{team.name}</span>
                  <span className="landing-body mt-1 block text-sm leading-snug text-white/80">{team.line}</span>
                </span>
              </Link>
            </Rise>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------- numbered */

type Step = { kind: string; text: string; done?: boolean };

/** A run of steps joined by a line, filling in one after another. */
function Flow({ title, chip, steps }: { title: string; chip: string; steps: Step[] }) {
  return (
    <div className="relative w-full max-w-[24rem] rounded-[1.5rem] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,.04),0_24px_48px_-28px_rgba(23,73,74,.35)]">
      <div className="flex items-center justify-between gap-3">
        <p className="landing-display m-0 text-base font-medium tracking-[-0.02em]">{title}</p>
        <span className="landing-body rounded-full bg-[color:var(--landing-teal-tint)] px-2.5 py-0.5 text-xs font-semibold text-[color:var(--landing-teal)]">{chip}</span>
      </div>
      <ol className="relative m-0 mt-5 list-none space-y-5 p-0">
        <span aria-hidden="true" className="absolute bottom-3 left-[7px] top-3 w-[2px] bg-[color:var(--landing-teal-tint)]" />
        {steps.map((step, i) => (
          <motion.li
            key={step.kind}
            initial={{ opacity: 0.25 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 1 }}
            transition={{ duration: 0.4, delay: 0.3 + i * 0.35 }}
            className="relative flex gap-4"
          >
            <span
              aria-hidden="true"
              className={cn(
                "relative z-10 mt-1 flex size-4 shrink-0 items-center justify-center rounded-full",
                step.done ? "bg-[color:var(--landing-teal)] text-white" : "border-2 border-[color:var(--landing-teal)] bg-white",
              )}
            >
              {step.done ? <Check className="size-2.5" strokeWidth={4} /> : null}
            </span>
            <span>
              <span className={cn("block text-[color:var(--landing-teal)]", MONO)}>{step.kind}</span>
              <span className="landing-body mt-0.5 block text-sm font-medium text-[color:var(--landing-ink)]">{step.text}</span>
            </span>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

const FEATURES = [
  {
    tag: "01 · The briefing",
    title: "Know What Needs You, Before You Ask.",
    text: "Open Qura and it sums up your work, grouped, with one thing to do first. Each item says why it is listed, what to do next and how long it has waited.",
    points: ["Levels set by the clinic's rules, never the AI", "“Do this first” is always one of the most urgent", "A critical item can never be lowered or hidden"],
    flow: {
      title: "Laboratory briefing",
      chip: "Rules",
      steps: [
        { kind: "Critical", text: "Hb 5.9 released, no clinician recorded as told" },
        { kind: "High", text: "STAT FBC past expected turnaround" },
        { kind: "Normal", text: "Malaria RDT ready to verify" },
        { kind: "Do this first", text: "Record who was told about the Hb", done: true },
      ],
    },
    photo: "/landing/qura/doctor-laptop.jpg",
  },
  {
    tag: "02 · Work by typing",
    title: "Say It Once. Qura Sets Up The Step.",
    text: "Type what you would tell a colleague. Qura turns it into a step on the record and waits for you. Values are copied exactly as typed, never calculated or guessed.",
    points: ["Lab: collect, enter, verify, release, reject", "Radiology: move a study on, dictate a draft", "If it cannot tell which test a value is for, it asks"],
    flow: {
      title: "FBC · Yamikani Zulu",
      chip: "Needs yes",
      steps: [
        { kind: "You type", text: "“Hb 10.1, WBC 14.2, platelets 98”" },
        { kind: "Qura proposes", text: "Fill exactly these three values" },
        { kind: "You confirm", text: "“yes”" },
        { kind: "Saved", text: "Results entered on the order", done: true },
      ],
    },
    photo: "/landing/qura/lab-scientist.jpg",
  },
  {
    tag: "03 · Privacy",
    title: "Names Stay On Your Screen.",
    text: "The AI never sees a name or an ID number. It works with stand-ins, and a message only reaches it when every word is one Qura knows.",
    points: ["Stand-ins like T3 and person A", "A misspelt name stays on the server", "Answers vanish when a role is removed"],
    flow: {
      title: "What the AI is given",
      chip: "Gate",
      steps: [
        { kind: "You type", text: "“work on Alinafe Mbewe”" },
        { kind: "Message gate", text: "Known words only, name taken out" },
        { kind: "AI sees", text: "T3" },
        { kind: "Your screen", text: "Alinafe Mbewe, put back after", done: true },
      ],
    },
    photo: "/landing/qura/typing.jpg",
  },
] as const;

function Numbered() {
  return (
    <section className="mx-auto max-w-6xl space-y-20 px-5 py-12 sm:space-y-28 sm:px-8 sm:py-20">
      {FEATURES.map((feature, i) => (
        <div key={feature.tag} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Rise className={cn(i % 2 === 1 && "lg:order-2")}>
            <p className={cn("m-0 text-[color:var(--landing-teal)]", MONO)}>{feature.tag}</p>
            <h2 className={cn(TITLE, "mt-4 max-w-[18ch] text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.06]")}>{feature.title}</h2>
            <p className={cn("landing-body m-0 mt-4 max-w-[30rem] text-base leading-[1.65]", MUTED)}>{feature.text}</p>
            <ul className="m-0 mt-6 list-none space-y-3 p-0">
              {feature.points.map((point) => (
                <li key={point} className="landing-body flex items-center gap-3 text-[0.95rem] text-[color:var(--landing-ink)]">
                  <span aria-hidden="true" className="flex size-5 shrink-0 items-center justify-center rounded-md bg-[color:var(--landing-teal-tint)] text-[color:var(--landing-teal)]">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </Rise>
          <Rise delay={0.1} className={cn(PANEL, "relative overflow-hidden")}>
            <div className="relative h-[28rem] sm:h-[32rem]">
              <Image src={feature.photo} alt="" fill className="object-cover opacity-90" sizes="(min-width: 1024px) 45vw, 100vw" />
              <div aria-hidden="true" className="absolute inset-0 bg-[#f2f5f4]/55 backdrop-blur-[2px]" />
              <div className="absolute inset-0 flex items-center justify-center p-5">
                <Flow title={feature.flow.title} chip={feature.flow.chip} steps={[...feature.flow.steps]} />
              </div>
            </div>
          </Rise>
        </div>
      ))}
      <p className={cn("landing-body m-0 text-center text-xs", MUTED)}>Examples use fictional patients.</p>
    </section>
  );
}

/* ---------------------------------------------------------------- facts */

const FACTS = [
  { big: "3", small: "areas", text: "OPD, Laboratory and Radiology" },
  { big: "0", small: "new permissions", text: "The same access and audit as the normal screens" },
  { big: "1", small: "word to commit", text: "Nothing changes until you type yes" },
  { big: "24", small: "hours", text: "New results for the patients you worked on" },
] as const;

function Facts() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <Rise className="max-w-4xl">
        <h2 className={cn(TITLE, "text-[clamp(2rem,4.6vw,3.9rem)] leading-[1.05]")}>
          — Qura points at what is urgent. <span className="!text-[color:var(--landing-teal)]">The clinical decision stays with your team.</span>
        </h2>
      </Rise>
      <dl className="m-0 mt-14 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
        {FACTS.map((fact, i) => (
          <Rise key={fact.small} delay={i * 0.08}>
            <dt className="flex items-baseline gap-2">
              <span className="landing-display text-[3.4rem] font-medium leading-none tracking-[-0.05em] !text-[color:var(--landing-teal)]">{fact.big}</span>
              <span className="landing-body text-sm font-semibold text-[color:var(--landing-ink)]">{fact.small}</span>
            </dt>
            <dd className={cn("landing-body m-0 mt-2 text-sm leading-[1.55]", MUTED)}>{fact.text}</dd>
          </Rise>
        ))}
      </dl>
    </section>
  );
}

/* ------------------------------------------------------------------ faq */

const FAQ = [
  ["Does Qura diagnose or suggest treatment?", "No. It does not diagnose, prescribe or suggest treatment, and it never decides whether a result or report is normal, abnormal or critical."],
  ["Does the AI see patient names?", "No. It sees stand-ins like T3 or person A. Names and ID numbers are put back only on the clinician's screen, after the AI has answered."],
  ["Can it release a result or sign a report by itself?", "No. Every step that changes a record is shown first and carried out only when the clinician types yes. A sentence that starts with yes is not a yes."],
  ["Who decides what is critical?", "The clinic's rules. Your clinical, laboratory and radiology leads review which events count as Critical, High and Normal."],
  ["Which areas does it cover?", "OPD, Laboratory and Radiology. Inpatients and Theatre are not covered yet. Qura works from typed text, not voice."],
] as const;

function Faq() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-28">
      <Rise className="text-center">
        <Tag>Questions</Tag>
        <h2 className={cn(TITLE, "mt-5 text-[clamp(2rem,4vw,3.2rem)] leading-[1.05]")}>What Teams Ask First.</h2>
      </Rise>
      <Rise delay={0.1} className="mt-10 flex flex-col gap-2.5">
        {FAQ.map(([question, answer], i) => (
          <details key={question} className="group rounded-[1.25rem] bg-[#f2f5f4] px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
            <summary className="landing-focus flex cursor-pointer list-none items-center gap-4">
              <span className={cn("text-[color:var(--landing-teal)]", MONO)}>{String(i + 1).padStart(2, "0")}</span>
              <span className="landing-display flex-1 text-[1.05rem] font-medium tracking-[-0.02em]">{question}</span>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-[color:var(--landing-teal)] transition-transform duration-300 group-open:rotate-45">
                <Plus aria-hidden="true" className="size-4" />
              </span>
            </summary>
            <p className={cn("landing-body m-0 mt-3 pl-9 text-[0.95rem] leading-[1.65]", MUTED)}>{answer}</p>
          </details>
        ))}
      </Rise>
    </section>
  );
}

export function BrandQuraPage() {
  return (
    <div className="overflow-x-clip bg-white">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: ROUTES.home },
          { name: "Products", path: ROUTES.ourProducts },
          { name: "Qura assistant", path: ROUTES.productsQura },
        ])}
      />
      <Hero />
      <Ticker />
      <Teams />
      <Numbered />
      <Facts />
      <Faq />
      <LandingFinalCta />
    </div>
  );
}
