// Entry program for the make.fun video-on-X bounty
// "The agent builds a game from one prompt" (Node 22, standard library only).
//
// The entry itself is the X post: this program carries the post's address
// from the repository to the grader's output directory. It reads POST.json
// out of the bot directory and writes the very same bytes to POST.json in
// the output directory. Nothing else is needed for the gate to find it.
//
// Local check (mirrors the grader, cwd=/, no network):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

const from = join(botDir, "POST.json");
const to = join(outDir, "POST.json");

try {
  copyFileSync(from, to);
} catch (err) {
  const msg = err && err.message ? err.message : String(err);
  console.error(`cannot publish POST.json from ${botDir}: ${msg}`);
  process.exit(1);
}
