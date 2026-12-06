import { test } from "node:test";
import assert from "node:assert/strict";
import { getAuthor } from "../src/content/authors.ts";

test("resolves the founder byline", () => {
  const a = getAuthor("sanjan");
  assert.equal(a.name, "Sanjan Sharma");
  assert.equal(a.type, "Person");
  assert.ok(a.role.length > 0, "a byline needs a role to be an expertise signal");
  assert.ok(a.bio.length > 40, "a byline needs a bio to be an expertise signal");
});

test("every post is bylined to the founder, whatever sn_author says", () => {
  for (const id of ["company", "", "nonsense", undefined]) {
    const a = getAuthor(id);
    assert.equal(a.type, "Person");
    assert.equal(a.name, "Sanjan Sharma");
  }
});
