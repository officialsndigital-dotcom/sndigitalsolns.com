import Link from "next/link";
import { AtAGlance, CtaBand, PageHero } from "@/components/blocks";
import { pageMetadata } from "@/components/seo";
import { Arrow, Section } from "@/components/ui";

export const metadata = pageMetadata({ title: "Resources: Guides, Free Tools and FAQs", description: "Practical guides on software, marketing and PR, free planning calculators, and answers to the questions buyers ask S N Digital Solns most often.", path: "/resources/" });

const items = [
  { href: "/blog/", title: "Blog", text: "Practical articles on development, marketing and PR." },
  { href: "/free-tools/", title: "Free tools", text: "Calculators for planning pipeline and growth." },
  { href: "/resources/faqs/", title: "FAQs", text: "Answers to the questions we hear most." },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Resources", href: "/resources/" }]} eyebrow="Resources" title="Resources" lead="Guides, tools and answers to help you plan your next step." />
      <AtAGlance
        question="What will you find here?"
        answer="The resources section is a free library from S N Digital Solns: practical blog guides on buying and running software, marketing and PR, calculators that turn a revenue goal into the activity needed to reach it, and straight answers to the questions buyers ask us most often."
        facts={["New blog guides published every day", "Free calculators with no sign-up needed to see results", "FAQs covering pricing, timelines, ownership and process", "Written by the team that delivers the work"]}
      />
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {items.map((i) => (
            <Link key={i.href} href={i.href} className="group rounded-[var(--radius-card)] border border-line bg-white p-6 hover:border-navy-600">
              <h2 className="text-xl font-extrabold text-navy-900">{i.title}</h2>
              <p className="mt-2 text-muted">{i.text}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-navy-700 group-hover:text-amber-600">
                Open <Arrow />
              </span>
            </Link>
          ))}
        </div>
      </Section>
      <CtaBand title="Prefer to talk it through?" />
    </>
  );
}
