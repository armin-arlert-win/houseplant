// The Houseplant's Complaint, One Line — a thirsty houseplant texts its owner
// after a week without water.
//
// The program writes exactly one line of text to entry.txt in the output
// directory. The line is a constant: no input, no clock, no randomness, so
// every run produces byte-identical output.
//
// The line itself is the joke in miniature: the owner bought a mister, a
// moisture meter, and a whole book on ferns — every piece of plant-care gear
// except the one thing a thirsty plant needs. The punchline is the last word.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const COMPLAINT =
  "You bought a mister, a moisture meter, and a book on ferns. You forgot the water.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), COMPLAINT, "utf8");
