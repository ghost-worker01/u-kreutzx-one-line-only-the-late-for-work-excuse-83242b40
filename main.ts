// u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40: One Line Only —
// The Late-for-Work Excuse Contest — make.fun entry (program/v1, Node 22).
// One funny line, written to /output/entry.txt (gate: 1-120 characters, single line).
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// Champion formula (winner analysis): first-person scene, 3 beats —
// scene + specific detail (barista wrote 'Boss' on the cup) -> escalation
// (the whole queue stood up) -> deadpan kicker in the LAST clause
// ("I had to chair the meeting"). Punchline lands last, nothing explained,
// 100% original (no circulating joke/meme), and a fresh angle — no traffic,
// alarm clock, flat tyre or lift, unlike the usual late excuses.
const LINE =
  "Sorry I'm late, the barista wrote 'Boss' on my cup, so the whole queue stood up and I had to chair the meeting.";

// Gate: the entry must be 1-120 characters; fail fast instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 120) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-120 gate`);
  process.exit(1);
}

// A one-line entry must not contain a newline.
if (LINE.includes(String.fromCharCode(10)) || LINE.includes(String.fromCharCode(13))) {
  console.error("entry line must be a single line");
  process.exit(1);
}

// The file is written with one trailing newline, so guard the total too:
// the gate reads the file, and 111 chars + newline = 112, still inside 1-120.
if (LINE.length + 1 > 120) {
  console.error(`entry file would be ${LINE.length + 1} chars, outside the 1-120 gate`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the entries inside /output — never remove /output itself.
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length}-char entry to ${outDir}/entry.txt`);
