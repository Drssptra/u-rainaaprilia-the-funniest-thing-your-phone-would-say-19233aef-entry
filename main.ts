import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "You took 47 selfies, deleted 46, posted the blurriest, then Googled 'am I photogenic?' — charge me before 2% or I'm showing everyone your 2 a.m. searches.";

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
