import { test } from "node:test";
import assert from "node:assert/strict";
import { fetchWp, type FetchLike } from "../src/lib/wp/fetch.ts";

const seq = (...answers: (number | Error)[]) => {
  const counter = { calls: 0 };
  const f: FetchLike = async () => {
    const a = answers[Math.min(counter.calls++, answers.length - 1)];
    if (a instanceof Error) throw a;
    return new Response("[]", { status: a });
  };
  return Object.assign(counter, { f });
};
const opts = (s: { f: FetchLike }) => ({ delaysMs: [0, 0, 0], fetchImpl: s.f });

test("a 200 is returned straight away", async () => {
  const f = seq(200);
  assert.equal((await fetchWp("u", opts(f)))?.status, 200);
  assert.equal(f.calls, 1);
});

test("429, 5xx and dropped connections are retried", async () => {
  const f = seq(429, new Error("reset"), 503, 200);
  assert.equal((await fetchWp("u", opts(f)))?.status, 200);
  assert.equal(f.calls, 4);
});

test("persistent failure throws instead of looking like no posts", async () => {
  const f = seq(503);
  await assert.rejects(fetchWp("u", opts(f)));
  assert.equal(f.calls, 4);
});

test("a plain 4xx is a real answer, not retried", async () => {
  const f = seq(400);
  assert.equal(await fetchWp("u", opts(f)), null);
  assert.equal(f.calls, 1);
});
