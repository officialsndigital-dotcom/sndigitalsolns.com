import { notFound } from "next/navigation";
import { Byline } from "@/components/Byline";
import { AtAGlance, CtaBand, PageHero } from "@/components/blocks";
import { Section } from "@/components/ui";
import { getAuthor } from "@/content/authors";
import { RelatedPosts } from "@/components/RelatedPosts";
import { JsonLd, pageMetadata } from "@/components/seo";
import { site } from "@/lib/site";
import { getPost, getPosts } from "@/lib/wp/posts";
import { blogSeo, withHeadingIds } from "@/lib/wp/seo-meta";

export async function generateStaticParams() {
  // The most recent posts are prerendered; older ones are generated on request,
  // so this stays a fixed build cost however large the archive grows.
  const posts = await getPosts(100);
  // At least one param is required; an unknown slug simply 404s.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "welcome" }];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const p = await getPost((await params).slug);
  // notFound() here, not just in the page, so an unknown slug is a 404 rather
  // than a 200 carrying the generic site title.
  if (!p) notFound();
  const seo = blogSeo(p);
  const meta = pageMetadata({ title: seo.title, description: seo.description, path: `/blog/${p.slug}/` });
  return seo.absoluteTitle ? { ...meta, title: { absolute: seo.title } } : meta;
}

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const p = await getPost((await params).slug);
  if (!p) notFound();
  const author = getAuthor(p.authorId);
  const seo = blogSeo(p);
  const { html, headings } = withHeadingIds(p.content);
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Blog", href: "/blog/" },
          { name: p.title, href: `/blog/${p.slug}/` },
        ]}
        eyebrow={`${p.categories[0] ?? "Article"} · ${fmt(p.date)}`}
        title={p.title}
        lead={p.excerpt}
      />
      <AtAGlance question="The short answer" answer={seo.description} toc={headings.length >= 3 ? headings : undefined} />
      <article className="container-site py-12 md:py-16">
        <Byline author={author} published={p.date} modified={p.modified} />
        {/* WordPress content is authored by the company's own editors. */}
        <div className="prose-site mx-auto mt-8 max-w-3xl text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: html }} />
      </article>
      <Section tone="mist">
        <RelatedPosts categories={p.categories} excludeSlug={p.slug} />
      </Section>
      <CtaBand title="Want help putting this into practice?" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.title,
          description: seo.description,
          datePublished: p.date,
          dateModified: p.modified,
          image: p.image?.url,
          author:
            author.type === "Person"
              ? { "@type": "Person", name: author.name, jobTitle: author.role, url: author.url }
              : { "@id": `${site.url}/#organization` },
          publisher: { "@id": `${site.url}/#organization` },
          mainEntityOfPage: `${site.url}/blog/${p.slug}/`,
        }}
      />
    </>
  );
}
