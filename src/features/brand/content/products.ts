import { ROUTES } from "@/constants/routes";
import type { SolutionPillarPoint } from "@/features/brand/content/solution-pillars";

/**
 * Every product page that is built from the shared template. Front desk,
 * Outpatient, Inpatient, Dental, Theatre, Therapy, Laboratory, Radiology, Pharmacy, Inventory, Billing, Claims, Payments, Clinical workforce, Telemedicine, and Occupational Health
 * have their own designs and are not listed here.
 *
 * The demo panels show made-up examples, not real patients or figures.
 */
export type ProductDemo =
  /** Tickets moving across columns. */
  | { kind: "board"; label: string; columns: readonly string[]; tickets: readonly (readonly [string, string])[] }
  /** Lines being completed one after another. */
  | { kind: "feed"; label: string; rows: readonly (readonly [string, string])[] }
  /** The Qura conversation from the home page. */
  | { kind: "qura" };

export type Product = {
  slug: string;
  name: string;
  /** Headline, split so the second part can be highlighted. */
  title: readonly [string, string];
  description: string;
  hero: "split" | "flip" | "wide";
  alts: readonly [string, string];
  demoTitle: string;
  demo: ProductDemo;
  points: readonly SolutionPillarPoint[];
  closingTitle: string;
  closingBody: string;
  related: readonly string[];
};

export const PRODUCTS: readonly Product[] = [
];

/** Every product in menu order, for the overview page and the "related" links. */
export const PRODUCT_INDEX = [
  {
    group: "Patient care",
    items: [
      { slug: "front-desk", name: "Front desk and visits", href: ROUTES.productsFrontDesk, photo: "/landing/front-desk/welcome.jpg", blurb: "Registration, appointments, triage, and referrals" },
      { slug: "outpatient", name: "Outpatient", href: ROUTES.solutionsOutpatient, photo: "/landing/outpatient/consultation.jpg", blurb: "Consultations and specialty clinics" },
      { slug: "inpatient", name: "Inpatient", href: ROUTES.solutionsInpatient, photo: "/landing/products/inpatient-1.jpg", blurb: "Wards, admissions, stays, and rounds" },
      { slug: "dental", name: "Dental", href: ROUTES.solutionsDental, photo: "/landing/dental/checkup.jpg", blurb: "Charting and procedures on the visit" },
      { slug: "theatre", name: "Theatre", href: ROUTES.solutionsTheatre, photo: "/landing/theatre/operating.jpg", blurb: "Theatre board, waiting list, and surgery" },
      { slug: "therapy", name: "Therapy", href: ROUTES.solutionsTherapy, photo: "/landing/therapy/session.jpg", blurb: "Physio, occupational therapy, and speech" },
    ],
  },
  {
    group: "Diagnostics and pharmacy",
    items: [
      { slug: "laboratory", name: "Laboratory", href: ROUTES.solutionsLaboratory, photo: "/landing/laboratory/tech.jpg", blurb: "Orders, panels, and results" },
      { slug: "radiology", name: "Radiology", href: ROUTES.solutionsRadiology, photo: "/landing/radiology/radiologist.jpg", blurb: "Imaging worklist, studies, and reports" },
      { slug: "pharmacy", name: "Pharmacy", href: ROUTES.productsPharmacy, photo: "/landing/pharmacy/hands-pills.jpg", blurb: "Dispensing, sales, and controlled drugs" },
      { slug: "inventory", name: "Inventory", href: ROUTES.productsInventory, photo: "/landing/inventory/storeroom.jpg", blurb: "Stock, transfers, counts, and batches" },
    ],
  },
  {
    group: "Finance",
    items: [
      { slug: "billing", name: "Billing", href: ROUTES.solutionsBilling, photo: "/landing/billing/card-reader.jpg", blurb: "Visit-linked invoices and balances" },
      { slug: "claims", name: "Claims", href: ROUTES.solutionsClaims, photo: "/landing/claims/stamp.jpg", blurb: "Prepare, submit, and follow every claim" },
      { slug: "payments", name: "Payments", href: ROUTES.solutionsPayments, photo: "/landing/payments/cash-hands.jpg", blurb: "Match remittances back to the visit" },
    ],
  },
  {
    group: "Workforce and virtual care",
    items: [
      { slug: "workforce", name: "Clinical workforce", href: ROUTES.productsWorkforce, photo: "/landing/workforce/team-ward.jpg", blurb: "Duty board, roster, and attendance" },
      { slug: "telemedicine", name: "Telemedicine", href: ROUTES.productsTelemedicine, photo: "/landing/products/telemedicine-1.jpg", blurb: "Video consultations on the record" },
      { slug: "occupational-health", name: "Occupational Health", href: ROUTES.solutionsOccupationalHealth, photo: "/landing/products/occupational-health-1.jpg", blurb: "Exams, fitness certificates, and programmes" },
      { slug: "qura", name: "Qura assistant", href: ROUTES.productsQura, photo: "/landing/products/qura-1.jpg", blurb: "An assistant that sorts the waiting work" },
    ],
  },
] as const;
