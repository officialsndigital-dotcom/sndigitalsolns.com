import Link from "next/link";
import { notFound } from "next/navigation";
import { AtAGlance, CtaBand, PageHero, ProcessSteps, RelatedCaseStudies, RelatedServices, StatsStrip } from "@/components/blocks";
import { FaqSection, JsonLd, pageMetadata } from "@/components/seo";
import { PortfolioStrip } from "@/components/ServiceExtras";
import { Arrow, CheckList, Section, SectionHead } from "@/components/ui";
import { getLocalService, localPath, localServices, localServicesFor } from "@/content/local-services";
import { getLocation } from "@/content/locations";
import { getServiceByKey } from "@/content/services";
import { companyFacts, CTA, offices, site } from "@/lib/site";

export function generateStaticParams() {
  return localServices.map((l) => ({ slug: l.city, service: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/locations/[slug]/[service]">) {
  const { slug, service } = await params;
  const l = getLocalService(slug, service);
  if (!l) return {};
  return pageMetadata({ title: l.metaTitle, description: l.metaDescription, path: localPath(l) });
}

export default async function LocalServicePage({ params }: PageProps<"/locations/[slug]/[service]">) {
  const { slug, service } = await params;
  const l = getLocalService(slug, service);
  const loc = getLocation(slug);
  const s = l && getServiceByKey(l.serviceKey);
  if (!l || !loc || !s) notFound();
  const hq = offices[0];
  const url = `${site.url}${localPath(l)}`;
  const siblings = localServicesFor(l.city).filter((x) => x.slug !== l.slug);
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Locations", href: "/locations/" },
          { name: loc.city, href: `/locations/${loc.slug}/` },
          { name: l.h1, href: localPath(l) },
        ]}
        eyebrow={`${loc.city}, ${loc.country}`}
        title={l.h1}
        lead={l.intro}
        primary={{ href: `/book-consultation/?service=${s.slug}&location=${loc.slug}`, label: CTA.consultation }}
        secondary={{ href: s.vertical === "development" ? "/portfolio/" : "/case-studies/", label: CTA.work }}
      >
        <p className="mt-6 text-sm text-navy-100">{loc.presence}</p>
      </PageHero>

      <AtAGlance question={`Who is ${site.shortName}, and what does it do in ${loc.city}?`} answer={l.answer} facts={companyFacts} />

      <Section>
        <StatsStrip />
      </Section>

      <Section tone="mist">
        <SectionHead eyebrow={loc.city} title={`What is different about ${s.short} for ${loc.city} businesses?`} />
        <div className="grid gap-5 md:grid-cols-2">
          {l.localContext.map((c) => (
            <div key={c.title} className="rounded-[var(--radius-card)] border border-line bg-white p-6">
              <h3 className="text-lg font-extrabold">{c.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{c.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="What you get" title={`What is included when we handle ${s.short} for ${loc.city} businesses?`} intro={`${l.includes.length} parts, agreed with you before work starts:`} />
        <ProcessSteps steps={l.includes} />
      </Section>

      {l.portfolio && (
        <Section tone="mist">
          <PortfolioStrip category={l.portfolio === "all" ? undefined : l.portfolio} />
        </Section>
      )}

      {l.caseStudies?.length ? (
        <Section tone="mist">
          <RelatedCaseStudies slugs={l.caseStudies} />
        </Section>
      ) : null}

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Why S N Digital Solns" title={`Why work with a team in Navi Mumbai?`} />
            <CheckList items={l.whyLocal} />
          </div>
          <div>
            <address className="rounded-[var(--radius-card)] border border-line p-6 not-italic leading-relaxed">
              <p className="eyebrow">Visit us</p>
              <p className="mt-1 text-xl font-extrabold text-navy-900">
                {hq.name} {hq.kind.toLowerCase()}
              </p>
              {hq.lines.map((x) => (
                <span key={x} className="block text-muted">
                  {x}
                </span>
              ))}
              <span className="mt-2 block text-muted">Mon-Fri 10:00-18:00, Sat 10:00-14:00 IST</span>
              <a href={site.phoneHref} data-track="phone_click" className="mt-3 block font-bold text-navy-800">
                {site.phone}
              </a>
            </address>
            <p className="mt-6 text-sm text-muted">Areas we work with: {l.areas.join(", ")}.</p>
            <p className="mt-4">
              <Link href={`/${l.serviceKey}/`} className="inline-flex items-center gap-1.5 font-bold text-navy-700 hover:text-amber-600">
                Full details of our {s.name} service <Arrow />
              </Link>
            </p>
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <div className="mx-auto max-w-3xl">
          <FaqSection faqs={l.faqs} title={`${l.h1}: common questions`} />
        </div>
      </Section>

      {siblings.length > 0 && (
        <Section>
          <SectionHead eyebrow={`More in ${loc.city}`} title={`Other services for ${loc.city} businesses`} />
          <ul className="flex flex-wrap gap-3">
            {siblings.map((x) => (
              <li key={x.slug}>
                <Link href={localPath(x)} className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-bold text-navy-800 hover:border-navy-600">
                  {x.h1} <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section tone="mist">
        <RelatedServices keys={s.related} />
      </Section>

      <CtaBand title={`Talk to us about ${s.short} in ${loc.city}.`} text="Book a 30 minute consultation. We will tell you honestly whether and how we can help." />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: l.h1,
          serviceType: s.name,
          description: l.metaDescription,
          url,
          provider: { "@id": `${site.url}/#organization` },
          areaServed: { "@type": "City", name: loc.city, containedInPlace: { "@type": "State", name: loc.region } },
        }}
      />
    </>
  );
}
