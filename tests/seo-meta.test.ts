import { test } from "node:test";
import assert from "node:assert/strict";
import { blogSeo, trimToSentence, usableSeoField } from "../src/lib/wp/seo-meta.ts";

const post = {
  title: "Business Rate Awards: 7 Honest, Hard Truths",
  excerpt: "Before you enter or pay for business rate awards, here are seven honest truths about how they are judged, what they cost, and when they are worth it. More text follows here.",
};

test("Rank Math title and description win, and the title is not suffixed again", () => {
  const s = blogSeo({ ...post, seoTitle: "What Is a Business Rate Award? 7 Hard Truths First", seoDescription: "A business rate award is a judged recognition." });
  assert.equal(s.title, "What Is a Business Rate Award? 7 Hard Truths First");
  assert.equal(s.absoluteTitle, true);
  assert.equal(s.description, "A business rate award is a judged recognition.");
});

test("without Rank Math fields the post title and a trimmed excerpt are used", () => {
  const s = blogSeo(post);
  assert.equal(s.title, post.title);
  assert.equal(s.absoluteTitle, false);
  assert.ok(s.description.length <= 160);
  assert.match(s.description, /worth it\.$/);
});

test("unresolved Rank Math templates are ignored", () => {
  assert.equal(usableSeoField("%title% %sep% %sitename%"), undefined);
  assert.equal(usableSeoField("  "), undefined);
  assert.equal(usableSeoField("Real title"), "Real title");
});

test("trimToSentence never cuts a word in half", () => {
  const long = "Generic B2B lead generation tactics don’t automatically transfer to software because a demo request and a free trial signup are different commitments with different intent entirely";
  const out = trimToSentence(long);
  assert.ok(out.length <= 160);
  assert.match(out, /…$/);
  assert.ok(long.startsWith(out.slice(0, -1)));
  assert.ok(long[out.length - 1] === " ", "cut falls on a word boundary");
});

test("trailing WordPress [read more] marker is dropped", () => {
  assert.equal(trimToSentence("Short excerpt. […]"), "Short excerpt.");
});
