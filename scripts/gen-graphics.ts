/**
 * Generates explanatory SVG graphics for pages from the site's own content
 * (service deliverables + process, product modules, location services, vertical service maps).
 * No figures are invented: every word comes from src/content.
 * Run: node -e "require('jiti')(process.cwd())('./scripts/gen-graphics.ts')"
 */
import fs from "node:fs";
import path from "node:path";
import { services, servicesFor, verticals } from "../src/content/services";
import { products } from "../src/content/products";
import { locations } from "../src/content/locations";
import type { Step, Vertical } from "../src/content/types";

const OUT = path.join(process.cwd(), "public", "graphics");
const W = 1200;
const H = 675;
const NAVY = "#172d60";
const NAVY9 = "#10214a";
const NAVY1 = "#e6ebf5";
const NAVY05 = "#f3f6fb";
const AMBER = "#eaa225";
const INK = "#1f2937";
const MUTED = "#4b5563";
const FONT = "Inter, 'Segoe UI', Helvetica, Arial, sans-serif";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Approximate word wrap by character budget. */
function wrap(text: string, max: number, maxLines = 3): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > max && cur) {
      lines.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  }
  if (cur) lines.push(cur);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = kept[maxLines - 1].replace(/[\s,;:]*\S*$/, "") + "…";
    return kept;
  }
  return lines;
}

function textLines(lines: string[], x: number, y: number, size: number, opts: { fill?: string; weight?: number; lh?: number; anchor?: string } = {}) {
  const lh = opts.lh ?? Math.round(size * 1.3);
  return lines
    .map(
      (l, i) =>
        `<text x="${x}" y="${y + i * lh}" font-size="${size}" font-weight="${opts.weight ?? 400}" fill="${opts.fill ?? INK}"${opts.anchor ? ` text-anchor="${opts.anchor}"` : ""}>${esc(l)}</text>`,
    )
    .join("");
}

function frame(title: string, eyebrow: string, body: string, alt: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t d" font-family="${FONT}">
<title id="t">${esc(title)}</title><desc id="d">${esc(alt)}</desc>
<rect width="${W}" height="${H}" fill="#ffffff"/>
<rect width="${W}" height="128" fill="${NAVY}"/>
<rect x="0" y="128" width="${W}" height="6" fill="${AMBER}"/>
<text x="56" y="54" font-size="18" font-weight="700" letter-spacing="2" fill="${AMBER}">${esc(eyebrow.toUpperCase())}</text>
${textLines(wrap(title, 62, 1), 56, 96, 34, { fill: "#ffffff", weight: 700 })}
${body}
<text x="${W - 56}" y="${H - 24}" font-size="16" font-weight="700" fill="${NAVY}" text-anchor="end">S N Digital Solns</text>
</svg>
`;
}

function processRow(steps: Step[], y: number, label = "How the work runs") {
  const n = steps.length;
  const gap = 10;
  const x0 = 56;
  const w = (W - 112 - gap * (n - 1)) / n;
  let s = `<text x="${x0}" y="${y - 16}" font-size="16" font-weight="700" letter-spacing="1.5" fill="${MUTED}">${esc(label.toUpperCase())}</text>`;
  steps.forEach((st, i) => {
    const x = x0 + i * (w + gap);
    const tip = i < n - 1 ? 14 : 0;
    s += `<path d="M${x} ${y} h${w - tip} l${tip} 32 l-${tip} 32 h-${w - tip} ${i ? `l14 -32 z` : "z"}" fill="${i % 2 ? NAVY9 : NAVY}"/>`;
    s += `<text x="${x + w / 2 + (i ? 6 : 0)}" y="${y + 30}" font-size="14" font-weight="700" fill="${AMBER}" text-anchor="middle">${i + 1}</text>`;
    s += `<text x="${x + w / 2 + (i ? 6 : 0)}" y="${y + 50}" font-size="16" font-weight="700" fill="#ffffff" text-anchor="middle">${esc(st.title)}</text>`;
  });
  return s;
}

function checklist(items: string[], x: number, y: number, colW: number, cols: number, rowH: number, size = 19) {
  const chars = Math.floor(colW / (size * 0.52));
  return items
    .map((it, i) => {
      const cx = x + (i % cols) * colW;
      const cy = y + Math.floor(i / cols) * rowH;
      return `<circle cx="${cx + 11}" cy="${cy - 6}" r="11" fill="${AMBER}"/><path d="M${cx + 6} ${cy - 6} l4 4 l7 -8" stroke="${NAVY}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${textLines(wrap(it, chars - 3, 2), cx + 34, cy, size, { lh: 24 })}`;
    })
    .join("");
}

function write(rel: string, svg: string) {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, svg);
}

const vertProcess: Record<Vertical, Step[]> = {} as Record<Vertical, Step[]>;
for (const s of services) vertProcess[s.vertical] ??= s.process;

// 1. One graphic per service: deliverables + process.
for (const s of services) {
  const items = s.deliverables.slice(0, 8);
  const title = `${s.name}: what you get`;
  const alt = `${s.name} at S N Digital Solns. Deliverables: ${items.join("; ")}. Process: ${s.process.map((p) => p.title).join(", ")}.`;
  const body =
    `<text x="56" y="184" font-size="16" font-weight="700" letter-spacing="1.5" fill="${MUTED}">DELIVERABLES</text>` +
    checklist(items, 56, 226, 544, 2, 76) +
    processRow(s.process, 556);
  write(`services/${s.vertical}-${s.slug}.svg`, frame(title, `${verticals[s.vertical].name} service`, body, alt));
}

// 2. Vertical hub maps.
for (const v of Object.keys(verticals) as Vertical[]) {
  const list = servicesFor(v);
  const cols = list.length > 6 ? 3 : 2;
  const colW = (W - 112) / cols;
  const rows = Math.ceil(list.length / cols);
  const rowH = Math.min(90, 310 / rows);
  let body = `<text x="56" y="184" font-size="16" font-weight="700" letter-spacing="1.5" fill="${MUTED}">${list.length} SERVICES</text>`;
  list.forEach((s, i) => {
    const x = 56 + (i % cols) * colW;
    const y = 204 + Math.floor(i / cols) * rowH;
    body += `<rect x="${x}" y="${y}" width="${colW - 16}" height="${rowH - 12}" rx="10" fill="${NAVY05}" stroke="${NAVY1}"/>`;
    body += `<rect x="${x}" y="${y}" width="6" height="${rowH - 12}" rx="3" fill="${AMBER}"/>`;
    body += textLines([s.short], x + 22, y + 30, 19, { weight: 700, fill: NAVY });
    body += textLines(wrap(s.summary, Math.floor((colW - 50) / 7.4), 1), x + 22, y + 56, 15, { fill: MUTED });
  });
  body += processRow(vertProcess[v], 566);
  const title = `${verticals[v].name} services at S N Digital Solns`;
  write(`hubs/${v}.svg`, frame(title, verticals[v].line, body, `${title}: ${list.map((s) => s.short).join(", ")}. Process: ${vertProcess[v].map((p) => p.title).join(", ")}.`));
}

// 3. Product module maps.
for (const p of products) {
  const groups = p.modules.slice(0, 6);
  const cols = 3;
  const colW = (W - 112) / cols;
  const boxH = 228;
  let body = "";
  groups.forEach((g, i) => {
    const x = 56 + (i % cols) * colW;
    const y = 160 + Math.floor(i / cols) * (boxH + 14);
    body += `<rect x="${x}" y="${y}" width="${colW - 16}" height="${boxH}" rx="12" fill="${NAVY05}" stroke="${NAVY1}"/>`;
    body += `<rect x="${x}" y="${y}" width="${colW - 16}" height="44" rx="12" fill="${NAVY}"/><rect x="${x}" y="${y + 30}" width="${colW - 16}" height="14" fill="${NAVY}"/>`;
    body += textLines([g.group], x + 18, y + 29, 18, { weight: 700, fill: "#ffffff" });
    const items = g.items.slice(0, 6);
    let yy = y + 72;
    for (const it of items) {
      const ls = wrap(it, 38, 2);
      body += `<circle cx="${x + 24}" cy="${yy - 6}" r="4" fill="${AMBER}"/>` + textLines(ls, x + 38, yy, 16, { lh: 20 });
      yy += ls.length * 20 + 6;
    }
  });
  const title = `${p.name} modules at a glance`;
  write(`products/${p.slug}.svg`, frame(title, p.category, body, `${title}: ${groups.map((g) => `${g.group} (${g.items.join(", ")})`).join("; ")}.`));
}

// 4. Location pages: services offered there + how engagement works.
for (const l of locations) {
  const items = l.services.map((x) => services.find((s) => `${s.vertical}/${s.slug}` === x.key)?.name).filter(Boolean) as string[];
  const title = `Working with S N Digital Solns in ${l.city}`;
  const presence = l.hasOffice ? `Head office in CBD Belapur, Navi Mumbai` : `Served remotely from our Navi Mumbai head office, with calls at times that suit ${l.city}`;
  const body =
    `<rect x="56" y="160" width="${W - 112}" height="56" rx="10" fill="${NAVY05}" stroke="${NAVY1}"/>` +
    textLines([presence], 80, 196, 20, { weight: 700, fill: NAVY }) +
    `<text x="56" y="262" font-size="16" font-weight="700" letter-spacing="1.5" fill="${MUTED}">SERVICES FOR ${esc(l.city.toUpperCase())} BUSINESSES</text>` +
    checklist(items.slice(0, 8), 56, 304, 544, 2, 52) +
    processRow(vertProcess.development, 556, "How a project runs");
  write(`locations/${l.slug}.svg`, frame(title, `${l.region}, ${l.country}`, body, `${title}. ${presence}. Services: ${items.join(", ")}.`));
}

// 5. Company: three teams.
{
  const colW = (W - 112) / 3;
  let body = "";
  (Object.keys(verticals) as Vertical[]).forEach((v, i) => {
    const x = 56 + i * colW;
    const y = 166;
    const list = servicesFor(v);
    body += `<rect x="${x}" y="${y}" width="${colW - 20}" height="440" rx="14" fill="${NAVY05}" stroke="${NAVY1}"/>`;
    body += textLines([verticals[v].name], x + 24, y + 44, 26, { weight: 700, fill: NAVY });
    body += textLines([verticals[v].line], x + 24, y + 74, 17, { fill: AMBER, weight: 700 });
    list.slice(0, 10).forEach((s, j) => {
      body += `<circle cx="${x + 30}" cy="${y + 112 + j * 32}" r="4" fill="${AMBER}"/>` + textLines([s.short], x + 44, y + 118 + j * 32, 17);
    });
  });
  const alt = `S N Digital Solns has three teams: ${(Object.keys(verticals) as Vertical[]).map((v) => `${verticals[v].name} (${servicesFor(v).map((s) => s.short).join(", ")})`).join("; ")}.`;
  write("company/three-teams.svg", frame("One partner for technology, demand and reputation", "Founded 2020 · 72 people · 417+ websites · 580+ clients", body, alt));
}

console.log("graphics written to", OUT);
