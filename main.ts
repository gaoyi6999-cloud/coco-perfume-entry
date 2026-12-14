import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const recipe = [
  "Citrus Rose Glow (inspired-by, not a copy): into 30 ml perfumer's alcohol add 12 drops sweet orange, 8 bergamot, 6 rose, 5 jasmine, 3 lychee fragrance oil, 4 patchouli, 2 vetiver, 3 vanilla and 4 white musk.",
  "Shake 30 seconds, rest in a dark bottle 7 days, shaking daily; top with 5 ml distilled water, rest 2 more days, then decant into a spray bottle.",
  "Patch-test first; keep away from flame and eyes. Bright citrus, soft rose-jasmine heart, warm musky base — one spray per wrist, never rub."
].join(" ");
writeFileSync(`${out}/entry.txt`, recipe + "\n", "utf8");
console.log(recipe);
console.log("Perfume ready.");
