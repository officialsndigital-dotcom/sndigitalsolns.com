import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createJiti } from "jiti";

// Content modules use extensionless imports, so load them through jiti.
const jiti = createJiti(import.meta.url);
const { services } = (await jiti.import("../src/content/services.ts")) as typeof import("../src/content/services");
const { products } = (await jiti.import("../src/content/products.ts")) as typeof import("../src/content/products");
const { locations } = (await jiti.import("../src/content/locations.ts")) as typeof import("../src/content/locations");

const exists = (src: string) => fs.existsSync(path.join(process.cwd(), "public", src));

test("page graphics exist for every service, hub, product and location (run `npm run graphics` after content changes)", () => {
  for (const s of services) assert.ok(exists(`/graphics/services/${s.vertical}-${s.slug}.svg`), s.slug);
  for (const p of products) assert.ok(exists(`/graphics/products/${p.slug}.svg`), p.slug);
  for (const l of locations) assert.ok(exists(`/graphics/locations/${l.slug}.svg`), l.slug);
  for (const v of ["development", "marketing", "pr"]) assert.ok(exists(`/graphics/hubs/${v}.svg`), v);
});
