import type { PublicBlogTipTapDoc } from "@/features/brand/blog/types";
import { renderPublicBlogPostHtml } from "@/features/brand/blog/utils/render-post-html";

type PublicBlogProseProps = {
  body?: PublicBlogTipTapDoc | null;
};

export function PublicBlogProse({ body }: PublicBlogProseProps) {
  const html = renderPublicBlogPostHtml(body);

  if (!html) {
    return (
      <p className="landing-body text-base leading-[1.75] text-[color:var(--landing-ledger-ink)]">
        This post has no body yet.
      </p>
    );
  }

  return (
    <div
      className="public-blog-prose"
      // TipTap escapes text and drops unknown markup from the stored document.
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
