import { ROUTES } from "@/constants/routes";
import { absoluteUrl, siteConfig } from "@/constants/site";
import { LANDING_FAQ } from "@/features/brand/constants/landing-home-content";

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: siteConfig.logoUrl,
    email: siteConfig.contactEmail,
    description: siteConfig.description,
    sameAs: siteConfig.sameAs.length ? [...siteConfig.sameAs] : undefined,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: siteConfig.contactEmail,
        url: absoluteUrl(ROUTES.contacts),
        availableLanguage: ["English"],
      },
    ],
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    inLanguage: siteConfig.locale,
  };
}

export function buildSoftwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.shortName,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Hospital Management Information System",
    operatingSystem: "Web",
    url: siteConfig.url,
    description: siteConfig.description,
    offers: {
      "@type": "Offer",
      url: absoluteUrl(ROUTES.pricing),
      description: "Facility-sized plans. Contact sales for pricing.",
    },
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function buildFaqPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: LANDING_FAQ.items.map((item) => {
      const answerText =
        item.answer ??
        [item.answerTitle, ...(item.answerParagraphs ?? [])]
          .filter(Boolean)
          .join(" ");

      return {
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answerText,
        },
      };
    }),
  };
}

export function buildBreadcrumbSchema(
  items: readonly { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
