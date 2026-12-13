"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { ROUTES } from "@/constants/routes";
import { LandingLogo } from "@/features/brand/components/landing/LandingLogo";
import { appHref } from "@/lib/app-url";
import {
  BRAND_NAV_ITEMS,
  getMenuChildLinks,
  type BrandNavChild,
  type BrandNavItem,
  type BrandNavPreview,
  type BrandNavSection,
} from "@/features/brand/constants/nav-links";
import { cn } from "@/lib/utils";

function isPathActive(pathname: string, href: string) {
  if (href === ROUTES.home) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function isItemActive(pathname: string, item: BrandNavItem) {
  if (item.kind === "link") return isPathActive(pathname, item.href);
  return (
    isPathActive(pathname, item.href) ||
    getMenuChildLinks(item).some((child) => isPathActive(pathname, child.href))
  );
}

type MenuItem = Extract<BrandNavItem, { kind: "menu" }>;

function MegaMenuColumn({
  section,
  pathname,
  onNavigate,
}: {
  section: BrandNavSection;
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <div className="min-w-0 flex-1">
      <p className="landing-body text-[11px] font-medium uppercase tracking-[0.08em] text-[color:var(--landing-ledger-ink)]/70">
        {section.title}
      </p>
      <ul className="m-0 mt-4 list-none space-y-1 p-0">
        {section.items.map((child) => (
          <li key={`${section.title}-${child.href}-${child.name}`}>
            <Link
              href={child.href}
              role="menuitem"
              onClick={onNavigate}
              className={cn(
                "landing-focus -mx-3 block rounded-md px-3 py-2 transition-colors hover:bg-[color:var(--landing-warm)]",
                isPathActive(pathname, child.href) &&
                  "bg-[color:var(--landing-warm)]",
              )}
            >
              <span className="block text-[0.9375rem] leading-snug text-[color:var(--landing-ink)]">
                {child.name}
              </span>
              {child.description ? (
                <span className="mt-0.5 block text-xs leading-snug text-[color:var(--landing-ledger-ink)]">
                  {child.description}
                </span>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MegaMenuPreview({
  preview,
  onNavigate,
}: {
  preview: BrandNavPreview;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={preview.href}
      role="menuitem"
      onClick={onNavigate}
      className="landing-focus group block w-full shrink-0 lg:w-[17rem]"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-[color:var(--landing-ink)]">
        <Image
          src={preview.image.src}
          alt={preview.image.alt}
          fill
          sizes="352px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <p className="landing-body mt-4 text-[0.9375rem] text-[color:var(--landing-ink)]">
        {preview.title}
      </p>
      <span className="landing-body mt-1 inline-block text-sm text-[color:var(--landing-ink)] underline underline-offset-4">
        {preview.linkLabel}
      </span>
    </Link>
  );
}

/** Extra link shown under the preview image, e.g. Integrations. */
function MegaMenuExtraLink({
  link,
  onNavigate,
}: {
  link: BrandNavChild;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={link.href}
      role="menuitem"
      onClick={onNavigate}
      className="landing-focus group block border-t border-[color:var(--landing-border)] pt-4 lg:w-[17rem]"
    >
      <p className="landing-body text-[0.9375rem] text-[color:var(--landing-ink)]">{link.name}</p>
      {link.description ? (
        <p className="landing-body mt-0.5 text-xs leading-snug text-[color:var(--landing-ledger-ink)]">
          {link.description}
        </p>
      ) : null}
      <span className="landing-body mt-1 inline-block text-sm text-[color:var(--landing-ink)] underline underline-offset-4">
        Explore integrations
      </span>
    </Link>
  );
}

/** Full-width panel aligned to the header content edges, opened from the nav. */
function MegaMenuPanel({
  item,
  open,
  pathname,
  onNavigate,
}: {
  item: MenuItem;
  open: boolean;
  pathname: string;
  onNavigate: () => void;
}) {
  const columns = item.preview ? item.sections : [...item.sections, ...(item.featured ?? [])];

  return (
    <div
      className={cn(
        "absolute inset-x-[30px] top-full z-50 hidden pt-1 transition-[opacity,transform,visibility] duration-200 ease-out sm:inset-x-[42px] lg:block",
        open
          ? "visible translate-y-0 opacity-100"
          : "pointer-events-none invisible translate-y-2 opacity-0",
      )}
    >
      <div
        role="menu"
        aria-label={item.name}
        className="flex gap-8 rounded-lg border border-[color:var(--landing-border)] bg-white p-8 shadow-[0_28px_80px_-36px_rgba(31,42,36,0.45)]"
      >
        <div className="flex min-w-0 flex-1 gap-6">
          {columns.map((section) => (
            <MegaMenuColumn
              key={section.title}
              section={section}
              pathname={pathname}
              onNavigate={onNavigate}
            />
          ))}
        </div>
        {item.preview ? (
          <div className="flex shrink-0 flex-col gap-5">
            <MegaMenuPreview preview={item.preview} onNavigate={onNavigate} />
            {item.topLink ? (
              <MegaMenuExtraLink link={item.topLink} onNavigate={onNavigate} />
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function DesktopNavMenu({
  item,
  pathname,
  open,
  onOpen,
  onHero = false,
}: {
  item: MenuItem;
  pathname: string;
  open: boolean;
  onOpen: () => void;
  onHero?: boolean;
}) {
  const active = isItemActive(pathname, item);

  return (
    <Link
      href={item.href}
      onMouseEnter={onOpen}
      onFocus={onOpen}
      className={cn(
        "landing-focus inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 transition-colors",
        onHero
          ? "text-white hover:bg-white/15"
          : "text-[color:var(--landing-ledger-ink)] hover:bg-white hover:text-[color:var(--landing-ink)]",
        (open || active) &&
          (onHero ? "bg-white/15" : "bg-white text-[color:var(--landing-ink)]"),
      )}
      aria-haspopup="menu"
      aria-expanded={open}
    >
      {item.name}
      <ChevronDown
        className={cn(
          "size-3.5 opacity-60 transition-transform duration-300",
          open && "rotate-180",
        )}
        aria-hidden="true"
      />
    </Link>
  );
}

function MobileNavMenu({
  item,
  pathname,
  onNavigate,
}: {
  item: Extract<BrandNavItem, { kind: "menu" }>;
  pathname: string;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState(() => isItemActive(pathname, item));
  const groups = [...item.sections, ...(item.featured ?? [])];

  return (
    <div className="border-b border-[color:var(--landing-border)] last:border-b-0">
      <button
        type="button"
        className="landing-focus flex w-full items-center justify-between px-2 py-3 text-left text-sm font-semibold text-[color:var(--landing-ink)]"
        aria-expanded={expanded}
        onClick={() => setExpanded((open) => !open)}
      >
        {item.name}
        <ChevronDown
          className={cn(
            "size-4 text-[color:var(--landing-ledger-ink)] transition-transform duration-200",
            expanded && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>
      {expanded ? (
        <div className="space-y-4 pb-3 pl-2">
          {groups.map((section) => (
            <div key={section.title}>
              <p className="px-3 text-xs font-medium text-[color:var(--landing-ledger-ink)]">
                {section.title}
              </p>
              <div className="mt-1 space-y-1">
                {section.items.map((child) => (
                  <Link
                    key={`${item.name}-${section.title}-${child.href}-${child.name}`}
                    href={child.href}
                    className={cn(
                      "landing-focus block rounded-md px-3 py-2.5",
                      isPathActive(pathname, child.href)
                        ? "bg-[color:var(--landing-warm)]"
                        : "hover:bg-[color:var(--landing-warm)]",
                    )}
                    onClick={onNavigate}
                  >
                    <span className="block text-sm font-semibold text-[color:var(--landing-ink)]">
                      {child.name}
                    </span>
                    {child.description ? (
                      <span className="mt-0.5 block text-xs leading-snug text-[color:var(--landing-ledger-ink)]">
                        {child.description}
                      </span>
                    ) : null}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function Navigation({ pathname }: { pathname: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const { scrollY } = useScroll();
  // Pages that open on a dark hero, where the header starts out transparent.
  const darkHeroPaths: string[] = [
    ROUTES.home,
    ROUTES.solutionsOutpatient,
    ROUTES.solutionsTheatre,
  ];
  const hasDarkHero = darkHeroPaths.includes(pathname.replace(/(.)\/$/, "$1"));
  const isGlass = !hasDarkHero || isScrolled || isOpen || openMenu !== null;
  const onHero = !isGlass;

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 12);
  });

  return (
    <nav
      onMouseLeave={() => setOpenMenu(null)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpenMenu(null);
      }}
      className={cn(
        "fixed top-0 z-50 w-full transition-[background-color,backdrop-filter] duration-300",
        isGlass
          ? "bg-white"
          : "bg-transparent",
      )}
    >
      <div className="px-[30px] py-5 sm:px-[42px]">
        <div className="grid h-12 grid-cols-[auto_1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
          <LandingLogo
            className="justify-self-start"
            priority
            showWordmark
            tone={onHero ? "inverse" : "default"}
            imageClassName={cn(
              "h-9 w-auto sm:h-10",
              onHero && "brightness-0 invert",
            )}
          />

          <div
            className={cn(
              "hidden items-center justify-center gap-1 rounded-lg p-1 text-sm font-medium lg:flex",
              onHero
                ? "bg-white/15 backdrop-blur-md"
                : "bg-[color:var(--landing-warm)]",
            )}
          >
            {BRAND_NAV_ITEMS.map((item) => {
              if (item.kind === "menu") {
                return (
                  <DesktopNavMenu
                    key={item.name}
                    item={item}
                    pathname={pathname}
                    open={openMenu === item.name}
                    onOpen={() => setOpenMenu(item.name)}
                    onHero={onHero}
                  />
                );
              }

              const active = isPathActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setOpenMenu(null)}
                  className={cn(
                    "landing-focus rounded-md px-3.5 py-2 transition-colors",
                    onHero
                      ? cn("text-white hover:bg-white/15", active && "bg-white/15")
                      : active
                        ? "bg-white text-[color:var(--landing-ink)]"
                        : "text-[color:var(--landing-ledger-ink)] hover:bg-white hover:text-[color:var(--landing-ink)]",
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          <div className="hidden items-center justify-self-end gap-2 lg:flex">
            <Link
              href={appHref(ROUTES.auth)}
              className={cn(
                "landing-focus inline-flex min-h-10 items-center justify-center rounded-md px-4 py-2 text-sm font-semibold transition-colors",
                onHero
                  ? "text-white hover:bg-white/15"
                  : "text-[color:var(--landing-ledger-ink)] hover:bg-[color:var(--landing-warm)] hover:text-[color:var(--landing-ink)]",
              )}
            >
              Sign in
            </Link>
            <Link
              href={ROUTES.contacts}
              className="landing-focus landing-btn-primary inline-flex min-h-10 items-center justify-center rounded-md px-5 py-2 text-sm font-semibold"
            >
              Book a demo
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className={cn(
              "landing-focus flex size-10 items-center justify-center justify-self-end rounded-md transition-colors lg:hidden",
              onHero
                ? "bg-white/15 text-white hover:bg-white/25"
                : "bg-white/80 text-[color:var(--landing-ink)] hover:bg-[color:var(--landing-warm)]",
            )}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <X className="size-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="size-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {BRAND_NAV_ITEMS.map((item) =>
        item.kind === "menu" ? (
          <MegaMenuPanel
            key={item.name}
            item={item}
            open={openMenu === item.name}
            pathname={pathname}
            onNavigate={() => setOpenMenu(null)}
          />
        ) : null,
      )}

      {isOpen ? (
        <div className="absolute left-0 right-0 top-[5.5rem] border-t border-[color:var(--landing-border)] bg-white/95 backdrop-blur-xl lg:hidden">
          <div className="px-[30px] py-3 sm:px-[42px]">
            <div className="space-y-0">
              {BRAND_NAV_ITEMS.map((item) => {
                if (item.kind === "menu") {
                  return (
                    <MobileNavMenu
                      key={item.name}
                      item={item}
                      pathname={pathname}
                      onNavigate={() => setIsOpen(false)}
                    />
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "landing-focus block border-b border-[color:var(--landing-border)] px-2 py-3 text-sm font-semibold last:border-b-0",
                      isPathActive(pathname, item.href)
                        ? "text-[color:var(--landing-ink)]"
                        : "text-[color:var(--landing-ledger-ink)]",
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>

            <div className="flex flex-col gap-2 border-t border-[color:var(--landing-border)] pt-4">
              <Link
                href={appHref(ROUTES.auth)}
                className="landing-focus inline-flex min-h-11 items-center justify-center rounded-md px-5 py-2.5 text-center text-sm font-semibold text-[color:var(--landing-ledger-ink)] transition-colors hover:bg-[color:var(--landing-warm)]"
                onClick={() => setIsOpen(false)}
              >
                Sign In
              </Link>
              <Link
                href={ROUTES.contacts}
                className="landing-focus landing-btn-primary inline-flex min-h-11 items-center justify-center rounded-md px-5 py-2.5 text-center text-sm font-semibold"
                onClick={() => setIsOpen(false)}
              >
                Book a demo
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
