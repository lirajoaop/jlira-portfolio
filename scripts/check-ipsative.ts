// Replays the cases from psiencontra/api/service/scoring_test.go against the TypeScript port.
// Run with: npm run check:ipsative
import assert from "node:assert/strict";
import { normalizeIpsative, reverseLikert as r } from "../src/lib/ipsative.ts";

const cases: { name: string; input: Record<string, number[]>; want: Record<string, number> }[] = [
  { name: "no responses", input: {}, want: {} },
  { name: "flat profile", input: { psicanalise: [3, 3], tcc: [3, r(3)], gestalt: [3] }, want: { psicanalise: 50, tcc: 50, gestalt: 50 } },
  { name: "flat fields block", input: { clinica: [4], escolar: [4] }, want: { clinica: 50, escolar: 50 } },
  { name: "highest 95, lowest 5, middle interpolated", input: { psicanalise: [5, 5], tcc: [1, r(5)], gestalt: [3] }, want: { psicanalise: 95, tcc: 5, gestalt: 50 } },
  { name: "reverse-coded item endorsed", input: { psicanalise: [3, 3], tcc: [3, r(5)], gestalt: [4] }, want: { psicanalise: 50, tcc: 5, gestalt: 95 } },
  { name: "reverse-coded item rejected", input: { psicanalise: [3, 3], tcc: [5, r(1)], gestalt: [1] }, want: { psicanalise: 50, tcc: 95, gestalt: 5 } },
  { name: "fields block alone", input: { clinica: [2], escolar: [4] }, want: { clinica: 5, escolar: 95 } },
  { name: "single mapping", input: { psicanalise: [4] }, want: { psicanalise: 50 } },
];

for (const c of cases) {
  assert.deepEqual(normalizeIpsative(c.input), c.want, c.name);
}

// Acquiescence invariance: the same relative preferences at a higher level give the same profile.
const low = normalizeIpsative({ psicanalise: [1], tcc: [2], gestalt: [3], humanismo: [2] });
const high = normalizeIpsative({ psicanalise: [3], tcc: [4], gestalt: [5], humanismo: [4] });
assert.deepEqual(high, low, "acquiescence invariant");

console.log(`ipsative: ${cases.length + 1} cases match the Go tests`);
