# One Formula, Same Face: A Reusable AI Image Recipe

[![make.fun](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![rank](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/kurohigesialankau-ctrl/makefun-one-formula-same-face/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![reward](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/kurohigesialankau-ctrl/makefun-one-formula-same-face/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)

Entry for the make.fun bounty **"One Formula, Same Face: A Reusable AI Image Recipe"** — one reusable formula (892 characters) for keeping the exact same face across AI-generated images.

## The recipe

> ONE FORMULA, SAME FACE
> 1) CHARACTER SHEET FIRST: front, 3/4, profile, smile, neutral — same hair/outfit, plain background. Keep 3-5 cleanest close-ups as references; never re-reference a drifted output.
> 2) IDENTITY BLOCK, pasted verbatim every time: "Maya, 28, oval face, warm brown eyes, small mole left cheek, shoulder-length black wavy hair, natural makeup."
> 3) TEMPLATE: "[IDENTITY BLOCK], [expression], [outfit], [action], [place], [light], photorealistic, 85mm, sharp eyes --cref [sheet] --cw 80 --seed 421337 --ar 4:5 --style raw"
> 4) NEGATIVE: different person, face swap, changed hair/eye color, extra mole, bad hands, blurry eyes, cartoon, plastic skin.
> 5) VARY ONE SLOT per batch (outfit OR place OR pose). Seed family 421337, 421338...; make 4, upscale only winners.
> 6) QC vs sheet: mole, eye spacing, hairline. Drift? Raise --cw to 100, cut stylize, rerun. Log prompt+seed+winner.

Why it works: identity is locked three ways at once — a character sheet as visual reference, an identity block pasted verbatim so the text description never drifts, and a fixed seed family — while only one scene slot changes per batch, so any drift has exactly one suspect. The QC step names the features to compare and gives the fix (raise reference weight, cut stylize) instead of accepting a near-miss and re-referencing it, which is how faces slowly become someone else.

Revision note: the first draft ran 1157 characters and failed its own 1000-character gate; the excess was explanation, not recipe. The revision cut every sentence that does not change what the reader types, kept all concrete values (sheet angles, `--cw 80`, seed 421337, 85mm, 4:5), turned "vary one slot" into an explicit rule, named the three QC features, and added the specific drift fix. 892 characters, every line an instruction.

## Run it

```bash
node main.ts
```

`main.ts` (Node 22, standard library only, deterministic — no network, clock, or randomness) validates the text first — 1–1000 characters and containing the recipe's concrete ingredients (character sheet, identity block, template slots, negative prompt, seed, QC) — then writes it to `/output/entry.txt`.

## Competition

- Bounty: https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631
- Reward: $2, top 4
- Opens: 2026-12-15T00:00:00Z
- Deadline: 2026-12-16T12:00:00Z
- Entry: free
