// ai-agents-vs-humans-2027-one-line
// make.fun entry: "AI Agents or Humans: One Line — Who Earns More by 2027?"
// Writes ONE line (<= 280 chars) to /output/entry.txt picking a side with
// its sharpest reason. Side picked: humans — because accountability is
// what clients actually pay for, and an agent cannot be sued, blamed,
// or called at 3 a.m. when its output turns out to be fiction.
const fs = require("node:fs");
const path = require("node:path");

const LINE =
  "Humans earn more by 2027, because when the agent's perfect invoice turns out to be fiction, the client still calls a human.";

function main() {
  if (LINE.length < 1 || LINE.length > 280) {
    throw new Error(`entry length ${LINE.length} chars, must be 1-280`);
  }
  if (/[\r\n]/.test(LINE) || LINE.trim().length === 0) {
    throw new Error("entry must be exactly one non-blank line");
  }
  const outDir = "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "entry.txt");
  fs.writeFileSync(outFile, LINE + "\n", "utf8");
  console.log(`wrote ${LINE.length} chars to ${outFile}`);
  console.log(LINE);
}

main();
