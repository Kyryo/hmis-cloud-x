import { ROUTES } from "@/constants/routes";

export const LANDING_SOCIAL_PROOF = {
  headline: "Clinics and mediclinics powered by Sigma.",
} as const;

export const LANDING_PROBLEM = {
  title: "Care happens.\nThe record of it often does not.",
  description:
    "When registration, clinical notes, pharmacy, billing, and insurance live in separate places, teams rebuild the same story by hand. Patients wait. Stock surprises appear. Money earned after a visit becomes hard to collect.",
  items: [
    {
      title: "Handoffs break mid-day",
      description:
        "Referrals, orders, and results sit outside the visit record, so the next person starts from incomplete information.",
    },
    {
      title: "Stock surprises show up late",
      description:
        "Pharmacy and branch inventory live in another book, so empty shelves appear after the patient is already waiting.",
    },
    {
      title: "Claims and payments drift",
      description:
        "Bills leave the visit, claims bounce for missing rules, and remittances arrive with no clear source.",
    },
    {
      title: "Managers fly blind",
      description:
        "No single view of queues, stock, outstanding balances, or what still needs attention today.",
    },
  ],
  closing:
    "Every broken handoff, stock gap, and unmatched payment is work your team already did, without a clear finish.",
} as const;

export const LANDING_SOLUTION = {
  title: "One system from the front desk to the finish.",
  description:
    "Sigma HMIS connects registration, clinical care, pharmacy, inventory, billing, claims, and occupational health so your team works from one visit record instead of rebuilding the day in paper and spreadsheets.",
  items: [
    {
      title: "Document care on the visit",
      description:
        "Front desk, clinicians, and specialty teams keep notes, orders, and referrals on the same record.",
    },
    {
      title: "Keep pharmacy and stock visible",
      description:
        "Dispensation, transfers, and counts stay connected to the visit and the branch, so stock is not a separate mystery.",
    },
    {
      title: "Finish billing and collections",
      description:
        "Invoices, claims, and remittances stay linked to the care that created them, so finance is not reconstructing the trail later.",
    },
  ],
} as const;

export const LANDING_COMPARISON = {
  title: "Stop rebuilding the day after the patient leaves",
  before: {
    label: "Before",
    items: [
      "Where is this patient in the queue?",
      "Did we document the visit fully?",
      "Is the medicine still in stock?",
      "Did we bill this patient?",
      "Which claims and payments are still open?",
    ],
  },
  after: {
    label: "After",
    items: [
      "Every visit has a clear status.",
      "Care stays on one record.",
      "Stock moves with the visit.",
      "Every claim has a status.",
      "Everyone knows what needs attention next.",
    ],
  },
} as const;

/** Operational visibility section (formerly revenue-only). */
export const LANDING_REVENUE = {
  title: "See the whole facility, not another spreadsheet.",
  description:
    "Stop waiting for someone to compile the day. See visits, stock, billing, claims, and outstanding work in one place.",
  items: [
    "Visits in progress",
    "Low stock and transfers",
    "Revenue billed",
    "Claims awaiting action",
    "Payments received",
    "Outstanding balances",
  ],
} as const;

export const LANDING_WHY_SIGMA = {
  eyebrow: "Why Sigma",
  title: "Most systems stop after the chart or the invoice.",
  paragraphs: [
    "They record part of the patient visit.",
    "They leave pharmacy, stock, and claims in another tool.",
    "Then your team rebuilds the full story in spreadsheets.",
  ],
  closing:
    "Sigma keeps care, stock, billing, and collections on one trail, so the operation finishes as cleanly as the consultation.",
} as const;

export const LANDING_WHY = {
  title: "Running a facility should not require an IT department.",
  description:
    "Most healthcare software assumes dedicated IT staff and a long implementation. Sigma is cloud software for clinics, hospitals, and occupational health teams that need to configure the modules they use and get staff productive without building infrastructure.",
  items: [
    {
      title: "No servers to maintain",
      description:
        "Access Sigma securely from any modern browser.",
    },
    {
      title: "Modules that match how you work",
      description:
        "Enable front desk, clinical, pharmacy, inventory, billing, claims, occupational health, and reporting based on what your facility needs.",
    },
    {
      title: "No disconnected spreadsheets",
      description:
        "Care, stock, billing, claims, and payments stay connected on one trail.",
    },
    {
      title: "No guessing where the work went",
      description:
        "Every visit, dispense, claim, and payment stays linked from beginning to end.",
    },
  ],
} as const;

/** @deprecated Kept for any remaining references during migration */
export const LANDING_TRUST = LANDING_WHY;

/** @deprecated Kept for any remaining references during migration */
export const LANDING_FEATURES = {
  title: LANDING_COMPARISON.title,
  description: LANDING_SOLUTION.description,
  closing: LANDING_WHY_SIGMA.closing,
  rows: [],
  items: [],
} as const;

/** @deprecated Kept for any remaining references during migration */
export const LANDING_HOW_IT_WORKS = {
  title: "How it works",
  steps: [],
} as const;

export const LANDING_PRICING = {
  eyebrow: "Pricing",
  title: "Priced around how your facility actually works.",
  description:
    "We also offer subsidised access for public-sector facilities and NGO-run clinics.",
  plans: [
    {
      name: "Starter",
      price: "$29",
      period: "per month",
      features: [
        "Up to 3 staff accounts",
        "Patient records and visits",
        "Basic billing",
        "Email support",
      ],
      cta: "Talk to sales",
      href: ROUTES.pricing,
      highlighted: false,
    },
    {
      name: "Clinic",
      price: "$79",
      period: "per month",
      badge: "Most popular",
      features: [
        "Unlimited staff accounts",
        "Clinical care, billing, and pharmacy",
        "Claims and reporting",
        "Guided onboarding call",
        "WhatsApp support",
      ],
      cta: "Talk to sales",
      href: ROUTES.contacts,
      highlighted: true,
    },
    {
      name: "Network",
      price: "Custom",
      period: "multi-site pricing",
      features: [
        "Multiple locations",
        "Centralised reporting",
        "Configurable integrations",
        "Dedicated account manager",
      ],
      cta: "Book a demo",
      href: ROUTES.contacts,
      highlighted: false,
    },
  ],
} as const;

export type LandingFaqItem = {
  question: string;
  answer?: string;
  answerTitle?: string;
  answerParagraphs?: readonly string[];
  answerBullets?: readonly string[];
};

export const LANDING_FAQ = {
  eyebrow: "Common questions",
  title: "Things providers usually ask us",
  items: [
    {
      question: "What is Sigma HMIS?",
      answer:
        "Sigma HMIS is a cloud hospital management system from Sigma Health for clinics, hospitals, and Occupational Health Services. It connects registration, clinical care, pharmacy, inventory, billing, insurance claims, and workplace fitness programmes in one browser-based system.",
    },
    {
      question: "What does Sigma HMIS cover?",
      answer:
        "Registration, clinical care, pharmacy, inventory, billing, insurance claims, payments, reporting, and Occupational Health Services. You enable the modules your facility needs.",
    },
    {
      question: "Do we need an IT team?",
      answerTitle: "No.",
      answerParagraphs: [
        "Sigma is built for clinical and admin staff, not technical specialists. Most teams become comfortable with daily workflows quickly, and we guide setup around the modules you enable.",
      ],
    },
    {
      question: "Do you support Occupational Health Services?",
      answer:
        "Yes. Occupational Health Services is a major product line for mediclinics that examine workers for employers. It covers medical examinations, fitness certificates, immunizations, drug and alcohol programmes, health programmes, and employer visibility through the employer portal where enabled.",
    },
    {
      question: "What if our internet goes down?",
      answer:
        "Sigma is cloud-based and works on ordinary connections, including slower mobile data. Most clinic workflows use very little data. We are also building offline capability, which will be available to existing customers when it launches.",
    },
    {
      question: "We already have paper records going back years. What happens to them?",
      answer:
        "You do not need to digitise everything on day one. Most facilities start by entering new patients digitally, and gradually add historical records over time. We can also help with bulk import if you have existing spreadsheets.",
    },
    {
      question: "Is patient data secure?",
      answer:
        "Yes. Data is encrypted in transit and at rest, stored on servers in your region, and never shared or sold. We follow national health data guidelines in our operating countries.",
    },
    {
      question: "How do we get access?",
      answer:
        "Access is set up through sales. Book a demo or email hello@sigmaconnect.org and we will scope the modules you need, then provision your workspace.",
    },
    {
      question:
        "Our insurer already has a claims system. Why do we need Sigma?",
      answerTitle: "You still need a source of truth.",
      answerParagraphs: [
        "The insurer's claims portal is designed to receive claims. Sigma is the system that creates, tracks, and reconciles them alongside the clinical visit.",
        "When Sigma submits a claim through a configured integration, the insurer can send back an electronic response. Sigma stores that response with the original claim, so finance has a complete history instead of a guess.",
      ],
      answerBullets: [],
    },
  ] satisfies readonly LandingFaqItem[],
};

export const LANDING_FINAL_CTA = {
  title: "One system for the clinic day.\nSee it with your workflow.",
  description:
    "Walk through how Sigma HMIS connects registration, care, pharmacy, billing, and occupational health for your facility.",
  primaryCta: { label: "Book a Demo", href: ROUTES.contacts },
  secondaryCta: { label: "Talk to Sales", href: ROUTES.pricing },
} as const;

/** How a facility goes from first conversation to live. Mirrors the onboarding answers in the FAQ. */
export const LANDING_PROCESS = {
  eyebrow: "Process",
  title: "From first demo to a live clinic day",
  description:
    "Access is set up through sales. We scope the modules you need, provision your workspace, and guide your team through the first weeks.",
  cta: { label: "Book a Demo", href: ROUTES.contacts },
  steps: [
    {
      title: "See it with your workflow",
      description:
        "Book a demo and we walk through registration, care, pharmacy, billing, and claims the way your facility runs them.",
    },
    {
      title: "Choose the modules you need",
      description:
        "Front desk, clinical, pharmacy, inventory, billing, claims, or occupational health. You enable only what your facility uses.",
    },
    {
      title: "Start with new patients",
      description:
        "No need to digitise everything on day one. Begin with new visits, then bring historical records in over time or by bulk import.",
    },
    {
      title: "Go live with guided setup",
      description:
        "We guide setup around your modules so clinical and admin staff become productive without an IT team.",
    },
  ],
} as const;

export const LANDING_PROMISE = {
  eyebrow: "Why Sigma",
  title: "Technology should give your clinic more time, more clarity, and more room for patients.",
  cards: [
    {
      title: "Built with your clinic, not around it.",
      description: "Your team shapes the setup from day one, module by module.",
    },
    {
      title: "Care and billing on one record.",
      description: "Every visit, dispense, and claim stays linked from start to finish.",
    },
  ],
} as const;
