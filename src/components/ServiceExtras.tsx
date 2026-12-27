import Image from "next/image";
import Link from "next/link";
import { hostOf, portfolio } from "@/content/portfolio";
import type { ServiceSection } from "@/content/types";
import { Arrow, CheckList, Section, SectionHead } from "./ui";

type Tone = "white" | "mist" | "navy";

/** Extra content sections defined on a service (types of work, what is included, platforms...). */
export function ServiceSections({ sections, startTone = "white" }: { sections: ServiceSection[]; startTone?: "white" | "mist" }) {
  return (
    <>
      {sections.map((s, n) => {
        const tone: Tone = n % 2 === 0 ? startTone : startTone === "white" ? "mist" : "white";
        return (
          <Section key={s.title} tone={tone}>
            <div id={s.id}>
              <SectionHead eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
              {s.points?.length ? <CheckList items={s.points} columns={s.points.length > 5 ? 2 : 1} /> : null}
              {s.table?.length ? <SimpleTable rows={s.table} /> : null}
            </div>
          </Section>
        );
      })}
    </>
  );
}

export function SimpleTable({ rows }: { rows: string[][] }) {
  const [head, ...body] = rows;
  return (
    <div className="mt-6 overflow-x-auto rounded-[var(--radius-card)] border border-line bg-white">
      <table className={`w-full text-left text-sm md:text-base ${head.length > 2 ? "min-w-[560px]" : ""}`}>
        <thead className="bg-mist">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-extrabold text-navy-900">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((r) => (
            <tr key={r.join("|")} className="border-t border-line align-top">
              {r.map((c, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-4 py-3 font-bold text-navy-900">
                    {c}
                  </th>
                ) : (
                  <td key={i} className="px-4 py-3 leading-relaxed text-muted">
                    {c}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ReportingAndFit({ reporting, rightFor, name, tone }: { reporting?: { intro: string; points: string[] }; rightFor?: string[]; name: string; tone: "white" | "mist" }) {
  if (!reporting && !rightFor?.length) return null;
  return (
    <Section tone={tone}>
      <div className="grid gap-12 lg:grid-cols-2">
        {reporting && (
          <div>
            <SectionHead eyebrow="Reporting" title={`How is ${name} progress reported?`} intro={reporting.intro} />
            <CheckList items={reporting.points} />
          </div>
        )}
        {rightFor?.length ? (
          <div>
            <SectionHead eyebrow="Is it right for you?" title={`${name.charAt(0).toUpperCase()}${name.slice(1)} is right for you if`} />
            <CheckList items={rightFor} />
          </div>
        ) : null}
      </div>
    </Section>
  );
}

/**
 * Live websites from the development portfolio. Only https sites are shown,
 * because a browser warns on http-only links.
 */
export function PortfolioStrip({ category, limit = 6, title = "Live websites we have built" }: { category?: string; limit?: number; title?: string }) {
  const items = portfolio.filter((p) => p.url.startsWith("https://") && (!category || p.category === category)).slice(0, limit);
  if (!items.length) return null;
  return (
    <div>
      <SectionHead eyebrow="Our work" title={title} intro="Each screenshot opens the live site, so you can check the work yourself." />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener nofollow" data-track="portfolio_click" className="block overflow-hidden rounded-[var(--radius-card)] border border-line bg-white hover:border-navy-600">
              <Image
                loading="lazy"
                src={s.shot}
                alt={`Home page of ${hostOf(s.url)}, a ${s.category.toLowerCase()} website built by S N Digital Solns`}
                width={800}
                height={374}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="aspect-[800/374] w-full border-b border-line object-cover object-top"
              />
              <span className="block break-all p-4 text-sm font-bold text-navy-800">
                {hostOf(s.url)} <span className="font-normal text-muted">· {s.category}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-6">
        <Link href="/portfolio/" className="inline-flex items-center gap-1.5 font-bold text-navy-700 hover:text-amber-600">
          See the full portfolio <Arrow />
        </Link>
      </p>
    </div>
  );
}

export function LocalPageLinks({ links }: { links: { href: string; label: string }[] }) {
  if (!links.length) return null;
  return (
    <div className="flex flex-wrap items-center gap-3">
      <p className="font-bold text-navy-900">Based in Mumbai or Navi Mumbai?</p>
      {links.map((l) => (
        <Link key={l.href} href={l.href} className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-bold text-navy-800 hover:border-navy-600">
          {l.label} <Arrow />
        </Link>
      ))}
    </div>
  );
}
