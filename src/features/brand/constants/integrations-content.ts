import { ROUTES } from "@/constants/routes";

export type IntegrationCategoryId =
  | "erp"
  | "insurance"
  | "laboratory"
  | "public-health"
  | "communication";

export type IntegrationIcon = "flask" | "mail";

export type IntegrationItem = {
  id: string;
  name: string;
  category: IntegrationCategoryId;
  summary: string;
  /** Brand logo served from /public/integrations. */
  logo?: { src: string; width: number; height: number };
  /** Fallback glyph when the integration has no brand logo. */
  icon?: IntegrationIcon;
};

export const INTEGRATION_CATEGORIES: readonly {
  id: IntegrationCategoryId;
  label: string;
}[] = [
  { id: "erp", label: "ERP and accounting" },
  { id: "insurance", label: "Insurance and claims" },
  { id: "laboratory", label: "Laboratory" },
  { id: "public-health", label: "Public health" },
  { id: "communication", label: "Communication" },
];

export const INTEGRATIONS: readonly IntegrationItem[] = [
  {
    id: "sap",
    name: "SAP",
    category: "erp",
    summary: "Keep the enterprise ledger and stock in step with what the clinic records.",
    logo: { src: "/integrations/sap.svg", width: 412, height: 204 },
  },
  {
    id: "baobix",
    name: "Baobix",
    category: "erp",
    summary: "Send billed visits and payments into Baobix CRM, ERP and accounting.",
    logo: { src: "/integrations/baobix.png", width: 1803, height: 456 },
  },
  {
    id: "masm",
    name: "MASM eClaims",
    category: "insurance",
    summary: "Credentials, endpoints and practitioner mappings for electronic claim submission in Malawi.",
    logo: { src: "/integrations/masm.jpeg", width: 665, height: 120 },
  },
  {
    id: "dhis2",
    name: "DHIS2",
    category: "public-health",
    summary: "Map vaccines to DHIS2 data elements and export immunisation aggregates.",
    logo: { src: "/integrations/dhis2.svg", width: 600, height: 182 },
  },
  {
    id: "analyzers",
    name: "Lab analyzers",
    category: "laboratory",
    summary: "A results endpoint per clinic so instrument output lands on the right order.",
    icon: "flask",
  },
  {
    id: "email",
    name: "Email (SMTP)",
    category: "communication",
    summary: "Appointment notifications and other outbound email from your own mail server.",
    icon: "mail",
  },
];

export const INTEGRATIONS_HERO = {
  eyebrow: "Integrations",
  title: "Every system your clinic touches, connected",
  description:
    "Enter a visit once in Sigma. Invoices, payments, claims, lab results and public-health reports follow it into the platforms you already use.",
  primaryCta: { label: "Talk to our team", href: ROUTES.contacts },
  secondaryCta: { label: "See all features", href: ROUTES.features },
} as const;

/** Where each integration sits on the hero orbit, by ring and angle. */
export const INTEGRATION_ORBIT = [
  { id: "sap", ring: "outer", angle: 0 },
  { id: "baobix", ring: "outer", angle: 120 },
  { id: "masm", ring: "outer", angle: 240 },
  { id: "dhis2", ring: "inner", angle: 60 },
  { id: "analyzers", ring: "inner", angle: 180 },
  { id: "email", ring: "inner", angle: 300 },
] as const;

export const INTEGRATIONS_ECOSYSTEM = {
  title: "Seamlessly connected to your ecosystem",
  heading: "Everything connected. Nothing disrupted.",
  description:
    "Unify your clinic, finance and reporting into one record. Sigma syncs the data you already capture so nobody re-types it into another system.",
  stats: [
    { value: "1", label: "Entry per visit" },
    { value: String(INTEGRATIONS.length), label: "Connected systems" },
  ],
  chain: ["sap", "baobix", "masm", "dhis2"],
  points: [
    {
      title: "Context across every system",
      description: "Finance, claims and lab results all trace back to the same patient visit.",
    },
    {
      title: "Fewer errors, faster close",
      description: "Charges are entered once at the point of care, so ledgers match the clinic.",
    },
    {
      title: "Automated data flow",
      description: "Invoices, payments and reports move on their own, with a trail for every record.",
    },
  ],
} as const;

export const INTEGRATIONS_ACCOUNTING = {
  title: "Simplify bookkeeping with ERP and accounting integrations",
  description:
    "Connect Sigma to SAP or Baobix and give finance a ledger that is current from the first patient of the day. Charges, payments and stock post straight from the visit.",
  event: { title: "Outpatient visit", detail: "Invoice raised at checkout", status: "Posted" },
  stages: ["Collecting payments", "Syncing ledger", "Reconciling"],
  benefits: [
    {
      title: "Speed up collections",
      description: "Invoices exist the moment care is billed, so payments are matched sooner.",
    },
    {
      title: "Reconcile automatically",
      description: "Every payment lines up with the visit that earned it, by facility.",
    },
    {
      title: "Streamline stock and costs",
      description: "Pharmacy and inventory movements reach finance without a spreadsheet in between.",
    },
  ],
} as const;

export const INTEGRATIONS_CTA = {
  title: "Don't see your system?",
  description:
    "Tell us what you run. We will confirm what is available today and what we can build for your facility.",
  cta: { label: "Book a demo", href: ROUTES.contacts },
} as const;
