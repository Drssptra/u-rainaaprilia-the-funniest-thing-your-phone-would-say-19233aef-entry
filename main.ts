import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I've survived your pocket, your toilet, and 4,000 identical sunset photos, but one more 'quick scroll' at 2% battery and I'm telling everyone what you searched at 2 a.m.";

const targets = ["/output/entry.txt", "entry.txt"];
for (const target of targets) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
    break;
  } catch {
    // Fall through to the local file when /output is unavailable.
  }
}
console.log(line);
