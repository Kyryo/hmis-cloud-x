import { ROUTES } from "@/constants/routes";

export type SolutionPillarPoint = {
  title: string;
  body: string;
};

export type SolutionPillarRelated = {
  label: string;
  href: string;
};

export type SolutionPillarContent = {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
  points: readonly SolutionPillarPoint[];
  closingTitle: string;
  closingBody: string;
  related: readonly SolutionPillarRelated[];
};

export const SOLUTION_OUTPATIENT: SolutionPillarContent = {
  slug: "outpatient",
  eyebrow: "Solutions · Outpatient",
  title: "Keep the outpatient day moving on one record.",
  description:
    "From registration and triage to OPD documentation, orders, and referrals, Sigma keeps the outpatient visit connected so the next person is not starting from a paper trail.",
  image: "/landing/hero-clinic-care.png",
  imageAlt: "Clinicians working through an outpatient visit",
  imageClassName: "object-[center_20%]",
  points: [
    {
      title: "Front desk that starts visits cleanly",
      body: "Identify clients once, book appointments, open visits, and keep membership or insurer context where it is configured.",
    },
    {
      title: "OPD documentation on the visit",
      body: "Capture vitals, notes, orders, diagnoses, and disposition on the same outpatient record instead of scattered charts.",
    },
    {
      title: "Referrals without losing context",
      body: "Send patients between departments and specialty clinics, including dental and telemedicine when those modules are enabled.",
    },
  ],
  closingTitle: "Outpatient care should not depend on the next clipboard.",
  closingBody:
    "When registration, clinical notes, and orders stay on one visit, queues move faster and billing has something trustworthy to finish with.",
  related: [
    { label: "Dental", href: ROUTES.solutionsDental },
    { label: "Inpatient", href: ROUTES.solutionsInpatient },
    { label: "Book a demo", href: ROUTES.contacts },
  ],
};

export const SOLUTION_INPATIENT: SolutionPillarContent = {
  slug: "inpatient",
  eyebrow: "Solutions · Inpatient",
  title: "See the ward, the stay, and the next step.",
  description:
    "Sigma supports inpatient workflows from admission through the ward board, stays, and rounds, with theatre available when surgery is part of the pathway.",
  image: "/landing/hero-clinic-corridor.png",
  imageAlt: "A clinician walking through a hospital corridor near inpatient wards",
  imageClassName: "object-[center_30%]",
  points: [
    {
      title: "Admissions and ward visibility",
      body: "Open inpatient stays with bed and ward context so the team can see who is admitted and what still needs attention.",
    },
    {
      title: "Rounds and inpatient documentation",
      body: "Keep inpatient notes and related work on the stay, not on a separate paper pack that disappears at shift change.",
    },
    {
      title: "Connected to theatre and diagnostics",
      body: "When procedures or diagnostics are part of the stay, the inpatient record stays linked to the wider facility trail.",
    },
  ],
  closingTitle: "Inpatient work is a relay. The record has to survive the handoff.",
  closingBody:
    "Sigma keeps admissions, ward activity, and related clinical work connected so inpatient care does not depend on reconstructing the stay later.",
  related: [
    { label: "Theatre", href: ROUTES.solutionsTheatre },
    { label: "Outpatient", href: ROUTES.solutionsOutpatient },
    { label: "Book a demo", href: ROUTES.contacts },
  ],
};

export const SOLUTION_DENTAL: SolutionPillarContent = {
  slug: "dental",
  eyebrow: "Solutions · Dental",
  title: "Run the dental clinic on the same visit trail.",
  description:
    "Dental charting and procedures stay attached to the patient visit, so dental work is not stranded in a separate book from the rest of the facility.",
  image: "/landing/hero-clinic-consult.png",
  imageAlt: "A clinician reviewing dental visit notes",
  imageClassName: "object-center",
  points: [
    {
      title: "Dental charting and procedures",
      body: "Document dental clinic work on the visit so treatment history stays with the patient record.",
    },
    {
      title: "Connected to the wider day",
      body: "Referrals, billing, and follow-up can use the same visit trail as outpatient care.",
    },
    {
      title: "Less reconstruction after the chair",
      body: "Notes and charges stay attached to what was delivered, instead of being rebuilt from memory later.",
    },
  ],
  closingTitle: "Dental care deserves the same record as every other visit.",
  closingBody:
    "Sigma keeps dental documentation on the patient journey so clinical and finance teams are not working from two different stories.",
  related: [
    { label: "Outpatient", href: ROUTES.solutionsOutpatient },
    { label: "Operations", href: ROUTES.solutionsOperations },
    { label: "Book a demo", href: ROUTES.contacts },
  ],
};

export const SOLUTION_THEATRE: SolutionPillarContent = {
  slug: "theatre",
  eyebrow: "Solutions · Theatre",
  title: "Keep the theatre board and surgical pathway visible.",
  description:
    "Theatre workflows cover the board, waiting list, pre-op work, and related surgical operations so procedure days are not managed on whiteboards alone.",
  image: "/landing/hero-clinic-corridor.png",
  imageAlt: "Clinical staff moving through a hospital corridor near theatre",
  imageClassName: "object-[center_28%]",
  points: [
    {
      title: "Theatre board and waiting list",
      body: "See what is scheduled, waiting, and in progress so the surgical day has a shared source of truth.",
    },
    {
      title: "Pre-op and related theatre work",
      body: "Keep pre-operative steps and related theatre workflows connected to the patient pathway.",
    },
    {
      title: "Linked to inpatient and billing",
      body: "When surgery is part of a stay, theatre activity remains connected to the wider clinical and operational trail.",
    },
  ],
  closingTitle: "Surgery needs a board the whole team can trust.",
  closingBody:
    "Sigma keeps theatre scheduling and related surgical workflows visible so procedure days are less dependent on verbal handoffs.",
  related: [
    { label: "Inpatient", href: ROUTES.solutionsInpatient },
    { label: "Laboratory", href: ROUTES.solutionsLaboratory },
    { label: "Book a demo", href: ROUTES.contacts },
  ],
};

export const SOLUTION_THERAPY: SolutionPillarContent = {
  slug: "therapy",
  eyebrow: "Solutions · Therapy",
  title: "Run physio, occupational therapy, and speech on clear queues.",
  description:
    "Therapy in Sigma means rehabilitation services: physiotherapy, occupational therapy, and speech. It is separate from Occupational Health Services workplace programmes.",
  image: "/landing/hero-clinic-consult.png",
  imageAlt: "A clinician reviewing therapy notes with a patient",
  imageClassName: "object-center",
  points: [
    {
      title: "Therapy queues and documentation",
      body: "Move patients through physio, occupational therapy, and speech worklists with documentation attached to the visit.",
    },
    {
      title: "Continuity across sessions",
      body: "Keep therapy progress visible for the next session instead of rebuilding the story from paper notes.",
    },
    {
      title: "Connected to the wider facility",
      body: "Therapy sits alongside outpatient and inpatient care, so referrals and billing can follow the same visit trail.",
    },
  ],
  closingTitle: "Rehabilitation needs a steady record between sessions.",
  closingBody:
    "Sigma gives therapy teams queues and documentation without confusing Occupational Therapy with Occupational Health Services.",
  related: [
    { label: "Outpatient", href: ROUTES.solutionsOutpatient },
    {
      label: "Occupational Health Services",
      href: ROUTES.solutionsOccupationalHealth,
    },
    { label: "Book a demo", href: ROUTES.contacts },
  ],
};

export const SOLUTION_LABORATORY: SolutionPillarContent = {
  slug: "laboratory",
  eyebrow: "Solutions · Laboratory",
  title: "Keep lab orders and results on the visit.",
  description:
    "Laboratory work in Sigma keeps orders, panels, and results attached to the patient visit, with a controlled catalog for the tests your facility runs.",
  image: "/landing/hero-clinic-care.png",
  imageAlt: "Clinical staff reviewing diagnostic work connected to a patient visit",
  imageClassName: "object-[center_22%]",
  points: [
    {
      title: "Orders that stay with the visit",
      body: "Place lab orders from the clinical pathway so results are not stranded outside the patient record.",
    },
    {
      title: "Panels, analytes, and reference ranges",
      body: "Manage the lab catalog your facility uses, including panels and reporting context clinicians need.",
    },
    {
      title: "Results clinicians can act on",
      body: "Return reports to the same journey that created the order, so the next decision does not wait on a separate chase.",
    },
  ],
  closingTitle: "A lab result only helps if it finds the visit again.",
  closingBody:
    "Sigma keeps laboratory orders and results on the patient trail so diagnostics support care instead of creating another silo.",
  related: [
    { label: "Radiology", href: ROUTES.solutionsRadiology },
    { label: "Outpatient", href: ROUTES.solutionsOutpatient },
    { label: "Book a demo", href: ROUTES.contacts },
  ],
};

export const SOLUTION_RADIOLOGY: SolutionPillarContent = {
  slug: "radiology",
  eyebrow: "Solutions · Radiology",
  title: "Schedule, report, and follow imaging in one place.",
  description:
    "Radiology workflows cover the imaging worklist, schedule, studies, follow-ups, and related reporting so imaging is not managed outside the visit.",
  image: "/landing/hero-clinic-corridor.png",
  imageAlt: "Healthcare staff coordinating diagnostic imaging work",
  imageClassName: "object-[center_30%]",
  points: [
    {
      title: "Worklist and schedule",
      body: "See imaging work that is waiting, booked, and in progress without rebuilding the list by hand.",
    },
    {
      title: "Studies and follow-ups",
      body: "Keep study context and follow-up work attached to the patient pathway.",
    },
    {
      title: "Reporting connected to care",
      body: "Return imaging reports to the same clinical trail that ordered them, alongside peer review and analytics where used.",
    },
  ],
  closingTitle: "Imaging should close the loop on the same record.",
  closingBody:
    "Sigma keeps radiology scheduling and reporting connected to the visit so results are easier to find when clinicians need them.",
  related: [
    { label: "Laboratory", href: ROUTES.solutionsLaboratory },
    { label: "Inpatient", href: ROUTES.solutionsInpatient },
    { label: "Book a demo", href: ROUTES.contacts },
  ],
};

export const SOLUTION_OPERATIONS: SolutionPillarContent = {
  slug: "operations",
  eyebrow: "Solutions · Operations",
  title: "Keep stock, diagnostics, billing, and reports connected.",
  description:
    "Operations covers the work that keeps the facility running after care starts: pharmacy and inventory, laboratory and radiology, billing, claims, payments, and management reporting.",
  image: "/landing/comparison-stop-chasing.jpg",
  imageAlt: "A healthcare team reviewing facility operations together",
  imageClassName: "object-center",
  points: [
    {
      title: "Pharmacy and inventory across sites",
      body: "Dispense against the visit and keep stock visible from purchase through transfers, counts, and branch movements.",
    },
    {
      title: "Laboratory and radiology on the visit",
      body: "Orders, results, imaging schedules, and reports stay attached to the patient journey instead of living in a separate book.",
    },
    {
      title: "Billing, claims, and payments",
      body: "Turn delivered care into collectible revenue with visit-linked invoices, claim tracking, and remittance matching.",
    },
    {
      title: "Reporting managers can use",
      body: "See operational and financial status without rebuilding the week in spreadsheets.",
    },
  ],
  closingTitle: "Operations should finish the day the care started.",
  closingBody:
    "When pharmacy, diagnostics, billing, and reporting share one trail, teams spend less time reconstructing what already happened.",
  related: [
    { label: "Laboratory", href: ROUTES.solutionsLaboratory },
    { label: "Radiology", href: ROUTES.solutionsRadiology },
    { label: "Billing", href: ROUTES.solutionsBilling },
    { label: "Book a demo", href: ROUTES.contacts },
  ],
};

export const SOLUTION_OCCUPATIONAL_HEALTH: SolutionPillarContent = {
  slug: "occupational-health",
  eyebrow: "Solutions · Occupational Health Services",
  title: "Clear fitness decisions employers can trust.",
  description:
    "Occupational Health Services is for mediclinics that examine workers for employers. Run exams, fitness certificates, programmes, and employer visibility without chasing paper across the day.",
  image: "/landing/hero-clinic.jpg",
  imageAlt: "Clinic staff managing occupational health visits",
  imageClassName: "object-[center_24%]",
  points: [
    {
      title: "OH visits and medical examinations",
      body: "Run the occupational health queue, appointments, and configurable exam templates on one visit record.",
    },
    {
      title: "Certificates of fitness",
      body: "Issue fitness outcomes with restrictions, validity, and PDF verification so clearance is auditable.",
    },
    {
      title: "Programmes that stay in view",
      body: "Immunizations, drug and alcohol testing, health programmes, exposure management, and injuries on duty stay connected to the worker record.",
    },
    {
      title: "Employer portal where enabled",
      body: "Employers can view fitness status, manage appointments, see invoices, and raise service requests without receiving the full clinical system.",
    },
  ],
  closingTitle: "Workplace medicals need proof, not paper packs.",
  closingBody:
    "Sigma keeps Occupational Health Services exams, fitness clearance, and employer visibility on one trail so compliance is easier to show at audit time.",
  related: [
    { label: "Outpatient", href: ROUTES.solutionsOutpatient },
    { label: "Operations", href: ROUTES.solutionsOperations },
    { label: "Book a demo", href: ROUTES.contacts },
  ],
};

export const SOLUTION_PILLARS = [
  SOLUTION_OUTPATIENT,
  SOLUTION_INPATIENT,
  SOLUTION_DENTAL,
  SOLUTION_THEATRE,
  SOLUTION_THERAPY,
  SOLUTION_LABORATORY,
  SOLUTION_RADIOLOGY,
  SOLUTION_OPERATIONS,
  SOLUTION_OCCUPATIONAL_HEALTH,
] as const;
