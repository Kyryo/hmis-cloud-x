import { siteConfig } from "@/constants/site";

/** Absolute URL of a page in the clinic app (sign in, sign up, and so on). */
export function appHref(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.appUrl}${normalized}`;
}

export function marketingHref(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalized}`;
}
