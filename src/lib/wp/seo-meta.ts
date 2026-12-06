// Pure helpers for blog post SEO metadata, kept out of posts.ts ("use cache")
// so the test runner can load them directly.

export const DESCRIPTION_MAX = 160;

/**
 * Shorten text to at most `max` characters without cutting a word in half.
 * Prefers ending at a full sentence when one ends in the second half of the
 * allowance; otherwise cuts at the last space and adds an ellipsis.
 */
export function trimToSentence(text: string, max = DESCRIPTION_MAX): string {
  const s = text.replace(/\s+/g, " ").replace(/\s*\[…\]\s*$/, "").trim();
  if (s.length <= max) return s;
  const head = s.slice(0, max);
  const sentenceEnd = Math.max(head.lastIndexOf(". "), head.lastIndexOf("? "), head.lastIndexOf("! "));
  if (sentenceEnd >= max / 2) return head.slice(0, sentenceEnd + 1);
  const space = head.slice(0, max - 1).lastIndexOf(" ");
  return head.slice(0, space > 0 ? space : max - 1).replace(/[,;:–—-]$/, "") + "…";
}

/**
 * Rank Math stores a literal title or description, or a template with
 * %variables%. A template can't be resolved here, so it is treated as unset
 * and the post falls back to its own title and excerpt.
 */
export function usableSeoField(value: string | undefined | null): string | undefined {
  const v = value?.trim();
  if (!v || /%[a-z_]+%/i.test(v)) return undefined;
  return v;
}

export type BlogSeo = { title: string; absoluteTitle: boolean; description: string };

/**
 * The title and description a blog post shows in search results. The Rank
 * Math fields win when set: they are written for the results page, so the
 * site-wide "| S N Digital Solns" suffix is not added to them again.
 */
export function blogSeo(p: { title: string; excerpt: string; seoTitle?: string; seoDescription?: string }): BlogSeo {
  const seoTitle = usableSeoField(p.seoTitle);
  const seoDescription = usableSeoField(p.seoDescription);
  return {
    title: seoTitle ?? p.title,
    absoluteTitle: Boolean(seoTitle),
    description: trimToSentence(seoDescription ?? p.excerpt),
  };
}

export type Heading = { id: string; text: string };

const slugify = (t: string) =>
  t.toLowerCase().replace(/&[a-z#0-9]+;/g, "").replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);

const stripTags = (h: string) =>
  h.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#8217;|&rsquo;/g, "\u2019").replace(/&#8211;|&ndash;/g, "\u2013").replace(/&nbsp;/g, " ").replace(/&[a-z#0-9]+;/g, "").trim();

/**
 * Give every <h2> in a post an id (unless it has one) and list them, for the
 * "In this article" contents at the top of the post.
 */
export function withHeadingIds(html: string): { html: string; headings: Heading[] } {
  const headings: Heading[] = [];
  const used = new Set<string>();
  const out = html.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/gi, (whole, attrs = "", inner: string) => {
    const text = stripTags(inner);
    const existing = /\sid="([^"]+)"/.exec(attrs)?.[1];
    let id = existing ?? (slugify(text) || "section");
    if (!existing) {
      let n = 2;
      const base = id;
      while (used.has(id)) id = `${base}-${n++}`;
    }
    used.add(id);
    headings.push({ id, text });
    return existing ? whole : `<h2${attrs} id="${id}">${inner}</h2>`;
  });
  return { html: out, headings };
}
