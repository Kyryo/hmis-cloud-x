import type { AnchorHTMLAttributes, ReactNode } from "react";

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children?: ReactNode;
  /** Accepted for Next.js compatibility. Astro handles prefetching itself. */
  prefetch?: boolean;
  scroll?: boolean;
};

/** Plain anchor with the Next.js `Link` API the brand components use. */
export default function Link({ href, prefetch: _prefetch, scroll: _scroll, ...rest }: LinkProps) {
  return <a href={href} {...rest} />;
}
