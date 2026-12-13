import type { APIRoute } from "astro";

import { ROUTES } from "@/constants/routes";
import { absoluteUrl, MARKETING_INDEX_PATHS } from "@/constants/site";
import { listIndexablePublicBlogPosts } from "@/features/brand/blog/services/public-blog.server";

export const prerender = false;

type Entry = { loc: string; lastmod: string; changefreq: string; priority: number };

function pageEntries(now: string): Entry[] {
  return MARKETING_INDEX_PATHS.map((path) => {
    const isHome = path === ROUTES.home;
    const isSolutions = path === ROUTES.solutions || path.startsWith("/products/");
    const isLegal = path === ROUTES.privacy || path === ROUTES.terms;
    return {
      loc: absoluteUrl(path),
      lastmod: now,
      changefreq: isHome ? "weekly" : isLegal ? "yearly" : "monthly",
      priority: isHome ? 1 : isSolutions ? 0.8 : path === ROUTES.blog ? 0.7 : 0.6,
    };
  });
}

export const GET: APIRoute = async () => {
  const now = new Date().toISOString();
  const entries = pageEntries(now);

  try {
    const posts = await listIndexablePublicBlogPosts();
    for (const post of posts) {
      entries.push({
        loc: absoluteUrl(ROUTES.blogPost(post.slug)),
        lastmod: new Date(post.updated_at || post.published_at || now).toISOString(),
        changefreq: "monthly",
        priority: 0.6,
      });
    }
  } catch (error) {
    // The static pages are still worth listing when the blog API is down.
    console.error("sitemap: could not load blog posts", error);
  }

  const urls = entries
    .map(
      (entry) =>
        `  <url><loc>${entry.loc}</loc><lastmod>${entry.lastmod}</lastmod><changefreq>${entry.changefreq}</changefreq><priority>${entry.priority}</priority></url>`,
    )
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    },
  );
};
