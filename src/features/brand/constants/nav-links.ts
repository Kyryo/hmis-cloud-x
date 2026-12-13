import { ROUTES } from "@/constants/routes";
import { LANDING_PHOTOS } from "@/features/brand/constants/landing-media";

export type BrandNavChild = {
  name: string;
  href: string;
  description?: string;
};

export type BrandNavSection = {
  title: string;
  items: readonly BrandNavChild[];
};

export type BrandNavPreview = {
  title: string;
  linkLabel: string;
  href: string;
  image: { src: string; alt: string };
};

export type BrandNavItem =
  | {
      kind: "link";
      name: string;
      href: string;
    }
  | {
      kind: "menu";
      name: string;
      href: string;
      sections: readonly BrandNavSection[];
      featured?: readonly BrandNavSection[];
      /** Image card shown at the right of the desktop menu panel. */
      preview?: BrandNavPreview;
      /** Highlighted link shown above the preview image on desktop. */
      topLink?: BrandNavChild;
    };

export const BRAND_NAV_ITEMS = [
  {
    kind: "menu",
    name: "Products",
    href: ROUTES.ourProducts,
    sections: [
      {
        title: "Patient care",
        items: [
          {
            name: "Front desk and visits",
            href: ROUTES.productsFrontDesk,
            description: "Registration, appointments, triage, and referrals",
          },
          {
            name: "Outpatient (OPD)",
            href: ROUTES.solutionsOutpatient,
            description: "Consultations and specialty clinics",
          },
          {
            name: "Inpatient (IPD)",
            href: ROUTES.solutionsInpatient,
            description: "Wards, admissions, stays, and rounds",
          },
          {
            name: "Dental",
            href: ROUTES.solutionsDental,
            description: "Dental charting and procedures on the visit",
          },
          {
            name: "Theatre",
            href: ROUTES.solutionsTheatre,
            description: "Theatre board, waiting list, and surgical pathway",
          },
          {
            name: "Therapy",
            href: ROUTES.solutionsTherapy,
            description: "Physio, occupational therapy, and speech",
          },
        ],
      },
      {
        title: "Diagnostics and pharmacy",
        items: [
          {
            name: "Laboratory",
            href: ROUTES.solutionsLaboratory,
            description: "Orders, panels, and results on the visit",
          },
          {
            name: "Radiology",
            href: ROUTES.solutionsRadiology,
            description: "Imaging worklist, studies, and reports",
          },
          {
            name: "Pharmacy",
            href: ROUTES.productsPharmacy,
            description: "Dispensing, walk-in sales, and controlled drugs",
          },
          {
            name: "Inventory",
            href: ROUTES.productsInventory,
            description: "Stock, transfers, counts, and batches",
          },
        ],
      },
      {
        title: "Finance",
        items: [
          {
            name: "Billing",
            href: ROUTES.solutionsBilling,
            description: "Visit-linked invoices and patient balances",
          },
          {
            name: "Claims",
            href: ROUTES.solutionsClaims,
            description: "Prepare, submit, and follow every claim",
          },
          {
            name: "Payments",
            href: ROUTES.solutionsPayments,
            description: "Match remittances back to the visit",
          },
        ],
      },
      {
        title: "Workforce and virtual care",
        items: [
          {
            name: "Clinical workforce",
            href: ROUTES.productsWorkforce,
            description: "Duty board, shift roster, and attendance",
          },
          {
            name: "Telemedicine",
            href: ROUTES.productsTelemedicine,
            description: "Video consultations linked to the patient record",
          },
          {
            name: "Occupational Health",
            href: ROUTES.solutionsOccupationalHealth,
            description: "Exams, fitness certificates, and programmes",
          },
          {
            name: "Qura assistant",
            href: ROUTES.productsQura,
            description: "AI help for clinical documentation",
          },
        ],
      },
    ],
    topLink: {
      name: "Integrations",
      href: ROUTES.integrations,
      description: "SAP, Baobix, insurers, and lab analyzers",
    },
    featured: [
      {
        title: "Connect",
        items: [
          {
            name: "Integrations",
            href: ROUTES.integrations,
            description: "SAP, Baobix, insurers, and lab analyzers",
          },
        ],
      },
    ],
    preview: {
      title: "Sigma HMIS",
      linkLabel: "Explore the platform",
      href: ROUTES.ourProducts,
      image: LANDING_PHOTOS.careDocumentation,
    },
  },
  {
    kind: "menu",
    name: "Solutions",
    href: ROUTES.solutions,
    sections: [
      {
        title: "By industry",
        items: [
          {
            name: "Mining and quarrying",
            href: ROUTES.solutionsOccupationalHealth,
            description: "Fitness-to-work exams, exposure management, and drug and alcohol programmes",
          },
          {
            name: "Manufacturing and construction",
            href: ROUTES.solutionsOccupationalHealth,
            description: "Medical exams, fitness certificates, and immunizations for workforces",
          },
          {
            name: "Agriculture and plantations",
            href: ROUTES.solutionsOccupationalHealth,
            description: "Workforce health programmes and immunizations",
          },
          {
            name: "Transport and logistics",
            href: ROUTES.solutionsOccupationalHealth,
            description: "Fitness and drug and alcohol testing for crews",
          },
        ],
      },
      {
        title: "By facility",
        items: [
          {
            name: "Clinics and mediclinics",
            href: ROUTES.solutionsOutpatient,
            description: "One visit record from front desk to billing",
          },
          {
            name: "Hospitals",
            href: ROUTES.solutionsInpatient,
            description: "Wards, theatre, diagnostics, and stock together",
          },
          {
            name: "Dental practices",
            href: ROUTES.solutionsDental,
            description: "Charting, treatment plans, and billing",
          },
          {
            name: "Therapy centres",
            href: ROUTES.solutionsTherapy,
            description: "Sessions, plans, and progress notes",
          },
          {
            name: "Diagnostic centres",
            href: ROUTES.solutionsLaboratory,
            description: "Lab and imaging from order to report",
          },
        ],
      },
      {
        title: "By organisation",
        items: [
          {
            name: "Multi-site networks",
            href: ROUTES.contacts,
            description: "Centralised reporting across locations",
          },
          {
            name: "Public sector and NGOs",
            href: ROUTES.pricing,
            description: "Subsidised access for eligible facilities",
          },
          {
            name: "Employers",
            href: ROUTES.solutionsOccupationalHealth,
            description: "Workforce visibility through the employer portal",
          },
        ],
      },
    ],
    preview: {
      title: "See it with your workflow",
      linkLabel: "Book a demo",
      href: ROUTES.contacts,
      image: LANDING_PHOTOS.pharmacyReview,
    },
    featured: [
      {
        title: "Overview",
        items: [
          {
            name: "All solutions",
            href: ROUTES.solutions,
            description: "See every solution area in one place",
          },
          {
            name: "Talk to sales",
            href: ROUTES.pricing,
            description: "Pricing for your facility",
          },
        ],
      },
    ],
  },
  {
    kind: "menu",
    name: "About",
    href: ROUTES.about,
    sections: [
      {
        title: "Company",
        items: [
          {
            name: "About Sigma",
            href: ROUTES.about,
            description: "Why we build Sigma HMIS",
          },
          {
            name: "Company",
            href: ROUTES.company,
            description: "Our story and the facilities we serve",
          },
          {
            name: "Contact",
            href: ROUTES.contacts,
            description: "Book a walkthrough with the team",
          },
        ],
      },
    ],
    featured: [
      {
        title: "Legal",
        items: [
          {
            name: "Privacy",
            href: ROUTES.privacy,
            description: "How we handle facility and patient data",
          },
          {
            name: "Terms of Service",
            href: ROUTES.terms,
            description: "The agreement for using Sigma",
          },
        ],
      },
      {
        title: "Support and Blog",
        items: [
          {
            name: "Blog",
            href: ROUTES.blog,
            description: "Product notes, guides, and customer stories",
          },
          {
            name: "Documentation",
            href: "https://docs.sigmahmis.com",
            description: "Guides for setting up and using Sigma",
          },
        ],
      },
    ],
  },
  {
    kind: "link",
    name: "Blog",
    href: ROUTES.blog,
  },
  {
    kind: "link",
    name: "Contact",
    href: ROUTES.contacts,
  },
] as const satisfies readonly BrandNavItem[];

export function getMenuChildLinks(
  item: Extract<BrandNavItem, { kind: "menu" }>,
) {
  const featured = item.featured ?? [];
  return [
    ...item.sections.flatMap((section) => section.items),
    ...featured.flatMap((section) => section.items),
  ];
}
