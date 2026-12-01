import assert from "node:assert/strict";
import { fit } from "./lib/format.mjs";

// A decimal point is not a sentence end: the pay-page description kept only "5 million in all. ..."
// from "$12.5 million", so two employers shared one description (weekly run, 2026-12-01).
const tail = " employees paid over $100,000 in 2025, $12.5 million in all. Job titles, overtime and the highest paid, from the sunshine list.";
for (const name of ["Newfoundland and Labrador English School District", "Oil and Gas Corporation of NL"]) {
  const d = fit(`1,234 ${name}${tail}`, 155);
  assert.ok(d.startsWith(`1,234 ${name} `), d);
  assert.ok(d.length <= 155, d);
}
assert.equal(fit("One. Two.", 155), "One. Two.");
assert.equal(fit(`${"a".repeat(100)}. ${"b".repeat(100)}.`, 155), `${"a".repeat(100)}.`);
console.log("format unit: pass");
