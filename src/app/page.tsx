import Link from "next/link";
import { AtAGlance, CtaBand, ServiceCard, StatsStrip } from "@/components/blocks";
import { FaqSection, JsonLd, localBusinessJsonLd, pageMetadata } from "@/components/seo";
import { Arrow, ButtonLink, CheckList, Section, SectionHead } from "@/components/ui";
import { publishedCaseStudies } from "@/content/case-studies";
import { industries } from "@/content/industries";
import { products } from "@/content/products";
import { getServiceByKey, servicesFor, verticals } from "@/content/services";
import type { Service, Vertical } from "@/content/types";
import { companyFacts, CTA, founder, markets, marketingFacts, marketingStats, offices, site } from "@/lib/site";
import { companyGraphic } from "@/lib/graphics";

export const metadata = pageMetadata({
  title: "Software Development, Digital Marketing & PR Company",
  description:
    "Software development, digital marketing and PR company in Navi Mumbai: websites, apps, SaaS, B2B lead generation and PR. 11+ years, 417+ websites built.",
  path: "/",
});

/** "a, b and c" */
const listOf = (items: string[]) => (items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items.at(-1)}` : (items[0] ?? ""));

const verticalOrder: Vertical[] = ["development", "marketing", "pr"];

const featured = [
  "development/website-development",
  "development/custom-software-development",
  "development/saas-development",
  "marketing/b2b-lead-generation",
  "marketing/performance-marketing",
  "pr/founder-thought-leadership",
]
  .map(getServiceByKey)
  .filter(Boolean) as Service[];

const faqs = [
  {
    q: "What does S N Digital Solns do?",
    a: "We build websites, software, SaaS products and business systems; we generate leads and sales opportunities through B2B outreach, paid media and SEO; and we build brand visibility through PR, founder branding and digital PR.",
  },
  {
    q: "Which countries do you work with?",
    a: `We are based in India and work with clients in markets including ${markets.join(", ")}.`,
  },
  {
    q: "Where is S N Digital Solns located?",
    a: `Our head office is in CBD Belapur, Navi Mumbai, India. We also have postal offices in ${offices
      .filter((o) => o.kind === "Postal office")
      .map((o) => o.name)
      .join(" and ")}, and we work with most clients remotely.`,
  },
  {
    q: "Which industries do you work with?",
    a: "We work across industries, with the most experience in education, real estate, jewellery and diamonds, ecommerce and retail, SaaS and technology, and IT services.",
  },
  {
    q: "Do you have your own software products?",
    a: "Yes. ACADMiN is our ERP for schools and colleges, and eRatna is our jewellery management software and diamond ERP. Both are built and supported by our own team.",
  },
  {
    q: "What happens in the 30 minute consultation?",
    a: "You tell us what you want to achieve. We ask a few questions and tell you honestly whether and how we can help, and what the next step would be. There is no obligation.",
  },
  {
    q: "Do you guarantee results?",
    a: "No. We do not guarantee leads, sales, rankings, coverage or awards. We agree realistic targets after understanding your business and report progress clearly.",
  },
];

export default function Home() {
  const proof = publishedCaseStudies.slice(0, 3);
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-navy-700/40 blur-3xl" />
        <div className="container-site relative grid gap-12 py-16 md:py-24 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow mb-4 block !text-amber-300">Software development, digital marketing &amp; PR company</p>
            {/* Capped and balanced so the headline breaks into even lines on a
                wide screen rather than leaving a short one trailing. */}
            <h1 className="max-w-[20ch] text-balance text-[2.3rem] font-extrabold leading-[1.16] tracking-tight md:text-6xl">
              We build the technology, generate the demand and build the credibility.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-100 md:text-xl">
              Software and website development, B2B lead generation and performance marketing, and PR, from one team with 11+ years of experience.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/book-consultation/" track="cta_click">
                {CTA.consultation}
              </ButtonLink>
              <ButtonLink href="/case-studies/" variant="light">
                {CTA.work}
              </ButtonLink>
            </div>
          </div>
          <ul className="grid gap-3">
            {verticalOrder.map((v) => (
              <li key={v}>
                <Link
                  href={`/${v}/`}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-white/15 bg-white/5 p-5 transition hover:border-amber-300 hover:bg-white/10"
                >
                  <span>
                    <span className="block text-sm font-bold uppercase tracking-wider text-amber-300">{verticals[v].name}</span>
                    <span className="mt-1 block text-lg font-bold">{verticals[v].line}</span>
                  </span>
                  <span className="text-amber-300 transition group-hover:translate-x-1">
                    <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AtAGlance
        question={`What does ${site.shortName} do?`}
        answer={`${site.name} is a software development, digital marketing and PR company founded in ${site.founded} by ${founder.name} and headquartered in Navi Mumbai. One team builds websites, apps and business software, generates B2B leads and sales through paid and organic marketing, and earns press coverage and recognition for its clients.`}
        facts={[...companyFacts, ...marketingFacts]}
        graphic={companyGraphic}
      />

      <Section>
        <StatsStrip />
      </Section>

      <Section tone="mist">
        <SectionHead eyebrow="What we do" title="Software development, digital marketing and PR from one partner" intro="Most businesses need technology, demand and credibility at the same time. We provide all three, so nothing gets lost between agencies." />
        <div className="grid gap-5 md:grid-cols-3">
          {verticalOrder.map((v) => (
            <div key={v} className="flex flex-col rounded-[var(--radius-card)] border border-line bg-white p-6">
              <p className="eyebrow">{verticals[v].name}</p>
              <h3 className="mt-2 text-xl font-extrabold text-navy-900">{verticals[v].headline}</h3>
              <ul className="mt-4 flex-1 space-y-1.5 text-[0.95rem]">
                {servicesFor(v).map((s) => (
                  <li key={s.slug}>
                    <Link href={`/${v}/${s.slug}/`} className="text-muted hover:text-navy-800">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={`/${v}/`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-navy-700 hover:text-amber-600">
                All {verticals[v].name.toLowerCase()} services <Arrow />
              </Link>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Popular services" title="Where most clients start" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((s) => (
            <ServiceCard key={`${s.vertical}/${s.slug}`} service={s} />
          ))}
        </div>
      </Section>

      <Section tone="navy">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <p className="eyebrow mb-3 !text-amber-300">Marketing results</p>
            <h2 className="text-2xl font-extrabold md:text-4xl">Revenue our campaigns have generated for clients</h2>
            <p className="mt-4 text-lg text-navy-100">Figures supplied by the company from client ad and store dashboards. Individual results vary.</p>
            <div className="mt-8">
              <StatsStrip items={marketingStats} tone="dark" />
            </div>
          </div>
          <div className="grid gap-4">
            {proof.map((c) => (
              <Link key={c.slug} href={`/case-studies/${c.slug}/`} className="group rounded-xl border border-white/15 bg-white/5 p-5 hover:border-amber-300">
                <p className="text-sm text-amber-300">{c.industry}</p>
                <p className="mt-1 text-lg font-bold">{c.title}</p>
              </Link>
            ))}
            <ButtonLink href="/case-studies/" variant="light" className="justify-self-start">
              All case studies <Arrow />
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHead eyebrow="Our products" title="Software we build and run ourselves" intro="Building our own SaaS products keeps us honest about what it takes to design, ship and support software." />
        <div className="grid gap-5 md:grid-cols-2">
          {products.map((p) => (
            <Link key={p.slug} href={`/products/${p.slug}/`} className="group flex flex-col rounded-[var(--radius-card)] border border-line bg-white p-7 hover:border-navy-600 hover:shadow-lg">
              <p className="eyebrow">{p.category}</p>
              <h3 className="mt-2 text-2xl font-extrabold text-navy-900">{p.name}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted">{p.hero}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-navy-700 group-hover:text-amber-600">
                Explore {p.name} <Arrow />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Industries" title="Industries we know well" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <Link key={i.slug} href={`/industries/${i.slug}/`} className="group flex items-center justify-between rounded-xl border border-line p-5 font-bold text-navy-900 hover:border-navy-600">
              {i.name}
              <span className="text-navy-600 group-hover:text-amber-600">
                <Arrow />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="mist">
        <SectionHead eyebrow="Why S N Digital Solns" title="Built for businesses that want accountable partners" />
        <CheckList
          columns={2}
          items={[
            "11+ years of development experience and 72 technology professionals.",
            "417+ websites and 74+ applications developed, for 580+ clients.",
            "Our own SaaS products, ACADMiN and eRatna, built and supported in-house.",
            "Clients in India, the Middle East, North America, Europe and beyond.",
            "Every figure on this site comes from a dashboard we can show you.",
            "Clear reporting, and no promises we cannot keep.",
          ]}
        />
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <SectionHead
            className="!mb-0"
            eyebrow={`About ${site.shortName}`}
            title="A software development, digital marketing and PR company in Navi Mumbai"
          />
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              {site.name} is headquartered in CBD Belapur, Navi Mumbai. Our development team brings 11+ years of experience and 72 technology
              professionals, and has delivered 417+ websites and 74+ applications for 580+ clients in India and in markets including {listOf([...markets])}.
            </p>
            <p>
              <strong className="text-navy-900">Software development.</strong> We design and build websites and online stores, custom software, web and mobile
              applications, SaaS products, CRM and ERP systems, AI automation and API integrations, with UI and UX design throughout. We also build and run
              our own software: ACADMiN, an ERP for schools and colleges, and eRatna, jewellery management software and a diamond ERP. Running our own
              products means we support what we ship, long after launch.
            </p>
            <p>
              <strong className="text-navy-900">Digital marketing.</strong> Our marketing team runs B2B and LinkedIn lead generation, performance marketing
              on Google, Meta and LinkedIn, SEO and AEO, social media and content, CRM and marketing automation, and ecommerce growth. We measure the work on enquiries, meetings and revenue rather than clicks and impressions, and we report it plainly every month.
            </p>
            <p>
              <strong className="text-navy-900">PR.</strong> We build visibility and credibility through public relations, digital PR, founder and
              executive thought leadership, influencer marketing and awards submissions, planned alongside your marketing so that coverage, content and campaigns support each other.
            </p>
            <p>
              Because the three teams work together, one partner can build the website or software, bring in the demand and build the reputation that
              makes buyers trust you. If you only need one of the three, that is fine too. Start with a free 30 minute consultation and we will tell you
              honestly whether and how we can help.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <div className="grid gap-8 rounded-2xl border border-line bg-white p-8 md:grid-cols-[1.4fr_1fr] md:items-center md:p-10">
          <div>
            <p className="eyebrow mb-2">Free tool</p>
            <h2 className="text-2xl font-extrabold md:text-3xl">How many leads do you need to hit your revenue target?</h2>
            <p className="mt-3 text-lg text-muted">
              The B2B Pipeline & Revenue Calculator works backwards from your target to the prospects, replies, meetings and opportunities you need, and shows where your funnel leaks.
            </p>
          </div>
          <ButtonLink href="/free-tools/b2b-pipeline-revenue-calculator/" track="tool_open" className="md:justify-self-end">
            Use the free calculator <Arrow />
          </ButtonLink>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <FaqSection faqs={faqs} />
        </div>
      </Section>

      <JsonLd data={localBusinessJsonLd} />
      <CtaBand title="Tell us what you want to achieve." text="Book a 30 minute consultation. We will tell you honestly whether and how we can help." />
    </>
  );
}
