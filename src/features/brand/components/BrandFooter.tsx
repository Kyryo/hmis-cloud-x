import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import { LandingLogo } from "@/features/brand/components/landing/LandingLogo";
import { appHref } from "@/lib/app-url";

const FOOTER_COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "About", href: ROUTES.about },
      { label: "Company", href: ROUTES.company },
      { label: "Contact", href: ROUTES.contacts },
      {
        label: "Blog",
        href: ROUTES.blog,
      },
    ],
  },
  {
    title: "Get started",
    links: [
      { label: "Book a demo", href: ROUTES.contacts },
      { label: "Talk to sales", href: ROUTES.pricing },
      { label: "Sign in", href: appHref(ROUTES.auth) },
      { label: "Services", href: ROUTES.services },
    ],
  },
] as const;

const LEGAL_LINK = "landing-focus text-white transition-colors hover:text-[#9fe3d6]";

export function BrandFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#17494a]">
      <div className="mx-auto max-w-[96rem] px-6 pb-10 pt-16 sm:px-12 sm:pt-20 lg:px-24">
        <div className="flex flex-col gap-14 lg:flex-row lg:justify-between lg:gap-16">
          <div>
            <LandingLogo
              linked
              showWordmark
              tone="inverse"
              imageClassName="h-11 w-auto brightness-0 invert"
              className="[&>span]:text-[2rem]"
            />
            <p className="landing-body mt-6 max-w-[34ch] text-base leading-[1.65] text-[#b4d0cd]">
              From the front desk to the final bill, your whole clinic works as one.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 lg:gap-x-24">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <p className="landing-body text-sm uppercase tracking-[0.04em] text-[#93bab6]">
                  {column.title}
                </p>
                <ul className="m-0 mt-6 list-none space-y-4 p-0">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.href}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="landing-focus landing-body text-base text-white transition-colors hover:text-[#9fe3d6]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* The name, as wide as the page and barely there. Drawn as SVG so it always fits, flattened to stay short. */}
        <div className="mt-12 border-y border-white/15 py-6">
          <svg aria-hidden="true" viewBox="0 0 1000 375" preserveAspectRatio="none" className="block aspect-[1000/280] w-full select-none fill-white/[0.06]">
            <text
              x="0"
              y="290"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              className="[font-family:var(--font-landing-body)] text-[360px] font-bold tracking-[-0.04em]"
            >
              sigma
            </text>
          </svg>
        </div>

        <div className="landing-body flex flex-col gap-4 pt-10 text-base sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[#93bab6]">© {year} Sigma Health. All rights reserved.</p>
          <div className="flex items-center gap-9">
            <Link href={ROUTES.terms} className={LEGAL_LINK}>
              Terms of Service
            </Link>
            <Link href={ROUTES.privacy} className={LEGAL_LINK}>
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
