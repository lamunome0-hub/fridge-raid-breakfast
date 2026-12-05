// Fridge Raid Breakfast — make.fun one-liner entry.
// The judge compares the text itself, so this program has one job:
// write that exact text to /output/entry.txt, byte-for-byte, every run.
// Craft: one pan, one hob, ten minutes — eggs, oats and yogurt do the
// protein work, and the last line is the student eating like a champion.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `FRIDGE-RAID POWER SCRAMBLE (10 min, ~28g protein)
Ingredients: 2 eggs, 40g oats, 100g Greek yogurt, 1 slice bread, a handful of frozen spinach, 1 tsp oil, salt, chilli flakes.
1. Toast the bread; microwave oats with 80ml water 2 min, stir in yogurt.
2. Heat oil, wilt spinach 1 min, add beaten eggs, scramble 2 min.
3. Plate eggs on toast, oats on the side, chilli on top. Eat standing up like a champion.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
