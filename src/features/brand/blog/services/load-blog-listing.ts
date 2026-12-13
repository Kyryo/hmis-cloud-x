import {
  listPublicBlogCategories,
  listPublicBlogPosts,
} from "@/features/brand/blog/services/public-blog.server";
import type { PublicBlogCategory, PublicBlogPost } from "@/features/brand/blog/types";
import {
  PUBLIC_BLOG_PAGE_SIZE,
  categoryFromSearch,
  pageFromSearch,
} from "@/features/brand/blog/utils/format";

export type BlogListingData = {
  category: string;
  page: number;
  categories: PublicBlogCategory[];
  posts: PublicBlogPost[];
  total: number;
  featured: PublicBlogPost | null;
  errorMessage: string | null;
};

async function resolveFeatured(): Promise<PublicBlogPost | null> {
  const featured = await listPublicBlogPosts({ featured: true, pageSize: 1 });
  if (featured.items[0]) {
    return featured.items[0];
  }
  const latest = await listPublicBlogPosts({ page: 1, pageSize: 1 });
  return latest.items[0] ?? null;
}

/** Loads everything the blog listing needs from the backend, or an error message. */
export async function loadBlogListing(params: URLSearchParams): Promise<BlogListingData> {
  const category = categoryFromSearch(params.get("category") ?? undefined);
  const page = pageFromSearch(params.get("page") ?? undefined);
  const isUnfiltered = !category;

  try {
    const [categories, featured, list] = await Promise.all([
      listPublicBlogCategories(),
      isUnfiltered && page === 1 ? resolveFeatured() : Promise.resolve(null),
      listPublicBlogPosts({
        category: category || undefined,
        page,
        pageSize: PUBLIC_BLOG_PAGE_SIZE,
      }),
    ]);
    return { category, page, categories, posts: list.items, total: list.total, featured, errorMessage: null };
  } catch (error) {
    return {
      category,
      page,
      categories: [],
      posts: [],
      total: 0,
      featured: null,
      errorMessage: error instanceof Error ? error.message : "Could not load blog posts.",
    };
  }
}
