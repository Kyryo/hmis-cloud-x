import { BRAND_LOGO_SRC } from "@/constants/brand";
import { ROUTES } from "@/constants/routes";

const DEFAULT_SITE_URL = "https://hmis.sigmaconnect.org";
const DEFAULT_APP_URL = "https://app.sigmahmis.com";

function trimTrailingSlash(value: string) {
  return value.replace(/\/$/, "");
}

export const siteConfig = {
  name: "Sigma Health HMIS",
  shortName: "Sigma HMIS",
  legalName: "Sigma Health Technologies Inc.",
  /** Public origin of this marketing site. Set PUBLIC_SITE_URL per environment. */
  url: trimTrailingSlash(import.meta.env.PUBLIC_SITE_URL || DEFAULT_SITE_URL),
  /** Origin of the clinic app that Sign in and Sign up send people to. */
  appUrl: trimTrailingSlash(import.meta.env.PUBLIC_APP_URL || DEFAULT_APP_URL),
  description:
    "Sigma HMIS is a cloud hospital management system for clinics, hospitals, and Occupational Health Services. It connects registration, clinical care, pharmacy, inventory, billing, claims, and fitness programmes in one system.",
  locale: "en",
  contactEmail: "hello@sigmaconnect.org",
  logoPath: BRAND_LOGO_SRC,
  get logoUrl() {
    return `${this.url}${this.logoPath}`;
  },
  /** Public profile URLs for Organization sameAs. Only include confirmed properties. */
  sameAs: [] as readonly string[],
} as const;

/** Indexable marketing paths for sitemap, llms.txt, and internal SEO helpers. */
export const MARKETING_INDEX_PATHS = [
  ROUTES.home,
  ROUTES.about,
  ROUTES.company,
  ROUTES.contacts,
  ROUTES.pricing,
  ROUTES.integrations,
  ROUTES.services,
  ROUTES.ourProducts,
  ROUTES.productsFrontDesk,
  ROUTES.productsPharmacy,
  ROUTES.productsInventory,
  ROUTES.productsWorkforce,
  ROUTES.productsTelemedicine,
  ROUTES.productsQura,
  ROUTES.solutions,
  ROUTES.solutionsOutpatient,
  ROUTES.solutionsInpatient,
  ROUTES.solutionsDental,
  ROUTES.solutionsTheatre,
  ROUTES.solutionsTherapy,
  ROUTES.solutionsLaboratory,
  ROUTES.solutionsRadiology,
  ROUTES.solutionsOccupationalHealth,
  ROUTES.solutionsBilling,
  ROUTES.solutionsClaims,
  ROUTES.solutionsPayments,
  ROUTES.blog,
  ROUTES.privacy,
  ROUTES.terms,
] as const;

export function absoluteUrl(path: string) {
  if (!path || path === "/") {
    return siteConfig.url;
  }
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
