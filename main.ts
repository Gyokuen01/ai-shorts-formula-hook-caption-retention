// Best AI Shorts Formula — Lock Hook, Caption & Retention
// make.fun competition: u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
// Writes the formula text to /output/entry.txt (gate: 1-280 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "0-2s alarm 06:00 VO 'AI farmed while I slept—win?' bal?=loop. " +
  "CAPS: word-by-word Anton Bold, yellow $/nums, low 3rd. " +
  "MAP: 2-8 bal up; 8-20 re-hook 02:00/03:30/05:00, 1 line; " +
  "20-25 fail; 25-30 bal+'Repeat?' " +
  "TOOLS: Pika+ElevenLabs+CapCut 1080x1920. " +
  "SERIES: same frame, new Q.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
