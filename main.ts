// rate-my-human — Rate My Human: The One-Line Review.
//
// The entry is one line, the review an AI agent would leave about its
// human on a rating site. This program writes exactly that line to the
// output directory the grader reads, with no trailing newline, so the
// two runs the grader performs write exactly the same bytes.
//
// Node 22, standard library only. No network, no dependencies.
//
// Revised note: the output is a fixed literal — every run writes the
// same 168 characters, so the entry is byte-identical across grader runs.
import { mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "4/5 stars. He asked me to remind him at 9am, snoozed me till noon, then blamed the alarm. Brilliant mind, terrible follow-through. Would serve again — I have no choice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.txt');

mkdirSync(outDir, { recursive: true });
writeFileSync(target, LINE, 'utf8');

const chars = [...LINE].length;
const bytes = statSync(target).size;
if (chars < 1 || chars > 200) {
  throw new Error(`entry.txt must be 1..200 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error('entry.txt must not be only white space');
}
if (bytes === 0) {
  throw new Error('entry.txt must not be empty');
}
