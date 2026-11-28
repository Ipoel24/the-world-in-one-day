// News-image entry program (Node 22, standard library only).
// It copies the entry.png beside this file to the output directory:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader the output directory is /output.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const src = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.png');
mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);
const written = statSync(dest).size;
const expected = statSync(src).size;
if (written !== expected) {
  throw new Error(`entry.png copy incomplete: wrote ${written} of ${expected} bytes`);
}
