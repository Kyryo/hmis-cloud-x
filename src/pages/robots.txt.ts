import type { APIRoute } from "astro";

import { siteConfig } from "@/constants/site";

const BLOCKED = [
  "/auth",
  "/signup",
  "/onboarding",
  "/overview",
  "/settings",
  "/platform-admin",
  "/api/",
  "/portal",
  "/employer-portal",
  "/design-review",
  "/unsubscribe",
] as const;

const NARROW_BLOCKED = ["/auth", "/signup", "/onboarding", "/api/", "/platform-admin"] as const;

function group(userAgent: string, disallow: readonly string[] = []) {
  return [
    `User-agent: ${userAgent}`,
    "Allow: /",
    ...disallow.map((path) => `Disallow: ${path}`),
  ].join("\n");
}

/** Crawl policy: allow search and AI retrieval bots, block app paths. */
export const GET: APIRoute = () => {
  const body = [
    group("*", BLOCKED),
    group("GPTBot", NARROW_BLOCKED),
    group("OAI-SearchBot"),
    group("ChatGPT-User"),
    group("ClaudeBot", NARROW_BLOCKED),
    group("Claude-SearchBot"),
    group("PerplexityBot"),
    group("Google-Extended"),
    `Host: ${siteConfig.url}`,
    `Sitemap: ${siteConfig.url}/sitemap.xml`,
  ].join("\n\n");

  return new Response(`${body}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
