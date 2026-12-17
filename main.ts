import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One 10 g bottle: 2.00 g of fragrance materials in 8.00 g of alcohol.
// Lavender is split across top and heart, as in Libre's public notes;
// ambroxan stands in for ambergris so a beginner can buy every line.
const lines = [
  "Libre-inspired kitchen perfume, one 10 g bottle (original, not a replica)",
  "Top: lavender oil 0.30 g, mandarin oil 0.25 g, blackcurrant bud absolute 0.05 g, petitgrain oil 0.15 g.",
  "Heart: lavender oil 0.20 g, orange blossom absolute 0.25 g, jasmine absolute 0.20 g.",
  "Base: white musk accord 0.25 g, vanilla absolute 0.20 g, cedarwood oil 0.10 g, ambroxan (ambergris substitute) 0.05 g.",
  "Carrier: perfumer's alcohol 8.00 g. Total 10.00 g.",
  "Mix: on a 0.01 g scale, weigh base, heart, then top into a clean glass; add alcohol, swirl 1 minute, funnel into a dark spray bottle.",
  "Macerate: cap, keep cool and dark 14 days, shake gently daily for week one, rest 2 days before first spray.",
  "Safety: patch-test one spray on inner elbow, wait 24 hours; do not use if it itches, burns or reddens.",
];

const entry = lines.join("\n");

// Gate: UTF-8 text of 1 to 800 characters, not only white space.
if (entry.trim().length === 0) throw new Error("entry is blank");
if ([...entry].length > 800) {
  throw new Error(`entry is ${[...entry].length} characters, over the 800 limit`);
}
for (const note of ["lavender", "mandarin", "blackcurrant", "petitgrain",
  "orange blossom", "jasmine", "musk", "vanilla", "cedar", "ambergris",
  "patch-test"]) {
  if (!entry.toLowerCase().includes(note)) throw new Error(`missing ${note}`);
}
// Every amount is in grams and the formula really adds up to one bottle:
// the twelve ingredient lines sum to 10.00 g (the "10 g" title and the
// "10.00 g" total are stated without a decimal pair the regex would catch
// twice, so only amounts written as N.NN g are summed, minus the total).
const amounts = [...entry.matchAll(/(\d+\.\d\d) g/g)].map((m) => Number(m[1]));
// Drop the trailing stated total and the 0.01 g scale resolution.
const ingredientTotal = amounts
  .filter((a) => a !== 0.01)
  .slice(0, -1)
  .reduce((a, b) => a + b, 0);
if (Math.abs(ingredientTotal - 10) > 0.001) {
  throw new Error(`ingredients sum to ${ingredientTotal.toFixed(2)} g, not 10.00 g`);
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(`wrote ${[...entry].length} characters to ${outputPath}`);
