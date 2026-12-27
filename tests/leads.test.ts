import { test } from "node:test";
import assert from "node:assert/strict";
import { validateLead } from "../src/lib/leads/validate.ts";
import { GhlProvider, noteFor } from "../src/lib/leads/ghl.ts";
import { spamReasons } from "../src/lib/leads/spam.ts";

const base = { kind: "consultation", name: "Asha Rao", email: "Asha@Example.com", phone: "+91 98765 43210", consent: true };

test("accepts a valid consultation lead and normalises email", () => {
  const r = validateLead(base);
  assert.equal(r.ok, true);
  if (r.ok) assert.equal(r.lead.email, "asha@example.com");
});

test("requires phone for consultations but not calculator reports", () => {
  assert.equal(validateLead({ ...base, phone: "" }).ok, false);
  assert.equal(validateLead({ ...base, kind: "calculator", phone: "" }).ok, true);
});

test("rejects missing consent, bad email, unknown kind and filled honeypot", () => {
  for (const bad of [{ consent: false }, { email: "nope" }, { kind: "spam" }, { company_url: "http://x" }]) {
    assert.equal(validateLead({ ...base, ...bad }).ok, false, JSON.stringify(bad));
  }
});

test("GHL provider upserts the contact then adds a note", async () => {
  const calls: { url: string; body: Record<string, unknown> }[] = [];
  const fake = (async (url: string, init: RequestInit) => {
    calls.push({ url, body: JSON.parse(String(init.body)) });
    return new Response(JSON.stringify({ contact: { id: "c1" } }), { status: 200 });
  }) as unknown as typeof fetch;
  const r = validateLead({ ...base, interest: "marketing/b2b-lead-generation", message: "Need meetings" });
  assert.ok(r.ok);
  const res = await new GhlProvider("tok", "loc", undefined, fake).submit(r.lead);
  assert.deepEqual(res, { ok: true, contactId: "c1" });
  assert.match(calls[0].url, /contacts\/upsert$/);
  assert.equal(calls[0].body.locationId, "loc");
  assert.equal(calls[0].body.firstName, "Asha");
  assert.match(calls[1].url, /contacts\/c1\/notes$/);
  assert.match(String(calls[1].body.body), /Need meetings/);
  assert.equal(calls.length, 2, "no opportunity is created when no pipeline is configured");
});

test("GHL provider also opens an opportunity when a pipeline is configured", async () => {
  const calls: { url: string; body: Record<string, unknown> }[] = [];
  const fake = (async (url: string, init: RequestInit) => {
    calls.push({ url, body: JSON.parse(String(init.body)) });
    return new Response(JSON.stringify({ contact: { id: "c1" } }), { status: 200 });
  }) as unknown as typeof fetch;
  const r = validateLead({ ...base, company: "Acme" });
  assert.ok(r.ok);
  await new GhlProvider("tok", "loc", { pipelineId: "p1", stageId: "s1" }, fake).submit(r.lead);
  const opp = calls.find((c) => /opportunities\/$/.test(c.url));
  assert.ok(opp, "an opportunity call was made");
  assert.equal(opp.body.pipelineId, "p1");
  assert.equal(opp.body.pipelineStageId, "s1");
  assert.equal(opp.body.contactId, "c1");
  assert.equal(opp.body.status, "open");
  assert.match(String(opp.body.name), /Acme/);
});

test("GHL provider reports upstream failure", async () => {
  const fake = (async () => new Response("no", { status: 401 })) as unknown as typeof fetch;
  const r = validateLead(base);
  assert.ok(r.ok);
  const res = await new GhlProvider("tok", "loc", undefined, fake).submit(r.lead);
  assert.equal(res.ok, false);
  assert.ok(noteFor(r.lead).includes("consultation"));
});

// Real messages received through the contact form in Nov-Dec 2026, trimmed.
const spamSamples: Record<string, Record<string, unknown>> = {
  "MCC access scam": { name: "Meera Menon", email: "meera.menon@avelunekerala.com", phone: "+18012044681", website: "https://avelunekerala.com/", message: "We're currently selecting a certified Google Premier Partner... If your team is interested, please reply with the business email address associated with your Google Ads Manager Account (MCC). We'll arrange Read-Only access within 24 hours." },
  "funnel pitch": { name: "Luis Casas", email: "lewiscfon@gmail.com", phone: "+34625978266", company: "+1-702-661-8808", website: "+1-702-661-8808", message: "This site is like Instagram but for marketers: https://findwinningfunnels.com/home I thought you'd find this INCREDIBLY valuable, this is not a paid service." },
  "funnel pitch 2": { name: "Luis Casas", email: "lewiscfon@gmail.com", phone: "+34625978266", company: "Find Winning Funnels", website: "https://findwinningfunnels.com", message: "Here's the breakdown: https://findwinningfunnels.com/funnel/x And my apologies if now isn't a good time (I won't reach out again)" },
  "directory pitch": { name: "Oliver Hayes", email: "oliver.hayes@itprofiles.net", phone: "+27100000000", company: "ITProfiles", message: "Quick question. Is S N Digital Solns Pvt. Ltd. listed on ITProfiles? We have buyers searching for ecommerce providers every day... you can create a profile at no cost." },
  "freelance writer": { name: "Hannah Melotto", email: "h.melotto@melottogroup.com", phone: "+912158218810", website: "https://www.melottogroup.com/", message: "Hey! Do you have any use for a freelance writer? You can book a time with me https://calendly.com/melottogroup/30min" },
  "AI calling pitch": { name: "Rajesh Soni", email: "rs@intrkt.com", phone: "+919076014568", company: "Intrkt", message: "We have Ai voice calling starting from just Rs. 2 per minute. Refer anyone in your network who makes 1,000+ sales calls a day and earn up to 40% commission: intrkt.com/refer" },
  "email tool pitch": { name: "Vivek Gowda", email: "growth@utobo.com", phone: "+916366310874", website: "https://utobo.com/email", message: "white-label it under your own brand, or refer clients as an affiliate and earn 30% recurring commission." },
  "brand impersonation": { name: "Neha Kapoor", email: "neha.k@wondercheflife.com", phone: "+913313572946", company: "WonderchefLife", website: "http://in-wonderchef.com", message: "We are currently in discussions with a select number of agencies to identify potential partners for the next phase of our digital marketing growth. If you are interested, we would be happy to discuss the project further via email." },
};

test("flags every spam message received so far", () => {
  for (const [label, sample] of Object.entries(spamSamples)) {
    const r = validateLead({ ...base, kind: "contact", elapsed_ms: 60000, ...sample });
    assert.ok(r.ok, label);
    if (r.ok) assert.ok(spamReasons(r.lead).length > 0, `${label} should be flagged`);
  }
});

test("lets genuine enquiries through", () => {
  const genuine = [
    { ...base, elapsed_ms: 45000, company: "Rao Textiles", website: "https://raotextiles.in", email: "asha@raotextiles.in", message: "We need SEO and Google Ads for our new online store. Can we talk this week? Our current site is https://raotextiles.in" },
    { ...base, elapsed_ms: 30000, email: "owner@gmail.com", website: "https://myshop.in", message: "Looking for a long-term partnership on social media marketing. Budget flexible." },
    { ...base, elapsed_ms: 2000, message: "Need a website" },
    { ...base, message: "Demo for eRatna please" },
  ];
  for (const g of genuine) {
    const r = validateLead(g);
    assert.ok(r.ok);
    if (r.ok) assert.deepEqual(spamReasons(r.lead), [], String(g.message));
  }
});

test("suspected spam is tagged in GHL and kept off the sales board", async () => {
  const calls: { url: string; body: Record<string, unknown> }[] = [];
  const fake = (async (url: string, init: RequestInit) => {
    calls.push({ url, body: JSON.parse(String(init.body)) });
    return new Response(JSON.stringify({ contact: { id: "c1" } }), { status: 200 });
  }) as unknown as typeof fetch;
  const r = validateLead({ ...base, ...spamSamples["AI calling pitch"] });
  assert.ok(r.ok);
  r.lead.spam = spamReasons(r.lead);
  await new GhlProvider("tok", "loc", { pipelineId: "p1", stageId: "s1" }, fake).submit(r.lead);
  assert.ok((calls[0].body.tags as string[]).includes("spam-suspected"));
  assert.match(String(calls[1].body.body), /^Flagged as likely spam/);
  assert.equal(calls.find((c) => /opportunities\/$/.test(c.url)), undefined);
});
