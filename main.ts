// Entry for "One Sentence, One Unpopular Truth".
// The whole program does one small job: place a single honest line
// into the output file the grader expects, byte for byte.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sentence itself. It stays as one plain constant so the output
// can never drift between runs: no dates, no randomness, no input.
const LINE =
  "Your phone is not stealing your time; you are handing it over voluntarily, several hundred times a day.";

// Resolve where the grader wants the artifact. The environment may
// point us at a custom folder; otherwise we fall back to /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Make sure the folder exists, then write the line exactly as held
// above. No trailing newline is added: the file is the sentence.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
