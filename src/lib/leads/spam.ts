import type { Lead } from "./types.ts";

// Spam that reaches the forms is mostly people (or people-driven tools) pasting
// sales pitches and scams into the contact form, so a hidden honeypot or a captcha
// does not stop it. These checks look at what was written instead. A flagged
// enquiry is never thrown away: it is saved in the CRM with a "spam-suspected" tag
// and kept off the inbox and the sales board, so a misjudged real lead can still
// be found and answered.

type Rule = { reason: string; strong: boolean; test: (lead: Lead, text: string) => boolean };

const has = (re: RegExp) => (_: Lead, text: string) => re.test(text);
const PHONE_LIKE = /^\+?[0-9 ()-]{7,20}$/;
const FREE_MAIL = /@(gmail|googlemail|yahoo|ymail|hotmail|outlook|live|icloud|me|aol|proton|protonmail|rediffmail|zoho|gmx|mail|yandex)\.[a-z.]+$/i;

const host = (url: string) => {
  try {
    return new URL(/^https?:\/\//i.test(url) ? url : `https://${url}`).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return "";
  }
};

const RULES: Rule[] = [
  // Google Ads "read-only access to our account, send us your MCC email" scam (fake spa, boutique, jeweller).
  { reason: "Google Ads MCC access scam wording", strong: true, test: has(/manager account \(mcc\)|\bmcc\b.{0,80}(email|access)|read-only (access|invitation)/i) },
  { reason: "affiliate or commission pitch", strong: true, test: has(/\b\d{1,2}\s?% (recurring )?commission|earn up to \d{1,2}\s?%|\baffiliate\b|white-label it/i) },
  {
    reason: "cold sales pitch wording",
    strong: true,
    test: has(
      /won'?t reach out again|this is not a paid service|create a profile at no cost|do you have any use for|is .{2,60} listed on|we have buyers searching|refer anyone in your network|guest post (opportunit|on your)|backlinks? (package|service)s? for you|rank your (site|website) on (the )?first page/i,
    ),
  },
  { reason: "placeholder phone number", strong: true, test: (l) => /0{6,}/.test((l.phone ?? "").replace(/\D/g, "")) },
  { reason: "company or website field holds a phone number", strong: true, test: (l) => PHONE_LIKE.test(l.company ?? "") || PHONE_LIKE.test(l.website ?? "") },
  { reason: "form sent faster than a person can type", strong: false, test: (l) => l.elapsedMs !== undefined && l.elapsedMs < 3000 },
  { reason: "sent without the page's script", strong: false, test: (l) => l.elapsedMs === undefined },
  { reason: "booking-link pitch", strong: false, test: has(/calendly\.com|cal\.com\//i) },
  { reason: "several links in the message", strong: false, test: (l) => ((l.message ?? "").match(/https?:\/\//gi) ?? []).length >= 2 },
  {
    reason: "agency-partnership scam wording",
    strong: false,
    test: has(/select (number|few) of agencies|potential partners for the next phase|discuss the project further via email/i),
  },
  {
    reason: "website domain differs from email domain",
    strong: false,
    test: (l) => {
      const site = host(l.website ?? "");
      const mail = l.email.split("@")[1] ?? "";
      return Boolean(site && mail && !FREE_MAIL.test(l.email) && site !== mail && !site.endsWith(`.${mail}`) && !mail.endsWith(`.${site}`));
    },
  },
];

/** Reasons an enquiry looks like spam; empty when it looks genuine. One strong signal or two weak ones flag it. */
export function spamReasons(lead: Lead): string[] {
  const text = [lead.company, lead.website, lead.message, lead.details].filter(Boolean).join("\n");
  const hits = RULES.filter((r) => r.test(lead, text));
  const flagged = hits.some((r) => r.strong) || hits.length >= 2;
  return flagged ? hits.map((r) => r.reason) : [];
}
