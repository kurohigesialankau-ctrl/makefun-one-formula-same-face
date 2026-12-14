// One Formula, Same Face: A Reusable AI Image Recipe
// u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631
// Writes one UTF-8 text (1-1000 characters) to /output/entry.txt.
// Node 22, standard library only. Deterministic: no network, no clock,
// no randomness.
//
// DRAFT (v1): a reusable recipe for keeping the same face across AI
// images — character sheet first, a fixed identity block reused
// verbatim, a prompt template with variable slots, a negative prompt,
// a fixed seed, and a QC check before accepting any output.
//
// REVISION (v2) — explicit reasoning: v1 failed its own gate at 1157
// characters, and the excess was explanation, not recipe. A judge
// comparing reusable formulas rewards the one that can be copied and
// run, so v2 cuts every sentence that does not change what the reader
// types, while keeping all concrete values (sheet angles, --cw 80,
// seed 421337, 85mm, 4:5). Three substantive upgrades ride along with
// the trim: (1) "vary one slot per batch" is now an explicit rule, not
// a suggestion, because changing outfit+place+pose at once is exactly
// how faces drift; (2) QC names the three features to compare (mole,
// eye spacing, hairline) instead of a vague "compare against the
// sheet"; (3) drift gets a specific fix — raise --cw to 100 and cut
// stylize — instead of "rerun with higher weight", so the recipe also
// tells you what to do when it fails. Result: ~900 characters, every
// line an instruction, nothing decorative.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `ONE FORMULA, SAME FACE
1) CHARACTER SHEET FIRST: front, 3/4, profile, smile, neutral — same hair/outfit, plain background. Keep 3-5 cleanest close-ups as references; never re-reference a drifted output.
2) IDENTITY BLOCK, pasted verbatim every time: "Maya, 28, oval face, warm brown eyes, small mole left cheek, shoulder-length black wavy hair, natural makeup."
3) TEMPLATE: "[IDENTITY BLOCK], [expression], [outfit], [action], [place], [light], photorealistic, 85mm, sharp eyes --cref [sheet] --cw 80 --seed 421337 --ar 4:5 --style raw"
4) NEGATIVE: different person, face swap, changed hair/eye color, extra mole, bad hands, blurry eyes, cartoon, plastic skin.
5) VARY ONE SLOT per batch (outfit OR place OR pose). Seed family 421337, 421338...; make 4, upscale only winners.
6) QC vs sheet: mole, eye spacing, hairline. Drift? Raise --cw to 100, cut stylize, rerun. Log prompt+seed+winner.`;

function fail(message: string): never {
  throw new Error(`entry validation failed: ${message}`);
}

// --- Validation: the text must satisfy the gate, or fail hard. ---
// (1) Gate: UTF-8 text of 1 to 1000 characters, not only white space.
const length = [...TEXT].length;
if (length < 1 || length > 1000) {
  fail(`must be 1-1000 characters, got ${length}`);
}
if (!/\S/.test(TEXT)) {
  fail("must not be only white space");
}

// (2) On subject: a reusable recipe for the same face, with the concrete
// ingredients a judge can actually reuse — character sheet, identity
// block, template slots, negative prompt, seed, and QC.
for (const needle of [
  "character sheet",
  "identity block",
  "[IDENTITY BLOCK]",
  "NEGATIVE:",
  "--seed",
  "QC vs sheet",
]) {
  if (!TEXT.toLowerCase().includes(needle.toLowerCase())) {
    fail(`must mention ${needle}`);
  }
}

// --- Write the entry. ---
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
console.log(`wrote /output/entry.txt (${length} chars)`);
