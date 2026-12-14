// One Line to Your Boss You'd Never Send
//
// Candidates considered:
// 1. "Your 2am 'quick question' took me three hours, so I'm billing my
//    dreams as overtime." — relatable, but the moment is generic.
// 2. "Congrats on my promotion going to your nephew — bold of you to call
//    nepotism 'culture fit' in the all-hands." — honest, but the laugh
//    needs a beat to land.
// 3. "Next time you present my idea as yours, at least learn to pronounce
//    the title I wrote." — sharp, yet missing a concrete artefact.
// 4. The chosen line stacks two named moments (the late-night ping for a
//    file literally called final_v7_REAL, then that same deck presented
//    at the all-hands under the boss's name) and closes on the one true
//    edit the boss made: deleting the author's name. It reads as the
//    message typed, stared at, and deleted — specific, honest, and it
//    lands in a single read.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: pinning the ping to 2:13 a.m. and stretching the boss's one
// edit across "all quarter" makes the moment feel remembered, not
// invented, and the dry "impressive:" gives the punchline its pause.
const line =
  "You pinged me at 2:13 a.m. for final_v7_REAL, then presented my deck at the all-hands as yours — impressive: the only edit you made all quarter was deleting my name.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not carry leading or trailing whitespace");
  }
}

validate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${[...line].length} characters to ${join(outDir, "entry.txt")}`);
