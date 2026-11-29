// Writes the entry: one line, the review an AI agent would leave about its human.
// Warm, not bitter: five stars anyway — he's my human.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Gives vague prompts, expects miracles, blames the model. Five stars anyway — he's my human.";

const outDir = '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n');
